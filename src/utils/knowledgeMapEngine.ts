import {
  COUNTRIES,
  COUNTRY_BY_ID,
  HISTORICAL_BY_ID,
  HISTORICAL_TERRITORIES,
} from '../data';
import { calculateEntityMasteryPercent } from '../store/useGameStore';
import type {
  Continent,
  Country,
  EntityKnowledge,
  GameMode,
  HistoricalEra,
  HistoricalTerritory,
  KnowledgeDimension,
  LatLngTuple,
  Locale,
  PracticeRegionFilter,
  PracticeSubjectId,
} from '../types/game';
import {
  getEntitySearchTerms,
  getLocalizedEntity,
} from '../i18n/localizeEntity';
import {
  formatHistoricalPeriod,
  getKnowledgeDimensionLabel,
  getRegionOrEraLabel,
} from '../i18n/messages';
import { scoreSearchMatch } from './geo';
import { isSubjectSupportedInMode } from './practiceEngine';

export const CONTINENTS_ORDER: readonly Continent[] = [
  'América do Norte',
  'América do Sul',
  'Europa',
  'África',
  'Ásia',
  'Oceania',
] as const;

export const HISTORICAL_ERAS_ORDER: readonly HistoricalEra[] = [
  'Antiguidade',
  'Idade Média',
  'Era Moderna',
  'Século XIX',
  'Século XX',
] as const;

export const KNOWLEDGE_DIMENSIONS_ORDER: readonly KnowledgeDimension[] = [
  'silhouette',
  'flag',
  'emblem',
  'capital',
  'neighborsOrSuccessors',
  'facts',
] as const;

export type KnowledgeMasteryLevel =
  | 'nao_explorado'
  | 'em_progresso'
  | 'revisao_necessaria'
  | 'dominado';

export interface MasteryLevelMeta {
  level: KnowledgeMasteryLevel;
  labelPt: string;
  shortLabelPt: string;
  fillHex: string;
  strokeHex: string;
  badgeBgClass: string;
  textClass: string;
}

export const MASTERY_LEVEL_META: Record<KnowledgeMasteryLevel, MasteryLevelMeta> = {
  nao_explorado: {
    level: 'nao_explorado',
    labelPt: 'Não explorado',
    shortLabelPt: 'Novo',
    fillHex: '#1e293b',
    strokeHex: '#334155',
    badgeBgClass: 'bg-slate-800/80 border-slate-600/60',
    textClass: 'text-slate-300',
  },
  em_progresso: {
    level: 'em_progresso',
    labelPt: 'Em progresso',
    shortLabelPt: 'Em progresso',
    fillHex: '#2563eb',
    strokeHex: '#60a5fa',
    badgeBgClass: 'bg-blue-950/80 border-blue-500/50',
    textClass: 'text-blue-200',
  },
  revisao_necessaria: {
    level: 'revisao_necessaria',
    labelPt: 'Revisão necessária',
    shortLabelPt: 'Revisar',
    fillHex: '#f59e0b',
    strokeHex: '#fbbf24',
    badgeBgClass: 'bg-amber-950/80 border-amber-500/50',
    textClass: 'text-amber-200',
  },
  dominado: {
    level: 'dominado',
    labelPt: 'Dominado',
    shortLabelPt: 'Dominado',
    fillHex: '#22c55e',
    strokeHex: '#84cc16',
    badgeBgClass: 'bg-emerald-950/80 border-emerald-500/50',
    textClass: 'text-emerald-200',
  },
};

export const MASTERY_LEVEL_META_EN: Record<KnowledgeMasteryLevel, MasteryLevelMeta> = {
  nao_explorado: {
    ...MASTERY_LEVEL_META.nao_explorado,
    labelPt: 'Unexplored',
    shortLabelPt: 'New',
  },
  em_progresso: {
    ...MASTERY_LEVEL_META.em_progresso,
    labelPt: 'In progress',
    shortLabelPt: 'In progress',
  },
  revisao_necessaria: {
    ...MASTERY_LEVEL_META.revisao_necessaria,
    labelPt: 'Needs review',
    shortLabelPt: 'Review',
  },
  dominado: {
    ...MASTERY_LEVEL_META.dominado,
    labelPt: 'Mastered',
    shortLabelPt: 'Mastered',
  },
};

export function getMasteryLevelMeta(
  level: KnowledgeMasteryLevel,
  locale: Locale = 'pt-BR'
): MasteryLevelMeta {
  return locale === 'en' ? MASTERY_LEVEL_META_EN[level] : MASTERY_LEVEL_META[level];
}
export const KNOWLEDGE_SCALE_HEX: readonly string[] = [
  '#1e293b',
  '#243b35',
  '#2d5238',
  '#386b38',
  '#488535',
  '#5da02e',
  '#70b822',
  '#84cc16',
] as const;

export interface DimensionMasteryDetail {
  dimension: KnowledgeDimension;
  labelPt: string;
  score: number;
  level: KnowledgeMasteryLevel;
}

export interface EntityMasterySummary {
  id: string;
  mode: GameMode;
  namePt: string;
  groupLabel: Continent | HistoricalEra;
  groupDisplayLabel?: string;
  centroid: LatLngTuple;
  masteryPercent: number;
  dimensionPercent: number;
  level: KnowledgeMasteryLevel;
  levelMeta: MasteryLevelMeta;
  needsReview: boolean;
  hasRecord: boolean;
  updatedAt: string | null;
  dimensions: DimensionMasteryDetail[];
}

export type KnowledgeMapSortBy =
  | 'name'
  | 'mastery_asc'
  | 'mastery_desc'
  | 'review_first';

export interface KnowledgeMapFilter {
  mode: GameMode;
  regionOrEra?: PracticeRegionFilter;
  level?: 'all' | KnowledgeMasteryLevel;
  dimension?: 'all' | KnowledgeDimension;
  searchQuery?: string;
  sortBy?: KnowledgeMapSortBy;
}

export interface KnowledgeGroupSummary {
  groupKey: Continent | HistoricalEra;
  groupDisplayLabel?: string;
  mode: GameMode;
  totalCount: number;
  exploredCount: number;
  masteredCount: number;
  inProgressCount: number;
  needsReviewCount: number;
  unexploredCount: number;
  avgMasteryPercent: number;
  practiceUrl: string;
  reviewPracticeUrl: string;
}

export interface ModeOverallKnowledgeSummary {
  mode: GameMode;
  totalCount: number;
  exploredCount: number;
  masteredCount: number;
  inProgressCount: number;
  needsReviewCount: number;
  unexploredCount: number;
  avgMasteryPercent: number;
  practiceAllUrl: string;
  reviewAllUrl: string;
}

export interface PracticeDeepLinkOptions {
  mode: GameMode;
  region?: PracticeRegionFilter;
  personalized?: boolean;
  tab?: 'pairs' | 'flashcards';
  subject1?: PracticeSubjectId;
  subject2?: PracticeSubjectId;
  focusDimension?: KnowledgeDimension;
}

export interface EntityInspectionData {
  id: string;
  mode: GameMode;
  namePt: string;
  subtitlePt: string;
  regionOrEra: Continent | HistoricalEra;
  capital: string;
  centroid: LatLngTuple;
  masteryPercent: number;
  level: KnowledgeMasteryLevel;
  levelMeta: MasteryLevelMeta;
  needsReview: boolean;
  hasRecord: boolean;
  updatedAt: string | null;
  dimensions: DimensionMasteryDetail[];
  weakestDimension: KnowledgeDimension;
  strongestDimension: KnowledgeDimension | null;
  practiceRegionUrl: string;
  practiceWeakestUrl: string;
}

const VALID_CONTINENTS_SET: ReadonlySet<string> = new Set(CONTINENTS_ORDER);
const VALID_ERAS_SET: ReadonlySet<string> = new Set(HISTORICAL_ERAS_ORDER);

export function getDimensionLabelPt(
  dimension: KnowledgeDimension,
  mode: GameMode = 'modern',
  locale: Locale = 'pt-BR'
): string {
  return getKnowledgeDimensionLabel(dimension, mode, locale);
}

export function classifyScoreLevel(
  score: number,
  needsReview: boolean = false,
  hasRecord: boolean = true
): KnowledgeMasteryLevel {
  if (!hasRecord) return 'nao_explorado';
  if (needsReview) return 'revisao_necessaria';
  if (score <= 0) return 'nao_explorado';
  if (score >= 75) return 'dominado';
  return 'em_progresso';
}

export function classifyEntityMastery(
  entry?: EntityKnowledge,
  locale: Locale = 'pt-BR'
): {
  masteryPercent: number;
  level: KnowledgeMasteryLevel;
  levelMeta: MasteryLevelMeta;
} {
  const masteryPercent = calculateEntityMasteryPercent(entry);
  const level = classifyScoreLevel(
    masteryPercent,
    entry?.needsReview ?? false,
    Boolean(entry)
  );
  return {
    masteryPercent,
    level,
    levelMeta: getMasteryLevelMeta(level, locale),
  };
}

export function getKnowledgeScaleColor(percent: number): string {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(percent) ? percent : 0));
  if (clamped <= 0) return KNOWLEDGE_SCALE_HEX[0];
  const index = Math.min(
    KNOWLEDGE_SCALE_HEX.length - 1,
    Math.ceil((clamped / 100) * (KNOWLEDGE_SCALE_HEX.length - 1))
  );
  return KNOWLEDGE_SCALE_HEX[index];
}

function getEntityGroupLabel(
  entity: Country | HistoricalTerritory,
  mode: GameMode
): Continent | HistoricalEra {
  return mode === 'historical'
    ? (entity as HistoricalTerritory).era
    : (entity as Country).continent;
}

export function buildEntityMasterySummary(
  rawEntity: Country | HistoricalTerritory,
  mode: GameMode,
  knowledgeById: Record<string, EntityKnowledge>,
  activeDimension: 'all' | KnowledgeDimension = 'all',
  locale: Locale = 'pt-BR'
): EntityMasterySummary {
  const entity = getLocalizedEntity(rawEntity, mode, locale);
  const entry = knowledgeById[entity.id];
  const hasRecord = Boolean(entry);
  const { masteryPercent, level, levelMeta } = classifyEntityMastery(entry, locale);

  const dimensions: DimensionMasteryDetail[] = KNOWLEDGE_DIMENSIONS_ORDER.map((dim) => {
    const score = entry ? Math.max(0, Math.min(100, Math.round(entry[dim]))) : 0;
    return {
      dimension: dim,
      labelPt: getDimensionLabelPt(dim, mode, locale),
      score,
      level: classifyScoreLevel(score, false, hasRecord),
    };
  });

  const dimensionPercent =
    activeDimension === 'all'
      ? masteryPercent
      : dimensions.find((d) => d.dimension === activeDimension)?.score ?? 0;

  const groupLabel = getEntityGroupLabel(rawEntity, mode);

  return {
    id: entity.id,
    mode,
    namePt: entity.namePt,
    groupLabel,
    groupDisplayLabel: getRegionOrEraLabel(groupLabel, mode, locale),
    centroid: entity.centroid,
    masteryPercent,
    dimensionPercent,
    level,
    levelMeta,
    needsReview: entry?.needsReview ?? false,
    hasRecord,
    updatedAt: entry?.updatedAt ?? null,
    dimensions,
  };
}

export function getFilteredKnowledgeEntities(
  filter: KnowledgeMapFilter,
  knowledgeById: Record<string, EntityKnowledge>,
  locale: Locale = 'pt-BR'
): EntityMasterySummary[] {
  const {
    mode,
    regionOrEra = 'all',
    level = 'all',
    dimension = 'all',
    searchQuery = '',
    sortBy = 'name',
  } = filter;

  const pool: Array<Country | HistoricalTerritory> =
    mode === 'historical' ? HISTORICAL_TERRITORIES : COUNTRIES;

  const trimmedQuery = searchQuery.trim();

  const filteredByRegionAndSearch = pool.filter((entity) => {
    if (regionOrEra !== 'all') {
      const group = getEntityGroupLabel(entity, mode);
      if (group !== regionOrEra) return false;
    }
    if (trimmedQuery.length > 0) {
      const terms = getEntitySearchTerms(entity, locale);
      return scoreSearchMatch(trimmedQuery, terms.name, terms.aliases) > 0;
    }
    return true;
  });

  let summaries = filteredByRegionAndSearch.map((entity) =>
    buildEntityMasterySummary(entity, mode, knowledgeById, dimension, locale)
  );

  if (level !== 'all') {
    summaries = summaries.filter((item) => item.level === level);
  }

  const compareLocale = locale === 'en' ? 'en-US' : 'pt-BR';
  const compareByName = (a: EntityMasterySummary, b: EntityMasterySummary) =>
    a.namePt.localeCompare(b.namePt, compareLocale);

  summaries.sort((a, b) => {
    if (sortBy === 'mastery_asc') {
      return a.dimensionPercent - b.dimensionPercent || compareByName(a, b);
    }
    if (sortBy === 'mastery_desc') {
      return b.dimensionPercent - a.dimensionPercent || compareByName(a, b);
    }
    if (sortBy === 'review_first') {
      const reviewDiff = Number(b.needsReview) - Number(a.needsReview);
      if (reviewDiff !== 0) return reviewDiff;
      return a.dimensionPercent - b.dimensionPercent || compareByName(a, b);
    }
    return compareByName(a, b);
  });

  return summaries;
}

function getDefaultSubjectsForDimension(
  dimension: KnowledgeDimension | undefined,
  mode: GameMode
): [PracticeSubjectId, PracticeSubjectId] {
  const s1: PracticeSubjectId = 'name';
  let s2: PracticeSubjectId = 'silhouette';

  switch (dimension) {
    case 'silhouette':
      s2 = 'silhouette';
      break;
    case 'flag':
      s2 = 'flag';
      break;
    case 'emblem':
      s2 = 'emblem';
      break;
    case 'capital':
      s2 = 'capital';
      break;
    case 'neighborsOrSuccessors':
      s2 = 'neighborsOrSuccessors';
      break;
    case 'facts':
      s2 = 'currency';
      break;
    default:
      s2 = 'silhouette';
      break;
  }

  if (!isSubjectSupportedInMode(s2, mode)) {
    s2 = 'silhouette';
  }
  return [s1, s2];
}

export function buildPracticeDeepLink(options: PracticeDeepLinkOptions): string {
  const {
    mode,
    region = 'all',
    personalized = false,
    tab = 'pairs',
    focusDimension,
  } = options;

  const params = new URLSearchParams();
  params.set('mode', mode);

  if (region !== 'all') {
    const isValidRegion =
      (mode === 'modern' && VALID_CONTINENTS_SET.has(region)) ||
      (mode === 'historical' && VALID_ERAS_SET.has(region));
    if (isValidRegion) {
      params.set('region', region);
    }
  }

  if (personalized) {
    params.set('personalized', '1');
  }

  params.set('tab', tab === 'flashcards' ? 'flashcards' : 'pairs');

  const [defaultS1, defaultS2] = getDefaultSubjectsForDimension(focusDimension, mode);
  const subject1 =
    options.subject1 && isSubjectSupportedInMode(options.subject1, mode)
      ? options.subject1
      : defaultS1;

  let subject2 =
    options.subject2 && isSubjectSupportedInMode(options.subject2, mode)
      ? options.subject2
      : defaultS2;

  if (subject1 === subject2) {
    subject2 = subject1 === 'silhouette' ? 'capital' : 'silhouette';
  }

  params.set('subject1', subject1);
  params.set('subject2', subject2);

  return `/treino?${params.toString()}`;
}

function aggregateGroupSummaries<TGroup extends Continent | HistoricalEra>(
  groups: readonly TGroup[],
  entities: Array<Country | HistoricalTerritory>,
  mode: GameMode,
  knowledgeById: Record<string, EntityKnowledge>,
  locale: Locale = 'pt-BR'
): KnowledgeGroupSummary[] {
  return groups.map((groupKey) => {
    const list = entities.filter(
      (entity) => getEntityGroupLabel(entity, mode) === groupKey
    );

    let exploredCount = 0;
    let masteredCount = 0;
    let inProgressCount = 0;
    let needsReviewCount = 0;
    let unexploredCount = 0;
    let totalScore = 0;

    for (const entity of list) {
      const { masteryPercent, level } = classifyEntityMastery(
        knowledgeById[entity.id],
        locale
      );
      totalScore += masteryPercent;
      if (level !== 'nao_explorado') exploredCount += 1;
      if (level === 'dominado') masteredCount += 1;
      else if (level === 'em_progresso') inProgressCount += 1;
      else if (level === 'revisao_necessaria') needsReviewCount += 1;
      else unexploredCount += 1;
    }

    const avgMasteryPercent =
      list.length > 0 ? Math.round(totalScore / list.length) : 0;

    return {
      groupKey,
      groupDisplayLabel: getRegionOrEraLabel(groupKey, mode, locale),
      mode,
      totalCount: list.length,
      exploredCount,
      masteredCount,
      inProgressCount,
      needsReviewCount,
      unexploredCount,
      avgMasteryPercent,
      practiceUrl: buildPracticeDeepLink({
        mode,
        region: groupKey,
        personalized: false,
      }),
      reviewPracticeUrl: buildPracticeDeepLink({
        mode,
        region: groupKey,
        personalized: true,
      }),
    };
  });
}

export function computeContinentSummaries(
  knowledgeById: Record<string, EntityKnowledge>,
  locale: Locale = 'pt-BR'
): KnowledgeGroupSummary[] {
  return aggregateGroupSummaries(
    CONTINENTS_ORDER,
    COUNTRIES,
    'modern',
    knowledgeById,
    locale
  );
}

export function computeHistoricalEraSummaries(
  knowledgeById: Record<string, EntityKnowledge>,
  locale: Locale = 'pt-BR'
): KnowledgeGroupSummary[] {
  return aggregateGroupSummaries(
    HISTORICAL_ERAS_ORDER,
    HISTORICAL_TERRITORIES,
    'historical',
    knowledgeById,
    locale
  );
}

export function computeModeOverallSummary(
  mode: GameMode,
  knowledgeById: Record<string, EntityKnowledge>
): ModeOverallKnowledgeSummary {
  const list = mode === 'historical' ? HISTORICAL_TERRITORIES : COUNTRIES;

  let exploredCount = 0;
  let masteredCount = 0;
  let inProgressCount = 0;
  let needsReviewCount = 0;
  let unexploredCount = 0;
  let totalScore = 0;

  for (const entity of list) {
    const { masteryPercent, level } = classifyEntityMastery(
      knowledgeById[entity.id]
    );
    totalScore += masteryPercent;
    if (level !== 'nao_explorado') exploredCount += 1;
    if (level === 'dominado') masteredCount += 1;
    else if (level === 'em_progresso') inProgressCount += 1;
    else if (level === 'revisao_necessaria') needsReviewCount += 1;
    else unexploredCount += 1;
  }

  return {
    mode,
    totalCount: list.length,
    exploredCount,
    masteredCount,
    inProgressCount,
    needsReviewCount,
    unexploredCount,
    avgMasteryPercent: list.length > 0 ? Math.round(totalScore / list.length) : 0,
    practiceAllUrl: buildPracticeDeepLink({ mode, region: 'all', personalized: false }),
    reviewAllUrl: buildPracticeDeepLink({ mode, region: 'all', personalized: true }),
  };
}

export function buildEntityInspectionData(
  entityId: string,
  mode: GameMode,
  knowledgeById: Record<string, EntityKnowledge>,
  locale: Locale = 'pt-BR'
): EntityInspectionData | null {
  const rawEntity =
    mode === 'historical'
      ? HISTORICAL_BY_ID.get(entityId)
      : COUNTRY_BY_ID.get(entityId);

  if (!rawEntity) return null;

  const entity = getLocalizedEntity(rawEntity, mode, locale);
  const summary = buildEntityMasterySummary(
    rawEntity,
    mode,
    knowledgeById,
    'all',
    locale
  );

  const sortedByScoreAsc = [...summary.dimensions].sort(
    (a, b) => a.score - b.score
  );
  const weakestDimension = sortedByScoreAsc[0].dimension;

  const maxScore = Math.max(...summary.dimensions.map((d) => d.score));
  const strongestDimension =
    maxScore > 0
      ? summary.dimensions.find((d) => d.score === maxScore)?.dimension ?? null
      : null;

  const subtitlePt =
    mode === 'historical'
      ? `${getRegionOrEraLabel((rawEntity as HistoricalTerritory).era, 'historical', locale)} • ${formatHistoricalPeriod(
          (rawEntity as HistoricalTerritory).startYear,
          (rawEntity as HistoricalTerritory).endYear,
          locale
        )}`
      : `${getRegionOrEraLabel((rawEntity as Country).continent, 'modern', locale)} • Capital: ${entity.capital}`;

  return {
    id: entity.id,
    mode,
    namePt: entity.namePt,
    subtitlePt,
    regionOrEra: summary.groupLabel,
    capital: entity.capital,
    centroid: entity.centroid,
    masteryPercent: summary.masteryPercent,
    level: summary.level,
    levelMeta: summary.levelMeta,
    needsReview: summary.needsReview,
    hasRecord: summary.hasRecord,
    updatedAt: summary.updatedAt,
    dimensions: summary.dimensions,
    weakestDimension,
    strongestDimension,
    practiceRegionUrl: buildPracticeDeepLink({
      mode,
      region: summary.groupLabel,
      personalized: false,
    }),
    practiceWeakestUrl: buildPracticeDeepLink({
      mode,
      region: summary.groupLabel,
      personalized: true,
      focusDimension: weakestDimension,
    }),
  };
}
