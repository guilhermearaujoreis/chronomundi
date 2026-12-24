import { describe, expect, it } from 'vitest';
import { HISTORICAL_TERRITORIES } from '../data';
import type { EntityKnowledge } from '../types/game';
import {
  buildEntityInspectionData,
  buildPracticeDeepLink,
  classifyEntityMastery,
  computeContinentSummaries,
  computeHistoricalEraSummaries,
  computeModeOverallSummary,
  getFilteredKnowledgeEntities,
  getKnowledgeScaleColor,
  KNOWLEDGE_SCALE_HEX,
} from '../utils/knowledgeMapEngine';

function makeKnowledge(
  overrides: Partial<EntityKnowledge> = {}
): EntityKnowledge {
  return {
    silhouette: 0,
    flag: 0,
    emblem: 0,
    capital: 0,
    neighborsOrSuccessors: 0,
    facts: 0,
    needsReview: false,
    updatedAt: '2026-12-20T12:00:00.000Z',
    ...overrides,
  };
}

describe('knowledgeMapEngine — Classificação de Domínio e Escala', () => {
  it('classifica entidade ausente ou zerada sem revisão como nao_explorado', () => {
    const empty = classifyEntityMastery(undefined);
    expect(empty.masteryPercent).toBe(0);
    expect(empty.level).toBe('nao_explorado');

    const zeroed = classifyEntityMastery(makeKnowledge());
    expect(zeroed.masteryPercent).toBe(0);
    expect(zeroed.level).toBe('nao_explorado');
  });

  it('classifica entidade entre 1% e 74% sem needsReview como em_progresso', () => {
    const partial = classifyEntityMastery(
      makeKnowledge({
        silhouette: 80,
        flag: 60,
        emblem: 40,
        capital: 50,
        neighborsOrSuccessors: 30,
        facts: 40,
      })
    );
    expect(partial.masteryPercent).toBe(50);
    expect(partial.level).toBe('em_progresso');
    expect(partial.levelMeta.fillHex).toBe('#2563eb');
  });

  it('prioriza revisao_necessaria sempre que needsReview for true', () => {
    const failedZero = classifyEntityMastery(
      makeKnowledge({ needsReview: true })
    );
    expect(failedZero.masteryPercent).toBe(0);
    expect(failedZero.level).toBe('revisao_necessaria');

    const highWithReview = classifyEntityMastery(
      makeKnowledge({
        silhouette: 90,
        flag: 80,
        emblem: 85,
        capital: 80,
        neighborsOrSuccessors: 75,
        facts: 70,
        needsReview: true,
      })
    );
    expect(highWithReview.masteryPercent).toBe(80);
    expect(highWithReview.level).toBe('revisao_necessaria');
    expect(highWithReview.levelMeta.fillHex).toBe('#f59e0b');
  });

  it('classifica entidade com >= 75% e needsReview false como dominado', () => {
    const mastered = classifyEntityMastery(
      makeKnowledge({
        silhouette: 90,
        flag: 80,
        emblem: 70,
        capital: 75,
        neighborsOrSuccessors: 75,
        facts: 60,
        needsReview: false,
      })
    );
    expect(mastered.masteryPercent).toBe(75);
    expect(mastered.level).toBe('dominado');
    expect(mastered.levelMeta.fillHex).toBe('#22c55e');
  });

  it('retorna cores da escala de heatmap corretamente de 0% a 100%', () => {
    expect(getKnowledgeScaleColor(0)).toBe(KNOWLEDGE_SCALE_HEX[0]);
    expect(getKnowledgeScaleColor(-10)).toBe(KNOWLEDGE_SCALE_HEX[0]);
    expect(getKnowledgeScaleColor(100)).toBe(
      KNOWLEDGE_SCALE_HEX[KNOWLEDGE_SCALE_HEX.length - 1]
    );
    expect(getKnowledgeScaleColor(50)).toBe(KNOWLEDGE_SCALE_HEX[4]);
  });
});

describe('knowledgeMapEngine — Agregações por Continente (197) e Era (75)', () => {
  it('agrega todos os 197 países nos 6 continentes com contagens consistentes', () => {
    const knowledgeById: Record<string, EntityKnowledge> = {
      BRA: makeKnowledge({
        silhouette: 100,
        flag: 100,
        emblem: 80,
        capital: 90,
        neighborsOrSuccessors: 80,
        facts: 90,
      }), // América do Sul — 90% (dominado)
      ARG: makeKnowledge({
        silhouette: 60,
        flag: 60,
        emblem: 0,
        capital: 60,
        neighborsOrSuccessors: 0,
        facts: 0,
      }), // América do Sul — 30% (em_progresso)
      PRT: makeKnowledge({
        silhouette: 50,
        flag: 50,
        emblem: 50,
        capital: 50,
        neighborsOrSuccessors: 50,
        facts: 50,
        needsReview: true,
      }), // Europa — 50% (revisao_necessaria)
    };

    const continents = computeContinentSummaries(knowledgeById);
    expect(continents).toHaveLength(6);

    const totalCountries = continents.reduce((acc, c) => acc + c.totalCount, 0);
    expect(totalCountries).toBe(197);

    const southAmerica = continents.find(
      (c) => c.groupKey === 'América do Sul'
    );
    expect(southAmerica).toBeDefined();
    expect(southAmerica?.totalCount).toBe(12);
    expect(southAmerica?.masteredCount).toBe(1);
    expect(southAmerica?.inProgressCount).toBe(1);
    expect(southAmerica?.needsReviewCount).toBe(0);
    expect(southAmerica?.unexploredCount).toBe(10);
    expect(southAmerica?.exploredCount).toBe(2);
    // (90 + 30) / 12 = 10
    expect(southAmerica?.avgMasteryPercent).toBe(10);
    expect(southAmerica?.practiceUrl).toContain('mode=modern');
    expect(southAmerica?.practiceUrl).toContain('region=Am%C3%A9rica+do+Sul');
    expect(southAmerica?.reviewPracticeUrl).toContain('personalized=1');

    const europe = continents.find((c) => c.groupKey === 'Europa');
    expect(europe?.totalCount).toBe(46);
    expect(europe?.needsReviewCount).toBe(1);

    const overall = computeModeOverallSummary('modern', knowledgeById);
    expect(overall.totalCount).toBe(197);
    expect(overall.masteredCount).toBe(1);
    expect(overall.inProgressCount).toBe(1);
    expect(overall.needsReviewCount).toBe(1);
    expect(overall.unexploredCount).toBe(194);
    expect(overall.exploredCount).toBe(3);
  });

  it('agrega todas as 100 entidades históricas nas 5 eras com contagens consistentes', () => {
    const knowledgeById: Record<string, EntityKnowledge> = {
      'imperio-romano': makeKnowledge({
        silhouette: 90,
        flag: 80,
        emblem: 80,
        capital: 90,
        neighborsOrSuccessors: 80,
        facts: 80,
      }), // Antiguidade — 83% (dominado)
      'imperio-mongol': makeKnowledge({
        silhouette: 40,
        flag: 40,
        emblem: 40,
        capital: 40,
        neighborsOrSuccessors: 40,
        facts: 40,
        needsReview: true,
      }), // Idade Média — 40% (revisao_necessaria)
    };

    const eras = computeHistoricalEraSummaries(knowledgeById);
    expect(eras).toHaveLength(5);

    const totalHistorical = eras.reduce((acc, e) => acc + e.totalCount, 0);
    expect(totalHistorical).toBe(HISTORICAL_TERRITORIES.length);

    const antiquityExpected = HISTORICAL_TERRITORIES.filter((h) => h.era === 'Antiguidade').length;
    const middleAgesExpected = HISTORICAL_TERRITORIES.filter((h) => h.era === 'Idade Média').length;

    const antiquity = eras.find((e) => e.groupKey === 'Antiguidade');
    expect(antiquity?.totalCount).toBe(antiquityExpected);
    expect(antiquity?.masteredCount).toBe(1);
    expect(antiquity?.unexploredCount).toBe(antiquityExpected - 1);
    expect(antiquity?.practiceUrl).toContain('mode=historical');
    expect(antiquity?.practiceUrl).toContain('region=Antiguidade');

    const middleAges = eras.find((e) => e.groupKey === 'Idade Média');
    expect(middleAges?.totalCount).toBe(middleAgesExpected);
    expect(middleAges?.needsReviewCount).toBe(1);

    const overall = computeModeOverallSummary('historical', knowledgeById);
    expect(overall.totalCount).toBe(HISTORICAL_TERRITORIES.length);
    expect(overall.exploredCount).toBe(2);
    expect(overall.masteredCount).toBe(1);
    expect(overall.needsReviewCount).toBe(1);
    expect(overall.unexploredCount).toBe(HISTORICAL_TERRITORIES.length - 2);
  });
});

describe('knowledgeMapEngine — Filtros e Ordenação', () => {
  const knowledgeById: Record<string, EntityKnowledge> = {
    BRA: makeKnowledge({
      silhouette: 90,
      flag: 90,
      emblem: 90,
      capital: 90,
      neighborsOrSuccessors: 90,
      facts: 90,
    }),
    COL: makeKnowledge({
      silhouette: 20,
      flag: 80,
      emblem: 40,
      capital: 60,
      neighborsOrSuccessors: 20,
      facts: 20,
      needsReview: true,
    }),
    JPN: makeKnowledge({
      silhouette: 50,
      flag: 50,
      emblem: 50,
      capital: 50,
      neighborsOrSuccessors: 50,
      facts: 50,
    }),
  };

  it('filtra por continente, nível e busca normalizada sem acentos', () => {
    const southAmericaReview = getFilteredKnowledgeEntities(
      {
        mode: 'modern',
        regionOrEra: 'América do Sul',
        level: 'revisao_necessaria',
      },
      knowledgeById
    );
    expect(southAmericaReview).toHaveLength(1);
    expect(southAmericaReview[0].id).toBe('COL');

    const searchColombia = getFilteredKnowledgeEntities(
      {
        mode: 'modern',
        searchQuery: 'colombia',
      },
      knowledgeById
    );
    expect(searchColombia.some((e) => e.id === 'COL')).toBe(true);
  });

  it('expõe dimensionPercent da dimensão selecionada e ordena corretamente', () => {
    const byFlagDesc = getFilteredKnowledgeEntities(
      {
        mode: 'modern',
        regionOrEra: 'América do Sul',
        dimension: 'flag',
        sortBy: 'mastery_desc',
      },
      knowledgeById
    );
    expect(byFlagDesc[0].id).toBe('BRA');
    expect(byFlagDesc[0].dimensionPercent).toBe(90);
    expect(byFlagDesc[1].id).toBe('COL');
    expect(byFlagDesc[1].dimensionPercent).toBe(80);

    const reviewFirst = getFilteredKnowledgeEntities(
      {
        mode: 'modern',
        sortBy: 'review_first',
      },
      knowledgeById
    );
    expect(reviewFirst[0].id).toBe('COL');
  });

  it('filtra entidades históricas por era ou todas as eras', () => {
    const allHist = getFilteredKnowledgeEntities(
      { mode: 'historical', regionOrEra: 'all' },
      {}
    );
    expect(allHist).toHaveLength(HISTORICAL_TERRITORIES.length);

    const sec20Expected = HISTORICAL_TERRITORIES.filter((h) => h.era === 'Século XX').length;
    const sec20 = getFilteredKnowledgeEntities(
      { mode: 'historical', regionOrEra: 'Século XX' },
      {}
    );
    expect(sec20).toHaveLength(sec20Expected);
  });
});

describe('knowledgeMapEngine — Deep-Links para /treino e Painel de Inspeção', () => {
  it('gera URL válida compatível com PracticePage para região e dimensão focada', () => {
    const url = buildPracticeDeepLink({
      mode: 'modern',
      region: 'Europa',
      personalized: true,
      tab: 'flashcards',
      focusDimension: 'capital',
    });

    const parsed = new URL(url, 'https://chronomundi.local');
    expect(parsed.pathname).toBe('/treino');
    expect(parsed.searchParams.get('mode')).toBe('modern');
    expect(parsed.searchParams.get('region')).toBe('Europa');
    expect(parsed.searchParams.get('personalized')).toBe('1');
    expect(parsed.searchParams.get('tab')).toBe('flashcards');
    expect(parsed.searchParams.get('subject1')).toBe('name');
    expect(parsed.searchParams.get('subject2')).toBe('capital');
  });

  it('sanitiza região incompatível com o modo e evita subject1 === subject2', () => {
    const url = buildPracticeDeepLink({
      mode: 'historical',
      region: 'Europa', // continente inválido no modo histórico
      subject1: 'silhouette',
      subject2: 'silhouette',
    });

    const parsed = new URL(url, 'https://chronomundi.local');
    expect(parsed.searchParams.get('mode')).toBe('historical');
    expect(parsed.searchParams.get('region')).toBeNull();
    expect(parsed.searchParams.get('subject1')).toBe('silhouette');
    expect(parsed.searchParams.get('subject2')).toBe('capital');
  });

  it('constrói dados completos de inspeção para país moderno e território histórico', () => {
    const knowledgeById: Record<string, EntityKnowledge> = {
      BRA: makeKnowledge({
        silhouette: 95,
        flag: 90,
        emblem: 40,
        capital: 85,
        neighborsOrSuccessors: 70,
        facts: 80,
      }),
      'imperio-romano': makeKnowledge({
        silhouette: 60,
        flag: 40,
        emblem: 20,
        capital: 75,
        neighborsOrSuccessors: 50,
        facts: 55,
        needsReview: true,
      }),
    };

    const braInspection = buildEntityInspectionData('BRA', 'modern', knowledgeById);
    expect(braInspection).not.toBeNull();
    expect(braInspection?.namePt).toBe('Brasil');
    expect(braInspection?.subtitlePt).toContain('América do Sul');
    expect(braInspection?.subtitlePt).toContain('Brasília');
    expect(braInspection?.dimensions).toHaveLength(6);
    expect(braInspection?.weakestDimension).toBe('emblem');
    expect(braInspection?.strongestDimension).toBe('silhouette');
    expect(braInspection?.practiceWeakestUrl).toContain('subject2=emblem');
    expect(braInspection?.practiceWeakestUrl).toContain('personalized=1');

    const romeInspection = buildEntityInspectionData(
      'imperio-romano',
      'historical',
      knowledgeById
    );
    expect(romeInspection).not.toBeNull();
    expect(romeInspection?.subtitlePt).toContain('Antiguidade');
    expect(romeInspection?.subtitlePt).toContain('a.C.');
    expect(romeInspection?.needsReview).toBe(true);
    expect(romeInspection?.weakestDimension).toBe('emblem');

    expect(buildEntityInspectionData('INEXISTENTE', 'modern', knowledgeById)).toBeNull();
  });
});
