import { beforeEach, describe, expect, it } from 'vitest';
import {
  exportBackupJson,
  getGameStoreState,
  recordPracticeOutcome,
  resetGameStore,
  updateEntityKnowledge,
  validateBackupPayload,
} from '../store/useGameStore';
import type { EntityKnowledge, PracticeConfig } from '../types/game';
import {
  BASE_PAIR_XP,
  FLASHCARD_XP,
  buildPairsKnowledgeUpdates,
  calculateAccuracyPercent,
  calculateComboMultiplier,
  createFlashcardSession,
  createPairsSession,
  filterBasePracticeEntities,
  getAvailableSubjectsForMode,
  normalizePracticeDifficulty,
  rateFlashcard,
  submitPairSelection,
  validatePracticeSubjectPair,
} from '../utils/practiceEngine';

function makeKnowledge(
  overrides: Partial<EntityKnowledge> = {}
): EntityKnowledge {
  return {
    silhouette: 50,
    flag: 50,
    emblem: 50,
    capital: 50,
    neighborsOrSuccessors: 50,
    facts: 50,
    needsReview: false,
    updatedAt: '2026-03-01T12:00:00.000Z',
    ...overrides,
  };
}

describe('practiceEngine — Filtros e Validação de Assuntos', () => {
  it('normaliza dificuldade "media" para "medio" e filtra por modo, região/era e dificuldade', () => {
    expect(normalizePracticeDifficulty('media')).toBe('medio');
    expect(normalizePracticeDifficulty('facil')).toBe('facil');

    const southAmericaEasy = filterBasePracticeEntities(
      'modern',
      'América do Sul',
      'facil'
    );
    expect(southAmericaEasy.length).toBeGreaterThan(0);
    expect(
      southAmericaEasy.every(
        (e) => 'continent' in e && e.continent === 'América do Sul' && e.difficulty === 'facil'
      )
    ).toBe(true);

    const antiquityMedium = filterBasePracticeEntities(
      'historical',
      'Antiguidade',
      'media'
    );
    expect(antiquityMedium.length).toBeGreaterThan(0);
    expect(
      antiquityMedium.every(
        (e) => 'era' in e && e.era === 'Antiguidade' && e.difficulty === 'medio'
      )
    ).toBe(true);
  });

  it('impede pares redundantes ou assuntos indisponíveis no modo histórico', () => {
    const redundant = validatePracticeSubjectPair('modern', 'capital', 'capital');
    expect(redundant.valid).toBe(false);

    const invalidHist = validatePracticeSubjectPair('historical', 'name', 'population');
    expect(invalidHist.valid).toBe(false);

    const validHist = validatePracticeSubjectPair('historical', 'silhouette', 'capital');
    expect(validHist.valid).toBe(true);

    const histSubjects = getAvailableSubjectsForMode('historical').map((s) => s.id);
    expect(histSubjects).not.toContain('population');
    expect(histSubjects).not.toContain('area');
    expect(histSubjects).toContain('emblem');
    expect(histSubjects).toContain('neighborsOrSuccessors');
  });
});

describe('practiceEngine — Prática por Pares, Lotes e Personalização', () => {
  it('gera lotes determinísticos sem entidades duplicadas nem valores ambíguos no mesmo lote', () => {
    const config: PracticeConfig = {
      mode: 'modern',
      regionOrEra: 'Europa',
      difficulty: 'all',
      subject1: 'name',
      subject2: 'currency',
      personalized: false,
    };

    const sessionA = createPairsSession(config, {}, { batchSize: 4, targetPairs: 16, seed: 42 });
    const sessionB = createPairsSession(config, {}, { batchSize: 4, targetPairs: 16, seed: 42 });

    expect(sessionA).toEqual(sessionB);
    expect(sessionA.batches.length).toBeGreaterThan(0);

    const globalIds = new Set<string>();
    for (const batch of sessionA.batches) {
      const leftKeys = new Set<string>();
      const rightKeys = new Set<string>();
      for (const pair of batch.pairs) {
        expect(globalIds.has(pair.entityId)).toBe(false);
        globalIds.add(pair.entityId);

        expect(leftKeys.has(pair.left.display.normalizedKey)).toBe(false);
        leftKeys.add(pair.left.display.normalizedKey);

        expect(rightKeys.has(pair.right.display.normalizedKey)).toBe(false);
        rightKeys.add(pair.right.display.normalizedKey);
      }
    }
  });

  it('prioriza entidades com needsReview e menor pontuação nas dimensões quando personalized=true', () => {
    const knowledgeById: Record<string, EntityKnowledge> = {
      BRA: makeKnowledge({ flag: 95, capital: 95, needsReview: false }),
      ARG: makeKnowledge({ flag: 10, capital: 15, needsReview: false }),
      CHL: makeKnowledge({ flag: 80, capital: 80, needsReview: true }),
      URY: makeKnowledge({ flag: 20, capital: 20, needsReview: true }),
    };

    const config: PracticeConfig = {
      mode: 'modern',
      regionOrEra: 'América do Sul',
      difficulty: 'all',
      subject1: 'flag',
      subject2: 'capital',
      personalized: true,
    };

    const session = createPairsSession(config, knowledgeById, {
      batchSize: 4,
      targetPairs: 4,
      seed: 99,
    });

    const firstBatchIds = session.batches[0].pairs.map((p) => p.entityId);
    expect(firstBatchIds[0]).toBe('URY');
    expect(firstBatchIds[1]).toBe('CHL');
  });

  it('calcula combo, multiplicador, precisão, XP e avança lotes até concluir', () => {
    expect(calculateComboMultiplier(0)).toBe(1);
    expect(calculateComboMultiplier(2)).toBe(1);
    expect(calculateComboMultiplier(3)).toBe(1.25);
    expect(calculateComboMultiplier(6)).toBe(1.5);
    expect(calculateComboMultiplier(30)).toBe(2.5);
    expect(calculateAccuracyPercent(0, 0)).toBe(0);
    expect(calculateAccuracyPercent(3, 1)).toBe(75);

    const config: PracticeConfig = {
      mode: 'historical',
      regionOrEra: 'all',
      difficulty: 'all',
      subject1: 'name',
      subject2: 'emblem',
      personalized: false,
    };

    let session = createPairsSession(config, {}, { batchSize: 3, targetPairs: 6, seed: 7 });
    expect(session.batches.length).toBe(2);

    const batch0 = session.batches[0];
    const wrongLeft = batch0.leftItems[0];
    const wrongRight = batch0.rightItems.find((r) => r.entityId !== wrongLeft.entityId)!;

    const errRes = submitPairSelection(session, wrongLeft.itemId, wrongRight.itemId);
    expect(errRes.matched).toBe(false);
    expect(errRes.xpDelta).toBe(0);
    expect(errRes.session.combo).toBe(0);
    expect(errRes.session.wrongCount).toBe(1);
    session = errRes.session;

    for (let i = 0; i < batch0.pairs.length; i++) {
      const targetId = batch0.pairs[i].entityId;
      const l = batch0.leftItems.find((x) => x.entityId === targetId)!;
      const r = batch0.rightItems.find((x) => x.entityId === targetId)!;
      const res = submitPairSelection(session, l.itemId, r.itemId);
      expect(res.matched).toBe(true);
      expect(res.xpDelta).toBeGreaterThanOrEqual(BASE_PAIR_XP);
      session = res.session;
    }

    expect(session.currentBatchIndex).toBe(1);
    expect(session.combo).toBe(3);
    expect(session.maxCombo).toBe(3);
    expect(session.accuracyPercent).toBe(75);
    expect(session.completed).toBe(false);

    const batch1 = session.batches[1];
    for (const pair of batch1.pairs) {
      const l = batch1.leftItems.find((x) => x.entityId === pair.entityId)!;
      const r = batch1.rightItems.find((x) => x.entityId === pair.entityId)!;
      session = submitPairSelection(session, l.itemId, r.itemId).session;
    }

    expect(session.completed).toBe(true);
    expect(session.combo).toBe(6);
    expect(session.xpEarned).toBe(
      10 + 10 + 13 + 13 + 13 + 15
    );

    const updates = buildPairsKnowledgeUpdates(session, {});
    expect(updates.length).toBe(6);
  });
});

describe('practiceEngine — Fichas (Flashcards) e Integração com useGameStore', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetGameStore();
  });

  it('ordena fila de fichas priorizando needsReview e menor domínio e avalia errei/dificil/bom', () => {
    const knowledgeById: Record<string, EntityKnowledge> = {
      BRA: makeKnowledge({
        silhouette: 90,
        flag: 90,
        emblem: 90,
        capital: 90,
        neighborsOrSuccessors: 90,
        facts: 90,
        needsReview: false,
      }),
      PER: makeKnowledge({
        silhouette: 40,
        flag: 40,
        emblem: 40,
        capital: 40,
        neighborsOrSuccessors: 40,
        facts: 40,
        needsReview: true,
      }),
    };

    let session = createFlashcardSession(
      { mode: 'modern', regionOrEra: 'América do Sul', difficulty: 'all' },
      knowledgeById,
      { limit: 3, seed: 101 }
    );

    expect(session.cards[0].entityId).toBe('PER');
    expect(session.cards[0].needsReview).toBe(true);

    const r1 = rateFlashcard(session, 'errei', knowledgeById);
    expect(r1.xpDelta).toBe(FLASHCARD_XP.errei);
    expect(r1.entityUpdate.updates.needsReview).toBe(true);
    expect(r1.entityUpdate.updates.capital).toBe(25);
    session = r1.session;

    const r2 = rateFlashcard(session, 'dificil', knowledgeById);
    expect(r2.xpDelta).toBe(FLASHCARD_XP.dificil);
    session = r2.session;

    const r3 = rateFlashcard(session, 'bom', knowledgeById);
    expect(r3.xpDelta).toBe(FLASHCARD_XP.bom);
    expect(r3.session.completed).toBe(true);
    expect(r3.session.xpEarned).toBe(
      FLASHCARD_XP.errei + FLASHCARD_XP.dificil + FLASHCARD_XP.bom
    );
  });

  it('persiste XP e conhecimento na useGameStore sem alterar streak nem quebrar schemaVersion 1', () => {
    updateEntityKnowledge('BRA', {
      silhouette: 30,
      capital: 30,
      needsReview: true,
    });

    const before = getGameStoreState();
    expect(before.xp).toBe(0);

    const pairsSession = createPairsSession(
      {
        mode: 'modern',
        regionOrEra: 'América do Sul',
        difficulty: 'all',
        subject1: 'silhouette',
        subject2: 'capital',
        personalized: true,
      },
      before.knowledgeById,
      { batchSize: 2, targetPairs: 2, seed: 5 }
    );

    let s = pairsSession;
    for (const pair of s.batches[0].pairs) {
      const l = s.batches[0].leftItems.find((x) => x.entityId === pair.entityId)!;
      const r = s.batches[0].rightItems.find((x) => x.entityId === pair.entityId)!;
      s = submitPairSelection(s, l.itemId, r.itemId).session;
    }

    const updates = buildPairsKnowledgeUpdates(s, before.knowledgeById);
    recordPracticeOutcome(s.xpEarned, updates);

    const after = getGameStoreState();
    expect(after.xp).toBe(s.xpEarned);
    expect(after.streak).toEqual(before.streak);
    expect(after.dailyRecords).toEqual(before.dailyRecords);
    expect(after.knowledgeById['BRA'].silhouette).toBeGreaterThanOrEqual(45);

    const backupValidation = validateBackupPayload(JSON.parse(exportBackupJson()));
    expect(backupValidation.valid).toBe(true);
  });
});
