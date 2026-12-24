import { beforeEach, describe, expect, it } from 'vitest';
import { COUNTRIES, HISTORICAL_TERRITORIES } from '../data';
import entitiesEnRaw from '../data/i18n/entities-en.json';
import {
  getEntitySearchTerms,
  getLocalizedCountry,
  getLocalizedHistoricalTerritory,
} from '../i18n/localizeEntity';
import {
  formatDateLabel,
  formatHistoricalPeriod,
  getContinentLabel,
  getHistoricalEraLabel,
  t,
} from '../i18n/messages';
import type { EntitiesEnDataset } from '../i18n/types';
import {
  calculatePlayerLevel,
  createInitialGameStoreState,
  getGameStoreState,
  getStoreLocale,
  importBackupJson,
  resetGameStore,
  setLocale,
} from '../store/useGameStore';
import type { ChronoMundiBackup } from '../types/game';
import {
  DAILY_ROUND_ORDER,
  clearDailySessionsFromStorage,
  createDailySession,
  formatDailyShareText,
  getRoundLabel,
  getTriviaLayerLabel,
  submitPrimaryEntityGuess,
} from '../utils/dailyRoundsEngine';
import {
  buildEntityInspectionData,
  computeContinentSummaries,
  computeHistoricalEraSummaries,
  getDimensionLabelPt,
  getFilteredKnowledgeEntities,
  getMasteryLevelMeta,
} from '../utils/knowledgeMapEngine';
import {
  createFlashcardSession,
  createPairsSession,
  getAvailableSubjectsForMode,
  getSubjectLabel,
} from '../utils/practiceEngine';

const ENTITIES_EN = entitiesEnRaw as unknown as EntitiesEnDataset;

beforeEach(() => {
  window.localStorage.clear();
  clearDailySessionsFromStorage();
  resetGameStore();
});

describe('Fatia 5A: dataset entities-en.json (197 modernas + 100 históricas)', () => {
  it('cobre 100% das 197 entidades modernas com campos completos e sem vazamentos PT-BR', () => {
    expect(Object.keys(ENTITIES_EN.modern)).toHaveLength(197);

    const ptLeakPattern =
      /\b(Qual destas|Qual é a|Qual é o|hab\.|a\.C\.|d\.C\.|Território Histórico|Países Sucessores|Mundo Atual|Modo Histórico)\b/i;

    for (const country of COUNTRIES) {
      const tr = ENTITIES_EN.modern[country.id];
      expect(tr, `Tradução ausente para ${country.id}`).toBeDefined();
      expect(tr.name.trim().length).toBeGreaterThan(0);
      expect(tr.capital.trim().length).toBeGreaterThan(0);
      expect(tr.currencyName.trim().length).toBeGreaterThan(0);
      expect(tr.emblemDescription.trim().length).toBeGreaterThan(0);
      expect(tr.topCities).toHaveLength(country.topCities.length);
      expect(tr.topLanguages).toHaveLength(country.topLanguages.length);
      expect(tr.samplePhrase.translation.trim().length).toBeGreaterThan(0);
      expect(tr.samplePhrase.language.trim().length).toBeGreaterThan(0);
      expect(tr.landmark.name.trim().length).toBeGreaterThan(0);
      expect(tr.landmark.description.trim().length).toBeGreaterThan(0);

      for (const layer of ['facts', 'general', 'history'] as const) {
        expect(tr.trivia[layer].question.trim().length).toBeGreaterThan(0);
        expect(tr.trivia[layer].options).toHaveLength(4);
        for (const opt of tr.trivia[layer].options) {
          expect(opt.trim().length).toBeGreaterThan(0);
          expect(opt).not.toMatch(ptLeakPattern);
        }
        expect(tr.trivia[layer].question).not.toMatch(ptLeakPattern);
      }

      const loc = getLocalizedCountry(country, 'en');
      expect(loc.namePt).toBe(tr.name);
      expect(loc.continentLabel).toBe(getContinentLabel(country.continent, 'en'));
      expect(loc.trivia.facts.correctIndex).toBe(country.trivia.facts.correctIndex);

      const searchTerms = getEntitySearchTerms(country, 'en');
      expect(searchTerms.name).toBe(tr.name);
      expect(searchTerms.aliases).toContain(country.namePt);
    }
  });

  it('cobre 100% das 100 entidades históricas com campos completos e sem vazamentos PT-BR', () => {
    expect(Object.keys(ENTITIES_EN.historical)).toHaveLength(HISTORICAL_TERRITORIES.length);

    const ptLeakPattern =
      /\b(Qual destas|Qual era a|Qual período|Qual moeda|a\.C\.|d\.C\.|Império|Reino)\b/;

    for (const territory of HISTORICAL_TERRITORIES) {
      const tr = ENTITIES_EN.historical[territory.id];
      expect(tr, `Tradução ausente para ${territory.id}`).toBeDefined();
      expect(tr.name.trim().length).toBeGreaterThan(0);
      expect(tr.capital.trim().length).toBeGreaterThan(0);
      expect(tr.emblemDescription.trim().length).toBeGreaterThan(0);
      expect(tr.historicalRivals).toHaveLength(territory.historicalRivals.length);
      expect(tr.governmentAndCurrency.government.trim().length).toBeGreaterThan(0);
      expect(tr.governmentAndCurrency.currency.trim().length).toBeGreaterThan(0);
      expect(tr.landmark.name.trim().length).toBeGreaterThan(0);
      expect(tr.landmark.description.trim().length).toBeGreaterThan(0);

      for (const layer of ['facts', 'general', 'history'] as const) {
        expect(tr.trivia[layer].question.trim().length).toBeGreaterThan(0);
        expect(tr.trivia[layer].options).toHaveLength(4);
        for (const opt of tr.trivia[layer].options) {
          expect(opt.trim().length).toBeGreaterThan(0);
        }
      }

      const loc = getLocalizedHistoricalTerritory(territory, 'en');
      expect(loc.namePt).toBe(tr.name);
      expect(loc.eraLabel).toBe(getHistoricalEraLabel(territory.era, 'en'));
      expect(tr.name).not.toMatch(ptLeakPattern);
    }
  });
});

describe('Fatia 5A: determinismo e localização no dailyRoundsEngine', () => {
  it('gera todas as 14 rodadas em "en" para todas as 297 entidades mantendo o mesmo alvo e gabarito de "pt-BR"', () => {
    const ptLeakInSpecs =
      /\b(Qual destas|Qual é a|Qual é o|Qual era|Identifique|Selecione os|Em qual direção|Em qual idioma|hab\.|km²|a\.C\.|d\.C\.)\b/;

    for (const roundId of DAILY_ROUND_ORDER) {
      expect(getRoundLabel(roundId, 'modern', 'en')).not.toMatch(
        /País|Vizinhos|Orientação|Bandeira|Línguas|População|Cidades|Tamanho|Resumo/
      );
      expect(getRoundLabel(roundId, 'historical', 'en')).not.toMatch(
        /Território|Sucessores|Rivais|Governo|Período/
      );
    }
    expect(getTriviaLayerLabel('facts', 'en')).toBe('1. Facts');
    expect(getTriviaLayerLabel('general', 'en')).toBe('2. General');
    expect(getTriviaLayerLabel('history', 'en')).toBe('3. History');

    for (const country of COUNTRIES) {
      const sPt = createDailySession('2026-12-23', 'modern', {
        targetOverride: country,
        locale: 'pt-BR',
      });
      const sEn = createDailySession('2026-12-23', 'modern', {
        targetOverride: country,
        locale: 'en',
      });

      expect(sEn.targetId).toBe(sPt.targetId);
      expect(sEn.specs.pais.targetId).toBe(sPt.specs.pais.targetId);
      expect(sEn.specs.vizinhos.targetCountryIds).toEqual(
        sPt.specs.vizinhos.targetCountryIds
      );
      expect(sEn.specs.bandeira.correctEntityId).toBe(
        sPt.specs.bandeira.correctEntityId
      );
      expect(sEn.specs.marco.correctEntityId).toBe(
        sPt.specs.marco.correctEntityId
      );
      expect(sEn.specs.emblema.correctEntityId).toBe(
        sPt.specs.emblema.correctEntityId
      );
      expect(sEn.specs.orientacao.expectedDirection).toBe(
        sPt.specs.orientacao.expectedDirection
      );
      expect(sEn.specs.economia.correctIndex).toBe(
        sPt.specs.economia.correctIndex
      );
      expect(sEn.specs.populacao.part1.correctIndex).toBe(
        sPt.specs.populacao.part1.correctIndex
      );
      expect(sEn.specs.tamanho.correctIndex).toBe(
        sPt.specs.tamanho.correctIndex
      );

      expect(sEn.specs.vizinhos.promptPt).not.toMatch(ptLeakInSpecs);
      expect(sEn.specs.orientacao.promptPt).not.toMatch(ptLeakInSpecs);
      expect(sEn.specs.bandeira.promptPt).not.toMatch(ptLeakInSpecs);
      expect(sEn.specs.economia.promptPt).not.toMatch(ptLeakInSpecs);
      expect(sEn.specs.populacao.part1.promptPt).not.toMatch(ptLeakInSpecs);
      expect(sEn.specs.populacao.part2.promptPt).not.toMatch(ptLeakInSpecs);
      expect(sEn.specs.cidades.promptPt).not.toMatch(ptLeakInSpecs);
      expect(sEn.specs.tamanho.promptPt).not.toMatch(ptLeakInSpecs);
    }

    for (const territory of HISTORICAL_TERRITORIES) {
      const sPt = createDailySession('2026-12-23', 'historical', {
        targetOverride: territory,
        locale: 'pt-BR',
      });
      const sEn = createDailySession('2026-12-23', 'historical', {
        targetOverride: territory,
        locale: 'en',
      });

      expect(sEn.targetId).toBe(sPt.targetId);
      expect(sEn.specs.vizinhos.targetCountryIds).toEqual(
        sPt.specs.vizinhos.targetCountryIds
      );
      expect(sEn.specs.orientacao.expectedDirection).toBe(
        sPt.specs.orientacao.expectedDirection
      );
      expect(sEn.specs.tamanho.correctIndex).toBe(
        sPt.specs.tamanho.correctIndex
      );
      expect(sEn.specs.vizinhos.promptPt).not.toMatch(ptLeakInSpecs);
      expect(sEn.specs.economia.promptPt).not.toMatch(ptLeakInSpecs);
      expect(sEn.specs.populacao.part1.promptPt).not.toMatch(ptLeakInSpecs);
      expect(sEn.specs.populacao.part2.promptPt).not.toMatch(ptLeakInSpecs);
    }
  });

  it('mantém exatamente o mesmo país sorteado por data entre pt-BR e en e gera compartilhamento em inglês', () => {
    const ptSession = createDailySession('2026-12-23', 'modern', {
      locale: 'pt-BR',
    });
    const enSession = createDailySession('2026-12-23', 'modern', {
      locale: 'en',
    });
    expect(enSession.targetId).toBe(ptSession.targetId);

    const guessRes = submitPrimaryEntityGuess(
      enSession,
      enSession.targetId,
      '2026-12-23T12:00:00Z',
      'en'
    );
    expect(guessRes.accepted).toBe(true);
    const shareEn = formatDailyShareText(guessRes.session, 'en');
    expect(shareEn).toContain('Modern World');
    expect(shareEn).toContain('Territory: 1/6 ⚡');
    expect(shareEn).toContain('Bonus:');
    expect(shareEn).not.toContain('Mundo Atual');
    expect(shareEn).not.toContain('Território:');
    expect(shareEn.endsWith('\nhttps://chronomundi.vercel.app')).toBe(true);
  });
});

describe('Fatia 5A: practiceEngine, knowledgeMapEngine e helpers src/i18n/', () => {
  it('retorna assuntos, pares e fichas localizados em "en" no practiceEngine', () => {
    const subjectsEn = getAvailableSubjectsForMode('modern', 'en');
    expect(subjectsEn.find((s) => s.id === 'name')?.label).toBe('Country name');
    expect(getSubjectLabel('neighborsOrSuccessors', 'historical', 'en')).toBe(
      'Successor countries'
    );

    const pairsEn = createPairsSession(
      {
        mode: 'modern',
        regionOrEra: 'América do Sul',
        difficulty: 'all',
        subject1: 'name',
        subject2: 'capital',
        personalized: false,
      },
      {},
      { batchSize: 4, targetPairs: 4, seed: 42, locale: 'en' }
    );
    expect(pairsEn.batches[0].pairs.length).toBe(4);
    const names = pairsEn.batches[0].pairs.map((p) => p.left.display.text);
    expect(names.some((n) => n === 'Brasil')).toBe(false);

    const flashcardsEn = createFlashcardSession(
      {
        mode: 'historical',
        regionOrEra: 'Antiguidade',
        difficulty: 'all',
      },
      {},
      { limit: 3, seed: 42, locale: 'en' }
    );
    expect(flashcardsEn.cards).toHaveLength(3);
    expect(flashcardsEn.cards[0].entity.namePt).not.toMatch(/Império|Reino/);
  });

  it('retorna rótulos, agregações, busca e inspeção localizados em "en" no knowledgeMapEngine', () => {
    expect(getDimensionLabelPt('neighborsOrSuccessors', 'modern', 'en')).toBe(
      'Neighbors'
    );
    expect(
      getDimensionLabelPt('neighborsOrSuccessors', 'historical', 'en')
    ).toBe('Successor Countries');
    expect(getMasteryLevelMeta('dominado', 'en').labelPt).toBe('Mastered');

    const continents = computeContinentSummaries({}, 'en');
    expect(continents.find((c) => c.groupKey === 'Europa')?.groupDisplayLabel).toBe(
      'Europe'
    );

    const eras = computeHistoricalEraSummaries({}, 'en');
    expect(eras.find((e) => e.groupKey === 'Antiguidade')?.groupDisplayLabel).toBe(
      'Antiquity'
    );

    const searchRes = getFilteredKnowledgeEntities(
      { mode: 'modern', searchQuery: 'Germany' },
      {},
      'en'
    );
    expect(searchRes.some((e) => e.id === 'DEU' && e.namePt === 'Germany')).toBe(
      true
    );

    const inspection = buildEntityInspectionData(
      'imperio-romano',
      'historical',
      {},
      'en'
    );
    expect(inspection?.namePt).toBe('Roman Empire');
    expect(inspection?.subtitlePt).toContain('Antiquity');
    expect(inspection?.subtitlePt).toContain('BC');
  });

  it('formata mensagens, datas e períodos históricos corretamente em ambos os idiomas', () => {
    expect(t('pt-BR', 'mode.modern')).toBe('Mundo Atual');
    expect(t('en', 'mode.modern')).toBe('Modern World');
    expect(formatHistoricalPeriod(-27, 476, 'en')).toBe('27 BC – 476 AD');
    expect(formatHistoricalPeriod(-27, 476, 'pt-BR')).toBe('27 a.C. – 476 d.C.');
    expect(formatDateLabel('2026-12-23', 'en')).toContain('2026');
  });
});

describe('Fatia 5A: persistência de locale e retrocompatibilidade na useGameStore', () => {
  it('inicia em "pt-BR", persiste setLocale("en") e mantém títulos de nível em "en"', () => {
    expect(getStoreLocale()).toBe('pt-BR');
    setLocale('en');
    expect(getStoreLocale()).toBe('en');
    expect(getGameStoreState().locale).toBe('en');
    expect(calculatePlayerLevel(0, 'en').titlePt).toBe('Novice Explorer');
  });

  it('importa backups legados (schemaVersion: 1) sem campo locale caindo em "pt-BR" e rejeita locale inválido', () => {
    const legacyBackup: ChronoMundiBackup = {
      app: 'ChronoMundi',
      schemaVersion: 1,
      exportedAt: '2026-12-23T00:00:00.000Z',
      data: createInitialGameStoreState(),
    };
    setLocale('en');
    const res = importBackupJson(JSON.stringify(legacyBackup));
    expect(res).toEqual({ success: true });
    expect(getStoreLocale()).toBe('pt-BR');

    const invalidBackup = {
      ...legacyBackup,
      data: {
        ...legacyBackup.data,
        locale: 'fr-FR',
      },
    };
    const badRes = importBackupJson(JSON.stringify(invalidBackup));
    expect(badRes.success).toBe(false);
  });
});
