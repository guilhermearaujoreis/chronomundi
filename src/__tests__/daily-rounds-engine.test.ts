import { beforeEach, describe, expect, it } from 'vitest';
import {
  COUNTRIES,
  COUNTRY_BY_ID,
  HISTORICAL_BY_ID,
  HISTORICAL_TERRITORIES,
} from '../data';
import {
  calculateEntityMasteryPercent,
  calculatePlayerLevel,
  createBackupSnapshot,
  getGameStoreState,
  recordDailyGame,
  resetGameStore,
  updateEntityKnowledge,
  validateBackupPayload,
} from '../store/useGameStore';
import type { Country, DailyRoundId } from '../types/game';
import {
  CARDINAL_DIRECTIONS_ORDER,
  DAILY_ROUND_ORDER,
  DAILY_SESSION_STORAGE_KEY,
  PLAYABLE_ROUND_IDS,
  TRIVIA_LAYER_ORDER,
  advanceToNextRound,
  buildDailyRecordFromSession,
  calculateDailySessionXp,
  clearDailySessionsFromStorage,
  createDailySession,
  formatDailyShareTextPt,
  getOrCreateDailySession,
  getRoundLabelPt,
  giveUpRound,
  goToRound,
  isRoundUnlocked,
  loadDailySessionFromStorage,
  saveDailySessionToStorage,
  submitCapitalLocateGuess,
  submitCapitalNameGuess,
  submitCurrencyGuess,
  submitEconomyOrGovGuess,
  submitEmblemGuess,
  submitFlagGuess,
  submitLandmarkGuess,
  submitLanguageOrRivalChoice,
  submitNeighborGuess,
  submitOrientationGuess,
  submitPhraseLanguageGuess,
  submitPopulationOrPeriodGuess,
  submitPopulousCityGuess,
  submitPrimaryEntityGuess,
  submitTerritorySizeGuess,
  submitTriviaGuess,
  syncDailySessionToStore,
} from '../utils/dailyRoundsEngine';
import { normalizeSearchText } from '../utils/geo';

beforeEach(() => {
  window.localStorage.clear();
  clearDailySessionsFromStorage();
  resetGameStore();
});

describe('auditoria de geração das 14 rodadas para todas as 247 entidades', () => {
  it('gera especificações determinísticas, sem alternativas duplicadas e sem resíduos em inglês para todos os 197 países e 50 territórios históricos', () => {
    const englishForbidden =
      /\b(GUESS|Show all|NEIGHBOU?R|All Time|AVG GUESSES)\b/;

    for (const roundId of DAILY_ROUND_ORDER) {
      expect(getRoundLabelPt(roundId, 'modern')).not.toMatch(englishForbidden);
      expect(getRoundLabelPt(roundId, 'historical')).not.toMatch(
        englishForbidden
      );
    }

    for (const country of COUNTRIES) {
      const session = createDailySession('2026-12-23', 'modern', {
        targetOverride: country,
      });
      const { specs } = session;

      expect(specs.pais.targetId).toBe(country.id);
      expect(specs.capital.clickablePoints).toHaveLength(4);
      expect(
        specs.capital.clickablePoints.some((pt) => pt.id === 'capital')
      ).toBe(true);
      expect(
        new Set(specs.capital.nameOptionsPt.map(normalizeSearchText)).size
      ).toBe(4);
      expect(new Set(specs.bandeira.optionEntityIds).size).toBe(4);
      expect(specs.bandeira.optionEntityIds).toContain(country.id);
      expect(new Set(specs.marco.optionEntityIds).size).toBe(4);
      expect(new Set(specs.emblema.optionEntityIds).size).toBe(4);
      expect(specs.linguas.optionsPt).toHaveLength(6);
      expect(
        new Set(specs.linguas.optionsPt.map(normalizeSearchText)).size
      ).toBe(6);
      expect(specs.linguas.phraseOptionsPt).toHaveLength(4);
      expect(new Set(specs.economia.optionsPt).size).toBe(4);
      expect(new Set(specs.populacao.part1.optionsPt).size).toBe(4);
      expect(new Set(specs.populacao.part2.optionsPt).size).toBe(4);
      expect(
        new Set(specs.cidades.optionsPt.map(normalizeSearchText)).size
      ).toBe(4);
      expect(new Set(specs.tamanho.optionsPt).size).toBe(4);
    }

    for (const territory of HISTORICAL_TERRITORIES) {
      const session = createDailySession('2026-12-23', 'historical', {
        targetOverride: territory,
      });
      const { specs } = session;

      expect(specs.pais.targetId).toBe(territory.id);
      expect(specs.vizinhos.variant).toBe('historical-successors');
      expect(specs.vizinhos.targetCountryIds.length).toBeGreaterThanOrEqual(1);
      expect(specs.vizinhos.targetCountryIds.length).toBeLessThanOrEqual(6);
      expect(specs.capital.clickablePoints).toHaveLength(4);
      expect(
        specs.capital.clickablePoints.some((pt) => pt.id === 'capital')
      ).toBe(true);
      expect(new Set(specs.bandeira.optionEntityIds).size).toBe(4);
      expect(new Set(specs.marco.optionEntityIds).size).toBe(4);
      expect(new Set(specs.emblema.optionEntityIds).size).toBe(4);
      expect(specs.linguas.variant).toBe('historical-rivals');
      expect(
        new Set(specs.linguas.optionsPt.map(normalizeSearchText)).size
      ).toBe(6);
      expect(new Set(specs.economia.optionsPt).size).toBe(4);
      expect(new Set(specs.populacao.part1.optionsPt).size).toBe(4);
      expect(new Set(specs.populacao.part2.optionsPt).size).toBe(4);
      expect(
        new Set(specs.cidades.optionsPt.map(normalizeSearchText)).size
      ).toBe(4);
      expect(new Set(specs.tamanho.optionsPt).size).toBe(4);
    }
  });
});

describe('fluxo completo das 14 rodadas — Modo Moderno', () => {
  it('bloqueia rodadas bônus antes da Rodada 1, percorre todas as 14 rodadas com vitória e gera resumo em PT-BR', () => {
    const brazil = COUNTRY_BY_ID.get('BRA')!;
    let session = createDailySession('2026-12-23', 'modern', {
      targetOverride: brazil,
      startedAtIso: '2026-12-23T12:00:00.000Z',
    });

    // Antes de concluir Rodada 1, rodadas 2..14 ficam bloqueadas
    expect(isRoundUnlocked(session, 'pais')).toBe(true);
    expect(isRoundUnlocked(session, 'vizinhos')).toBe(false);
    expect(isRoundUnlocked(session, 'resumo')).toBe(false);
    expect(goToRound(session, 'capital').accepted).toBe(false);
    expect(submitNeighborGuess(session, 'ARG').accepted).toBe(false);

    // Rodada 1: 1 palpite incorreto (ARG) + palpite duplicado rejeitado + acerto (BRA) na 2ª tentativa
    const r1Wrong = submitPrimaryEntityGuess(
      session,
      'ARG',
      '2026-12-23T12:00:15.000Z'
    );
    expect(r1Wrong.accepted).toBe(true);
    session = r1Wrong.session;
    expect(session.rounds.pais.guesses).toHaveLength(1);
    expect(session.rounds.pais.guesses[0].distanceKm).toBeGreaterThan(0);
    expect(session.rounds.pais.guesses[0].proximityPercent).toBeLessThan(100);

    // Duplicata não consome tentativa
    const r1Dup = submitPrimaryEntityGuess(session, 'ARG');
    expect(r1Dup.accepted).toBe(false);
    expect(r1Dup.session.rounds.pais.guesses).toHaveLength(1);

    // Acerto na 2ª tentativa
    const r1Win = submitPrimaryEntityGuess(
      session,
      'BRA',
      '2026-12-23T12:00:30.000Z'
    );
    expect(r1Win.accepted).toBe(true);
    session = r1Win.session;
    expect(session.rounds.pais.status).toBe('won');
    expect(session.rounds.pais.guesses[1].distanceKm).toBe(0);
    expect(session.rounds.pais.guesses[1].proximityPercent).toBe(100);
    expect(isRoundUnlocked(session, 'vizinhos')).toBe(true);

    // Rodada 2: Vizinhos
    session = advanceToNextRound(session).session;
    expect(session.currentRoundId).toBe('vizinhos');
    // O próprio país não conta como vizinho
    expect(submitNeighborGuess(session, 'BRA').accepted).toBe(false);
    for (const neighborId of session.specs.vizinhos.targetCountryIds) {
      const res = submitNeighborGuess(session, neighborId);
      expect(res.accepted).toBe(true);
      session = res.session;
    }
    expect(session.rounds.vizinhos.status).toBe('won');

    // Rodada 3: Capital (1. NOME sem acento + 2. LOCALIZAR)
    session = advanceToNextRound(session).session;
    expect(session.currentRoundId).toBe('capital');
    // Localizar antes do nome é rejeitado
    expect(submitCapitalLocateGuess(session, 'capital').accepted).toBe(false);
    session = submitCapitalNameGuess(session, 'brasilia').session;
    expect(session.rounds.capital.nameWon).toBe(true);
    expect(session.rounds.capital.stage).toBe('locate');
    session = submitCapitalLocateGuess(session, 'capital').session;
    expect(session.rounds.capital.status).toBe('won');

    // Rodada 4: Orientação
    session = advanceToNextRound(session).session;
    expect(session.currentRoundId).toBe('orientacao');
    session = submitOrientationGuess(
      session,
      session.specs.orientacao.expectedDirection
    ).session;
    expect(session.rounds.orientacao.status).toBe('won');

    // Rodada 5: Bandeira
    session = advanceToNextRound(session).session;
    session = submitFlagGuess(session, 'BRA').session;
    expect(session.rounds.bandeira.status).toBe('won');

    // Rodada 6: Trivia (3 camadas)
    session = advanceToNextRound(session).session;
    for (const layerKey of TRIVIA_LAYER_ORDER) {
      const correctIdx = session.specs.trivia.layers[layerKey].correctIndex;
      session = submitTriviaGuess(session, correctIdx).session;
    }
    expect(session.rounds.trivia.status).toBe('won');
    expect(session.rounds.trivia.correctCount).toBe(3);

    // Rodada 7: Marco
    session = advanceToNextRound(session).session;
    session = submitLandmarkGuess(session, 'BRA').session;
    expect(session.rounds.marco.status).toBe('won');

    // Rodada 8: Emblema
    session = advanceToNextRound(session).session;
    session = submitEmblemGuess(session, 'BRA').session;
    expect(session.rounds.emblema.status).toBe('won');

    // Rodada 9: Línguas & Frase
    session = advanceToNextRound(session).session;
    for (const lang of session.specs.linguas.targetItems) {
      session = submitLanguageOrRivalChoice(session, lang).session;
    }
    expect(session.rounds.linguas.stage).toBe('phrase');
    session = submitPhraseLanguageGuess(
      session,
      session.specs.linguas.phraseTargetLanguage!
    ).session;
    expect(session.rounds.linguas.status).toBe('won');

    // Rodada 10: PIB per Capita
    session = advanceToNextRound(session).session;
    session = submitEconomyOrGovGuess(
      session,
      session.specs.economia.correctIndex
    ).session;
    expect(session.rounds.economia.status).toBe('won');

    // Rodada 11: População & Moeda
    session = advanceToNextRound(session).session;
    session = submitPopulationOrPeriodGuess(
      session,
      session.specs.populacao.part1.correctIndex
    ).session;
    expect(session.rounds.populacao.stage).toBe('part2');
    session = submitCurrencyGuess(
      session,
      session.specs.populacao.part2.correctIndex
    ).session;
    expect(session.rounds.populacao.status).toBe('won');

    // Rodada 12: Cidades Populosas
    session = advanceToNextRound(session).session;
    session = submitPopulousCityGuess(
      session,
      session.specs.cidades.correctIndex
    ).session;
    expect(session.rounds.cidades.status).toBe('won');

    // Rodada 13: Tamanho Territorial
    session = advanceToNextRound(session).session;
    session = submitTerritorySizeGuess(
      session,
      session.specs.tamanho.correctIndex
    ).session;
    expect(session.rounds.tamanho.status).toBe('won');

    // Rodada 14: Resumo Final
    const navSummary = advanceToNextRound(
      session,
      '2026-12-23T12:03:00.000Z'
    );
    expect(navSummary.accepted).toBe(true);
    session = navSummary.session;
    expect(session.currentRoundId).toBe('resumo');
    expect(advanceToNextRound(session).accepted).toBe(false);

    for (const rId of PLAYABLE_ROUND_IDS) {
      expect(session.rounds[rId].status).toBe('won');
    }

    const share = formatDailyShareTextPt(session);
    expect(share).toContain('ChronoMundi — Mundo Atual (2026-12-23)');
    expect(share).toContain('Território: 2/6 🎯');
    expect(share).toContain('🟢🟢🟢🟢🟢🟢🟢🟢🟢🟢🟢🟢');
    expect(share).toContain('XP');
    expect(share.endsWith('\nhttps://chronomundi.vercel.app')).toBe(true);
    expect(share.match(/https:\/\/chronomundi\.vercel\.app/g)).toHaveLength(1);
  });
});

describe('fluxo completo das 14 rodadas — Modo Histórico', () => {
  it('executa as variantes históricas (sucessores, rivais, governo, período a.C./d.C. e metrópole sucessora)', () => {
    const rome = HISTORICAL_BY_ID.get('imperio-romano')!;
    let session = createDailySession('2026-12-23', 'historical', {
      targetOverride: rome,
    });

    // Rodada 1: Strike de 1ª tentativa
    session = submitPrimaryEntityGuess(session, 'imperio-romano').session;
    expect(session.rounds.pais.status).toBe('won');

    // Rodada 2: Países Sucessores Atuais
    for (const succId of session.specs.vizinhos.targetCountryIds) {
      session = submitNeighborGuess(session, succId).session;
    }
    expect(session.rounds.vizinhos.status).toBe('won');

    // Rodada 3: Capital (Roma)
    session = submitCapitalNameGuess(session, 'Roma').session;
    session = submitCapitalLocateGuess(session, 'capital').session;
    expect(session.rounds.capital.status).toBe('won');

    // Rodada 4..8
    session = submitOrientationGuess(
      session,
      session.specs.orientacao.expectedDirection
    ).session;
    session = submitFlagGuess(session, 'imperio-romano').session;

    // Trivia com 2 acertos e 1 erro ainda vence (2/3)
    const fIdx = session.specs.trivia.layers.facts.correctIndex;
    const gIdx = session.specs.trivia.layers.general.correctIndex;
    const hWrong = ((session.specs.trivia.layers.history.correctIndex + 1) %
      4) as 0 | 1 | 2 | 3;
    session = submitTriviaGuess(session, fIdx).session;
    session = submitTriviaGuess(session, gIdx).session;
    session = submitTriviaGuess(session, hWrong).session;
    expect(session.rounds.trivia.status).toBe('won');
    expect(session.rounds.trivia.correctCount).toBe(2);

    session = submitLandmarkGuess(session, 'imperio-romano').session;
    session = submitEmblemGuess(session, 'imperio-romano').session;

    // Rodada 9: Rivais Históricos (encerra sem sub-etapa de frase)
    for (const rival of session.specs.linguas.targetItems) {
      session = submitLanguageOrRivalChoice(session, rival).session;
    }
    expect(session.rounds.linguas.stage).toBe('done');
    expect(session.rounds.linguas.status).toBe('won');

    // Rodadas 10..13
    session = submitEconomyOrGovGuess(
      session,
      session.specs.economia.correctIndex
    ).session;
    expect(session.specs.populacao.part1.optionsPt.join(' ')).toMatch(/a\.C\./);
    session = submitPopulationOrPeriodGuess(
      session,
      session.specs.populacao.part1.correctIndex
    ).session;
    session = submitCurrencyGuess(
      session,
      session.specs.populacao.part2.correctIndex
    ).session;
    session = submitPopulousCityGuess(
      session,
      session.specs.cidades.correctIndex
    ).session;
    session = submitTerritorySizeGuess(
      session,
      session.specs.tamanho.correctIndex
    ).session;

    expect(session.rounds.economia.status).toBe('won');
    expect(session.rounds.populacao.status).toBe('won');
    expect(session.rounds.cidades.status).toBe('won');
    expect(session.rounds.tamanho.status).toBe('won');

    const share = formatDailyShareTextPt(session);
    expect(share).toContain('Modo Histórico');
    expect(share).toContain('1/6 ⚡');
    expect(share.endsWith('\nhttps://chronomundi.vercel.app')).toBe(true);
  });
});

describe('casos de borda das rodadas', () => {
  it('ativa sub-modo island-nearest quando um país insular possui 0 vizinhos', () => {
    const baseCountry = COUNTRY_BY_ID.get('ISL') ?? COUNTRIES[0];
    const zeroNeighborsIsland: Country = {
      ...baseCountry,
      neighbors: [],
      topLanguages: ['Islandês'],
      topCities: ['Reykjavík'],
    };

    let session = createDailySession('2026-12-23', 'modern', {
      targetOverride: zeroNeighborsIsland,
    });
    expect(session.specs.vizinhos.variant).toBe('island-nearest');
    expect(session.specs.vizinhos.optionCountryIds).toHaveLength(4);
    expect(session.specs.vizinhos.maxAttempts).toBe(2);
    expect(session.specs.linguas.targetItems).toHaveLength(1);
    expect(session.specs.cidades.optionsPt).toHaveLength(4);

    // Conclui Rodada 1 para liberar Rodada 2
    session = submitPrimaryEntityGuess(session, zeroNeighborsIsland.id).session;

    // País fora das 4 opções da rodada insular é rejeitado sem gastar tentativa
    const outsideCountry = COUNTRIES.find(
      (c) =>
        c.id !== zeroNeighborsIsland.id &&
        !session.specs.vizinhos.optionCountryIds.includes(c.id)
    )!;
    const rejected = submitNeighborGuess(session, outsideCountry.id);
    expect(rejected.accepted).toBe(false);
    expect(rejected.session.rounds.vizinhos.attemptsUsed).toBe(0);

    // Acerta o país mais próximo
    const nearestId = session.specs.vizinhos.targetCountryIds[0];
    const hit = submitNeighborGuess(session, nearestId);
    expect(hit.accepted).toBe(true);
    expect(hit.session.rounds.vizinhos.status).toBe('won');
  });

  it('limita proximidade de palpite incorreto a no máximo 99% mesmo entre microestados vizinhos (ITA vs VAT)', () => {
    const vatican = COUNTRY_BY_ID.get('VAT')!;
    const session = createDailySession('2026-12-23', 'modern', {
      targetOverride: vatican,
    });
    const afterItaly = submitPrimaryEntityGuess(session, 'ITA').session;
    const guess = afterItaly.rounds.pais.guesses[0];
    expect(guess.isCorrect).toBe(false);
    expect(guess.distanceKm).toBeLessThan(150);
    expect(guess.proximityPercent).toBeLessThanOrEqual(99);
  });

  it('encerra Rodada 1 por derrota após 6 erros e diferencia Desistir (lost) de Pular (skipped) nas bônus', () => {
    const target = COUNTRY_BY_ID.get('BRA')!;
    let session = createDailySession('2026-12-23', 'modern', {
      targetOverride: target,
    });

    const sixWrongIds = ['ARG', 'CHL', 'PER', 'COL', 'URY', 'PRY'];
    for (const wrongId of sixWrongIds) {
      session = submitPrimaryEntityGuess(session, wrongId).session;
    }
    expect(session.rounds.pais.status).toBe('lost');
    expect(buildDailyRecordFromSession(session).guessesCount).toBe('fail');

    // Rodada bônus sem nenhuma tentativa → 'skipped'
    session = giveUpRound(session, 'bandeira').session;
    expect(session.rounds.bandeira.status).toBe('skipped');

    // Rodada bônus com tentativa parcial → 'lost'
    const wrongDir = CARDINAL_DIRECTIONS_ORDER.find(
      (d) => d !== session.specs.orientacao.expectedDirection
    )!;
    session = submitOrientationGuess(session, wrongDir).session;
    expect(session.rounds.orientacao.status).toBe('pending');
    session = giveUpRound(session, 'orientacao').session;
    expect(session.rounds.orientacao.status).toBe('lost');
  });
});

describe('pontuação XP, nível, sequência, domínio progressivo e persistência de sessão', () => {
  it('calcula curva progressiva de nível (calculatePlayerLevel) com títulos 100% PT-BR', () => {
    expect(calculatePlayerLevel(-50)).toMatchObject({
      level: 1,
      totalXp: 0,
      currentLevelXp: 0,
      nextLevelXp: 200,
      titlePt: 'Explorador Iniciante',
    });
    expect(calculatePlayerLevel(199)).toMatchObject({
      level: 1,
      currentLevelXp: 199,
      nextLevelXp: 200,
    });
    expect(calculatePlayerLevel(200)).toMatchObject({
      level: 2,
      currentLevelXp: 0,
      nextLevelXp: 300,
      titlePt: 'Cartógrafo',
    });
    expect(calculatePlayerLevel(500)).toMatchObject({
      level: 3,
      currentLevelXp: 0,
      nextLevelXp: 400,
      titlePt: 'Navegador',
    });
    expect(calculatePlayerLevel(5000).level).toBeGreaterThanOrEqual(8);
  });

  it('aplica XP por tentativa, crédito parcial, multiplicador de dificuldade e 50% em replay de Arquivo', () => {
    const easyCountry: Country = {
      ...COUNTRY_BY_ID.get('BRA')!,
      difficulty: 'facil',
    };
    const hardCountry: Country = {
      ...easyCountry,
      difficulty: 'dificil',
    };

    // Strike de 1ª em dificuldade fácil = 120 XP
    let sEasy = createDailySession('2026-12-20', 'modern', {
      targetOverride: easyCountry,
    });
    sEasy = submitPrimaryEntityGuess(sEasy, easyCountry.id).session;
    expect(calculateDailySessionXp(sEasy)).toBe(120);

    // Crédito parcial na Capital: acerta NOME (+12 XP) e erra 2 vezes LOCALIZAR
    sEasy = submitCapitalNameGuess(sEasy, easyCountry.capital).session;
    sEasy = submitCapitalLocateGuess(sEasy, 'distrator-1').session;
    sEasy = submitCapitalLocateGuess(sEasy, 'distrator-2').session;
    expect(sEasy.rounds.capital.status).toBe('lost');
    expect(calculateDailySessionXp(sEasy)).toBe(132);

    // Strike de 1ª em dificuldade difícil = 120 * 1.2 = 144 XP
    let sHard = createDailySession('2026-12-20', 'modern', {
      targetOverride: hardCountry,
    });
    sHard = submitPrimaryEntityGuess(sHard, hardCountry.id).session;
    expect(calculateDailySessionXp(sHard)).toBe(144);

    // Replay de arquivo = 50% XP (72 XP) e não altera sequência
    let sReplay = createDailySession('2026-12-10', 'modern', {
      targetOverride: hardCountry,
      isArchiveReplay: true,
    });
    sReplay = submitPrimaryEntityGuess(sReplay, hardCountry.id).session;
    expect(calculateDailySessionXp(sReplay)).toBe(72);

    syncDailySessionToStore(sReplay);
    expect(getGameStoreState().xp).toBe(72);
    expect(getGameStoreState().streak.modern.current).toBe(0);
  });

  it('sincroniza de forma incremental e idempotente XP, sequência e as 6 dimensões do conhecimento sem inflar XP nem quebrar backup v1', () => {
    // Pré-existente no Mapa de Conhecimento: flag = 80, emblem = 90
    updateEntityKnowledge('BRA', { flag: 80, emblem: 90 });

    const brazil: Country = {
      ...COUNTRY_BY_ID.get('BRA')!,
      difficulty: 'facil',
    };
    let session = createDailySession('2026-12-23', 'modern', {
      targetOverride: brazil,
    });

    // Enquanto Rodada 1 está pendente, não grava DailyRecord no store
    expect(syncDailySessionToStore(session).recorded).toBe(false);
    expect(getGameStoreState().xp).toBe(0);

    // Conclui Rodada 1 na 1ª tentativa (120 XP) e sincroniza
    session = submitPrimaryEntityGuess(session, 'BRA').session;
    const sync1 = syncDailySessionToStore(session);
    session = sync1.session;
    expect(sync1.recorded).toBe(true);
    expect(getGameStoreState().xp).toBe(120);
    expect(getGameStoreState().streak.modern.current).toBe(1);
    expect(getGameStoreState().knowledgeById.BRA.silhouette).toBe(100);
    // Dimensões não jogadas na sessão preservam valores anteriores
    expect(getGameStoreState().knowledgeById.BRA.emblem).toBe(90);

    // Sincronizar novamente sem mudanças não duplica XP nem deriva conhecimento
    session = syncDailySessionToStore(session).session;
    expect(getGameStoreState().xp).toBe(120);
    expect(getGameStoreState().streak.modern.current).toBe(1);

    // Joga Rodada 5 (Bandeira, +25 XP -> total 145 XP) e sincroniza
    session = submitFlagGuess(session, 'BRA').session;
    session = syncDailySessionToStore(session).session;
    expect(getGameStoreState().xp).toBe(145);
    expect(getGameStoreState().dailyRecords['2026-12-23'].modern?.xpEarned).toBe(
      145
    );
    // EMA contra baseline 80 com nota 100 = round(80*0.35 + 100*0.65) = 93
    expect(getGameStoreState().knowledgeById.BRA.flag).toBe(93);
    expect(
      calculateEntityMasteryPercent(getGameStoreState().knowledgeById.BRA)
    ).toBeGreaterThan(0);

    // Se o jogador perde a Rodada 1 em outra data, marca needsReview = true e zera sequência atual
    const nextTarget = COUNTRY_BY_ID.get('FRA')!;
    let failSession = createDailySession('2026-12-24', 'modern', {
      targetOverride: nextTarget,
    });
    failSession = giveUpRound(failSession, 'pais').session;
    syncDailySessionToStore(failSession);
    expect(getGameStoreState().streak.modern).toMatchObject({
      current: 0,
      max: 1,
    });
    expect(getGameStoreState().knowledgeById.FRA.needsReview).toBe(true);

    // Contrato de backup schemaVersion 1 continua 100% íntegro
    expect(validateBackupPayload(createBackupSnapshot()).valid).toBe(true);

    // Verifica que recordDailyGame direto também aplica delta de XP sem inflar
    const rec = getGameStoreState().dailyRecords['2026-12-23'].modern!;
    recordDailyGame({ ...rec, xpEarned: 170 });
    expect(getGameStoreState().xp).toBe(170);
  });

  it('persiste e restaura sessão parcial em chronomundi:daily-session:v1, trata JSON corrompido e limita a 20 sessões', () => {
    let session = getOrCreateDailySession('2026-12-23', 'modern');
    const wrongCountry = COUNTRIES.find((c) => c.id !== session.targetId)!;
    session = submitPrimaryEntityGuess(session, wrongCountry.id).session;
    saveDailySessionToStorage(session);

    // Recarregamento restaura o palpite parcial
    const reloaded = loadDailySessionFromStorage('2026-12-23', 'modern');
    expect(reloaded).not.toBeNull();
    expect(reloaded!.rounds.pais.guesses).toHaveLength(1);
    expect(reloaded!.rounds.pais.guesses[0].entityId).toBe(wrongCountry.id);

    // JSON corrompido em chronomundi:daily-session:v1 cai em fallback seguro
    window.localStorage.setItem(DAILY_SESSION_STORAGE_KEY, '{ json-quebrado');
    expect(loadDailySessionFromStorage('2026-12-23', 'modern')).toBeNull();
    const freshAgain = getOrCreateDailySession('2026-12-23', 'modern');
    expect(freshAgain.rounds.pais.guesses).toHaveLength(0);

    // Limite máximo de 20 sessões armazenadas
    for (let day = 1; day <= 25; day++) {
      const dateKey = `2026-11-${String(day).padStart(2, '0')}`;
      const s = createDailySession(dateKey, 'modern', {
        startedAtIso: `2026-11-${String(day).padStart(2, '0')}T10:00:00.000Z`,
      });
      saveDailySessionToStorage(s);
    }
    const rawDict = JSON.parse(
      window.localStorage.getItem(DAILY_SESSION_STORAGE_KEY) ?? '{}'
    ) as Record<string, DailyRoundId>;
    expect(Object.keys(rawDict).length).toBeLessThanOrEqual(20);
  });
});
