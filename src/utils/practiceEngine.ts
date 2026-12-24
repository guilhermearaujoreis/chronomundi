import { COUNTRIES, COUNTRY_BY_ID, HISTORICAL_TERRITORIES } from '../data';
import {
  calculateEntityMasteryPercent,
  createDefaultEntityKnowledge,
} from '../store/useGameStore';
import type {
  Country,
  Difficulty,
  EntityKnowledge,
  FlashcardRating,
  GameMode,
  HistoricalTerritory,
  KnowledgeDimension,
  Locale,
  PracticeConfig,
  PracticeDifficultyFilter,
  PracticeSubjectId,
} from '../types/game';
import {
  getLocalizedCountry,
  getLocalizedEntity,
} from '../i18n/localizeEntity';
import { formatNumber } from '../i18n/messages';
import { normalizeSearchText } from './geo';

export type PracticeEntity = Country | HistoricalTerritory;

export interface PracticeSubjectMeta {
  id: PracticeSubjectId;
  labelPt: string;
  historicalLabelPt?: string;
  labelEn: string;
  historicalLabelEn?: string;
  supportedModes: readonly GameMode[];
  knowledgeDimension: KnowledgeDimension;
  kind: 'text' | 'silhouette' | 'flag' | 'emblem';
}

export const PRACTICE_SUBJECTS: readonly PracticeSubjectMeta[] = [
  {
    id: 'name',
    labelPt: 'Nome do país',
    historicalLabelPt: 'Nome do território / império',
    labelEn: 'Country name',
    historicalLabelEn: 'Territory / empire name',
    supportedModes: ['modern', 'historical'],
    knowledgeDimension: 'facts',
    kind: 'text',
  },
  {
    id: 'silhouette',
    labelPt: 'Mapa e silhueta',
    labelEn: 'Map & silhouette',
    supportedModes: ['modern', 'historical'],
    knowledgeDimension: 'silhouette',
    kind: 'silhouette',
  },
  {
    id: 'flag',
    labelPt: 'Bandeira',
    labelEn: 'Flag',
    supportedModes: ['modern', 'historical'],
    knowledgeDimension: 'flag',
    kind: 'flag',
  },
  {
    id: 'emblem',
    labelPt: 'Brasão / Emblema',
    labelEn: 'Coat of arms / Emblem',
    supportedModes: ['modern', 'historical'],
    knowledgeDimension: 'emblem',
    kind: 'emblem',
  },
  {
    id: 'capital',
    labelPt: 'Capital',
    labelEn: 'Capital',
    supportedModes: ['modern', 'historical'],
    knowledgeDimension: 'capital',
    kind: 'text',
  },
  {
    id: 'neighborsOrSuccessors',
    labelPt: 'Países vizinhos',
    historicalLabelPt: 'Países sucessores',
    labelEn: 'Neighboring countries',
    historicalLabelEn: 'Successor countries',
    supportedModes: ['modern', 'historical'],
    knowledgeDimension: 'neighborsOrSuccessors',
    kind: 'text',
  },
  {
    id: 'currency',
    labelPt: 'Moeda',
    labelEn: 'Currency',
    supportedModes: ['modern', 'historical'],
    knowledgeDimension: 'facts',
    kind: 'text',
  },
  {
    id: 'language',
    labelPt: 'Língua mais falada',
    labelEn: 'Main language',
    supportedModes: ['modern'],
    knowledgeDimension: 'facts',
    kind: 'text',
  },
  {
    id: 'population',
    labelPt: 'População',
    labelEn: 'Population',
    supportedModes: ['modern'],
    knowledgeDimension: 'facts',
    kind: 'text',
  },
  {
    id: 'topCity',
    labelPt: 'Cidade mais populosa',
    labelEn: 'Most populous city',
    supportedModes: ['modern'],
    knowledgeDimension: 'facts',
    kind: 'text',
  },
  {
    id: 'area',
    labelPt: 'Área territorial',
    labelEn: 'Land area',
    supportedModes: ['modern'],
    knowledgeDimension: 'facts',
    kind: 'text',
  },
] as const;

const SUBJECT_META_MAP: Map<PracticeSubjectId, PracticeSubjectMeta> = new Map(
  PRACTICE_SUBJECTS.map((s) => [s.id, s])
);

export const BASE_PAIR_XP = 10;

export const FLASHCARD_XP: Record<FlashcardRating, number> = {
  errei: 2,
  dificil: 8,
  bom: 15,
};

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle<T>(items: readonly T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function normalizePracticeDifficulty(
  difficulty: PracticeDifficultyFilter
): 'all' | Difficulty {
  if (difficulty === 'media') return 'medio';
  return difficulty;
}

export function getSubjectMeta(subject: PracticeSubjectId): PracticeSubjectMeta {
  const meta = SUBJECT_META_MAP.get(subject);
  if (!meta) {
    throw new Error(`Assunto de treino desconhecido: ${String(subject)}`);
  }
  return meta;
}

export function isSubjectSupportedInMode(
  subject: PracticeSubjectId,
  mode: GameMode
): boolean {
  return getSubjectMeta(subject).supportedModes.includes(mode);
}

export function getSubjectLabel(
  subject: PracticeSubjectId,
  mode: GameMode = 'modern',
  locale: Locale = 'pt-BR'
): string {
  const meta = getSubjectMeta(subject);
  if (locale === 'en') {
    return mode === 'historical' && meta.historicalLabelEn
      ? meta.historicalLabelEn
      : meta.labelEn;
  }
  return mode === 'historical' && meta.historicalLabelPt
    ? meta.historicalLabelPt
    : meta.labelPt;
}

export function getAvailableSubjectsForMode(
  mode: GameMode,
  locale: Locale = 'pt-BR'
): Array<PracticeSubjectMeta & { label: string }> {
  return PRACTICE_SUBJECTS.filter((s) => s.supportedModes.includes(mode)).map(
    (s) => ({
      ...s,
      label: getSubjectLabel(s.id, mode, locale),
    })
  );
}

export function validatePracticeSubjectPair(
  mode: GameMode,
  subject1: PracticeSubjectId,
  subject2: PracticeSubjectId
): { valid: boolean; reasonPt?: string } {
  if (subject1 === subject2) {
    return {
      valid: false,
      reasonPt: 'Escolha dois assuntos diferentes para formar os pares.',
    };
  }
  if (!isSubjectSupportedInMode(subject1, mode)) {
    return {
      valid: false,
      reasonPt: `O assunto "${getSubjectMeta(subject1).labelPt}" não está disponível no modo selecionado.`,
    };
  }
  if (!isSubjectSupportedInMode(subject2, mode)) {
    return {
      valid: false,
      reasonPt: `O assunto "${getSubjectMeta(subject2).labelPt}" não está disponível no modo selecionado.`,
    };
  }
  return { valid: true };
}

export interface SubjectDisplayValue {
  subject: PracticeSubjectId;
  kind: 'text' | 'silhouette' | 'flag' | 'emblem';
  text: string;
  normalizedKey: string;
  assetUrl?: string;
}

function isCountryEntity(
  entity: PracticeEntity,
  mode: GameMode
): entity is Country {
  return mode === 'modern' && 'iso2' in entity;
}

export function getEntitySubjectDisplay(
  rawEntity: PracticeEntity,
  mode: GameMode,
  subject: PracticeSubjectId,
  locale: Locale = 'pt-BR'
): SubjectDisplayValue | null {
  if (!isSubjectSupportedInMode(subject, mode)) {
    return null;
  }

  const entity = getLocalizedEntity(rawEntity, mode, locale);
  const isCountry = isCountryEntity(entity, mode);

  switch (subject) {
    case 'name': {
      const text = entity.namePt.trim();
      if (!text) return null;
      return {
        subject,
        kind: 'text',
        text,
        normalizedKey: `name:${normalizeSearchText(text)}`,
      };
    }
    case 'silhouette': {
      return {
        subject,
        kind: 'silhouette',
        text: entity.namePt,
        normalizedKey: `silhouette:${entity.id}`,
      };
    }
    case 'flag': {
      const assetUrl = isCountry
        ? entity.flagUrl
        : (entity as HistoricalTerritory).flagPath;
      if (!assetUrl || !assetUrl.trim()) return null;
      return {
        subject,
        kind: 'flag',
        text: entity.namePt,
        normalizedKey: `flag:${entity.id}`,
        assetUrl,
      };
    }
    case 'emblem': {
      const assetUrl = isCountry
        ? entity.emblemUrl
        : (entity as HistoricalTerritory).emblemPath;
      if (!assetUrl || !assetUrl.trim()) return null;
      return {
        subject,
        kind: 'emblem',
        text: entity.namePt,
        normalizedKey: `emblem:${entity.id}`,
        assetUrl,
      };
    }
    case 'capital': {
      const text = entity.capital.trim();
      if (!text) return null;
      return {
        subject,
        kind: 'text',
        text,
        normalizedKey: `capital:${normalizeSearchText(text)}`,
      };
    }
    case 'currency': {
      const text = isCountry
        ? entity.currency.namePt.trim()
        : (entity as HistoricalTerritory).governmentAndCurrency.currencyPt.trim();
      if (!text) return null;
      return {
        subject,
        kind: 'text',
        text,
        normalizedKey: `currency:${normalizeSearchText(text)}`,
      };
    }
    case 'neighborsOrSuccessors': {
      const ids = isCountry
        ? entity.neighbors
        : (entity as HistoricalTerritory).successorCountryIds;
      const names = ids
        .map((id) => {
          const c = COUNTRY_BY_ID.get(id);
          return c ? getLocalizedCountry(c, locale).namePt : undefined;
        })
        .filter((n): n is string => Boolean(n && n.trim()));
      if (names.length === 0) return null;
      const preview =
        names.length <= 2
          ? names.join(', ')
          : `${names.slice(0, 2).join(', ')} (+${names.length - 2})`;
      return {
        subject,
        kind: 'text',
        text: preview,
        normalizedKey: `rel:${names.map(normalizeSearchText).sort().join('|')}`,
      };
    }
    case 'language': {
      if (!isCountry) return null;
      const lang = entity.topLanguages[0]?.trim();
      if (!lang) return null;
      return {
        subject,
        kind: 'text',
        text: lang,
        normalizedKey: `lang:${normalizeSearchText(lang)}`,
      };
    }
    case 'population': {
      if (!isCountry || !Number.isFinite(entity.population) || entity.population <= 0) {
        return null;
      }
      return {
        subject,
        kind: 'text',
        text: formatNumber(entity.population, locale),
        normalizedKey: `pop:${entity.population}`,
      };
    }
    case 'topCity': {
      if (!isCountry) return null;
      const city = entity.topCities[0]?.trim();
      if (!city) return null;
      return {
        subject,
        kind: 'text',
        text: city,
        normalizedKey: `city:${normalizeSearchText(city)}`,
      };
    }
    case 'area': {
      if (!isCountry || !Number.isFinite(entity.areaKm2) || entity.areaKm2 <= 0) {
        return null;
      }
      const unit = locale === 'en' ? 'sq km' : 'km²';
      return {
        subject,
        kind: 'text',
        text: `${formatNumber(entity.areaKm2, locale)} ${unit}`,
        normalizedKey: `area:${entity.areaKm2}`,
      };
    }
  }
}

export function getPoolByMode(mode: GameMode): PracticeEntity[] {
  return mode === 'modern' ? COUNTRIES : HISTORICAL_TERRITORIES;
}

export function filterBasePracticeEntities(
  mode: GameMode,
  regionOrEra: PracticeConfig['regionOrEra'],
  difficulty: PracticeDifficultyFilter
): PracticeEntity[] {
  const normDiff = normalizePracticeDifficulty(difficulty);
  const pool = getPoolByMode(mode);

  return pool.filter((entity) => {
    if (normDiff !== 'all' && entity.difficulty !== normDiff) {
      return false;
    }
    if (regionOrEra !== 'all') {
      if (mode === 'modern') {
        if ((entity as Country).continent !== regionOrEra) return false;
      } else {
        if ((entity as HistoricalTerritory).era !== regionOrEra) return false;
      }
    }
    return true;
  });
}

function getRelevantDimensionScore(
  entry: EntityKnowledge | undefined,
  dims: readonly KnowledgeDimension[]
): number {
  if (!entry) return 0;
  if (dims.length === 0) return calculateEntityMasteryPercent(entry);
  const sum = dims.reduce((acc, d) => acc + entry[d], 0);
  return sum / dims.length;
}

export function sortEntitiesForPersonalizedPractice<T extends PracticeEntity>(
  entities: readonly T[],
  knowledgeById: Record<string, EntityKnowledge>,
  dimensions: readonly KnowledgeDimension[],
  seed: number = 1337
): T[] {
  const rng = mulberry32(seed);
  const tieOrder = new Map<string, number>();
  for (const item of deterministicShuffle(entities, rng)) {
    tieOrder.set(item.id, tieOrder.size);
  }

  return [...entities].sort((a, b) => {
    const ka = knowledgeById[a.id];
    const kb = knowledgeById[b.id];

    const reviewA = ka?.needsReview ? 0 : 1;
    const reviewB = kb?.needsReview ? 0 : 1;
    if (reviewA !== reviewB) return reviewA - reviewB;

    const dimScoreA = getRelevantDimensionScore(ka, dimensions);
    const dimScoreB = getRelevantDimensionScore(kb, dimensions);
    if (dimScoreA !== dimScoreB) return dimScoreA - dimScoreB;

    const masteryA = calculateEntityMasteryPercent(ka);
    const masteryB = calculateEntityMasteryPercent(kb);
    if (masteryA !== masteryB) return masteryA - masteryB;

    return (tieOrder.get(a.id) ?? 0) - (tieOrder.get(b.id) ?? 0);
  });
}

// ---------------- Modo Prática por Pares ----------------

export interface PairCardItem {
  itemId: string;
  entityId: string;
  side: 'left' | 'right';
  display: SubjectDisplayValue;
}

export interface PracticePair {
  entityId: string;
  left: PairCardItem;
  right: PairCardItem;
}

export interface PairsBatch {
  batchIndex: number;
  pairs: PracticePair[];
  leftItems: PairCardItem[];
  rightItems: PairCardItem[];
  matchedEntityIds: string[];
}

export interface PairsSession {
  config: PracticeConfig;
  batches: PairsBatch[];
  currentBatchIndex: number;
  totalPairs: number;
  correctCount: number;
  wrongCount: number;
  combo: number;
  maxCombo: number;
  xpEarned: number;
  accuracyPercent: number;
  completed: boolean;
  errorEntityIds: string[];
  matchedEntityIds: string[];
}

export interface CreatePairsSessionOptions {
  batchSize?: number;
  targetPairs?: number;
  seed?: number;
  locale?: Locale;
}

export function calculateComboMultiplier(combo: number): number {
  const safeCombo = Math.max(0, combo);
  return Math.min(2.5, 1 + Math.floor(safeCombo / 3) * 0.25);
}

export function calculateAccuracyPercent(
  correctCount: number,
  wrongCount: number
): number {
  const total = correctCount + wrongCount;
  if (total <= 0) return 0;
  return Math.round((correctCount / total) * 100);
}

export function createPairsSession(
  config: PracticeConfig,
  knowledgeById: Record<string, EntityKnowledge>,
  options: CreatePairsSessionOptions = {}
): PairsSession {
  const pairCheck = validatePracticeSubjectPair(
    config.mode,
    config.subject1,
    config.subject2
  );
  if (!pairCheck.valid) {
    throw new Error(pairCheck.reasonPt ?? 'Combinação de assuntos inválida.');
  }

  const batchSize = Math.max(2, Math.min(8, options.batchSize ?? 4));
  const targetPairs = Math.max(1, options.targetPairs ?? 20);
  const seed = options.seed ?? 20260301;
  const locale: Locale = options.locale ?? 'pt-BR';
  const rng = mulberry32(seed);

  const dim1 = getSubjectMeta(config.subject1).knowledgeDimension;
  const dim2 = getSubjectMeta(config.subject2).knowledgeDimension;

  const baseFiltered = filterBasePracticeEntities(
    config.mode,
    config.regionOrEra,
    config.difficulty
  );

  const eligibleWithDisplays = baseFiltered
    .map((entity) => {
      const d1 = getEntitySubjectDisplay(entity, config.mode, config.subject1, locale);
      const d2 = getEntitySubjectDisplay(entity, config.mode, config.subject2, locale);
      if (!d1 || !d2) return null;
      return { entity, d1, d2 };
    })
    .filter(
      (
        row
      ): row is {
        entity: PracticeEntity;
        d1: SubjectDisplayValue;
        d2: SubjectDisplayValue;
      } => row !== null
    );

  const orderedEntities = config.personalized
    ? sortEntitiesForPersonalizedPractice(
        eligibleWithDisplays.map((r) => r.entity),
        knowledgeById,
        [dim1, dim2],
        seed
      )
    : deterministicShuffle(
        eligibleWithDisplays.map((r) => r.entity),
        rng
      );

  const displayById = new Map(
    eligibleWithDisplays.map((r) => [r.entity.id, { d1: r.d1, d2: r.d2 }])
  );

  const usedEntityIds = new Set<string>();
  const batches: PairsBatch[] = [];
  let totalPairsBuilt = 0;

  while (totalPairsBuilt < targetPairs) {
    const remainingTarget = targetPairs - totalPairsBuilt;
    const currentBatchLimit = Math.min(batchSize, remainingTarget);

    const seenKey1 = new Set<string>();
    const seenKey2 = new Set<string>();
    const batchPairs: PracticePair[] = [];

    for (const entity of orderedEntities) {
      if (batchPairs.length >= currentBatchLimit) break;
      if (usedEntityIds.has(entity.id)) continue;

      const displays = displayById.get(entity.id);
      if (!displays) continue;

      if (
        seenKey1.has(displays.d1.normalizedKey) ||
        seenKey2.has(displays.d2.normalizedKey)
      ) {
        continue;
      }

      seenKey1.add(displays.d1.normalizedKey);
      seenKey2.add(displays.d2.normalizedKey);
      usedEntityIds.add(entity.id);

      const batchIdx = batches.length;
      batchPairs.push({
        entityId: entity.id,
        left: {
          itemId: `b${batchIdx}-L-${entity.id}`,
          entityId: entity.id,
          side: 'left',
          display: displays.d1,
        },
        right: {
          itemId: `b${batchIdx}-R-${entity.id}`,
          entityId: entity.id,
          side: 'right',
          display: displays.d2,
        },
      });
    }

    if (batchPairs.length === 0) {
      break;
    }

    const leftItems = deterministicShuffle(
      batchPairs.map((p) => p.left),
      rng
    );
    let rightItems = deterministicShuffle(
      batchPairs.map((p) => p.right),
      rng
    );

    if (
      batchPairs.length > 1 &&
      leftItems.every((l, idx) => l.entityId === rightItems[idx].entityId)
    ) {
      rightItems = [...rightItems.slice(1), rightItems[0]];
    }

    batches.push({
      batchIndex: batches.length,
      pairs: batchPairs,
      leftItems,
      rightItems,
      matchedEntityIds: [],
    });

    totalPairsBuilt += batchPairs.length;
  }

  return {
    config,
    batches,
    currentBatchIndex: 0,
    totalPairs: totalPairsBuilt,
    correctCount: 0,
    wrongCount: 0,
    combo: 0,
    maxCombo: 0,
    xpEarned: 0,
    accuracyPercent: 0,
    completed: totalPairsBuilt === 0,
    errorEntityIds: [],
    matchedEntityIds: [],
  };
}

export interface PairSelectionResult {
  session: PairsSession;
  matched: boolean;
  xpDelta: number;
  completedBatch: boolean;
  completedSession: boolean;
}

export function submitPairSelection(
  session: PairsSession,
  leftItemId: string,
  rightItemId: string
): PairSelectionResult {
  if (session.completed) {
    return {
      session,
      matched: false,
      xpDelta: 0,
      completedBatch: false,
      completedSession: true,
    };
  }

  const batch = session.batches[session.currentBatchIndex];
  if (!batch) {
    return {
      session: { ...session, completed: true },
      matched: false,
      xpDelta: 0,
      completedBatch: false,
      completedSession: true,
    };
  }

  const leftItem = batch.leftItems.find((i) => i.itemId === leftItemId);
  const rightItem = batch.rightItems.find((i) => i.itemId === rightItemId);

  if (!leftItem || !rightItem) {
    throw new Error('Item selecionado não pertence ao lote atual.');
  }

  if (
    batch.matchedEntityIds.includes(leftItem.entityId) ||
    batch.matchedEntityIds.includes(rightItem.entityId)
  ) {
    return {
      session,
      matched: false,
      xpDelta: 0,
      completedBatch: false,
      completedSession: false,
    };
  }

  const isMatch = leftItem.entityId === rightItem.entityId;

  if (isMatch) {
    const nextCombo = session.combo + 1;
    const multiplier = calculateComboMultiplier(nextCombo);
    const xpDelta = Math.round(BASE_PAIR_XP * multiplier);
    const nextMatchedBatch = [...batch.matchedEntityIds, leftItem.entityId];
    const completedBatch = nextMatchedBatch.length >= batch.pairs.length;

    const nextBatches = session.batches.map((b, idx) =>
      idx === session.currentBatchIndex
        ? { ...b, matchedEntityIds: nextMatchedBatch }
        : b
    );

    const hasNextBatch = session.currentBatchIndex + 1 < nextBatches.length;
    const completedSession = completedBatch && !hasNextBatch;
    const nextBatchIndex =
      completedBatch && hasNextBatch
        ? session.currentBatchIndex + 1
        : session.currentBatchIndex;

    const nextCorrect = session.correctCount + 1;

    const nextSession: PairsSession = {
      ...session,
      batches: nextBatches,
      currentBatchIndex: nextBatchIndex,
      correctCount: nextCorrect,
      combo: nextCombo,
      maxCombo: Math.max(session.maxCombo, nextCombo),
      xpEarned: session.xpEarned + xpDelta,
      accuracyPercent: calculateAccuracyPercent(nextCorrect, session.wrongCount),
      completed: completedSession,
      matchedEntityIds: [...session.matchedEntityIds, leftItem.entityId],
    };

    return {
      session: nextSession,
      matched: true,
      xpDelta,
      completedBatch,
      completedSession,
    };
  }

  const nextWrong = session.wrongCount + 1;
  const nextErrors = session.errorEntityIds.includes(leftItem.entityId)
    ? session.errorEntityIds
    : [...session.errorEntityIds, leftItem.entityId];

  const nextSession: PairsSession = {
    ...session,
    wrongCount: nextWrong,
    combo: 0,
    accuracyPercent: calculateAccuracyPercent(session.correctCount, nextWrong),
    errorEntityIds: nextErrors,
  };

  return {
    session: nextSession,
    matched: false,
    xpDelta: 0,
    completedBatch: false,
    completedSession: false,
  };
}

export function buildPairsKnowledgeUpdates(
  session: PairsSession,
  knowledgeById: Record<string, EntityKnowledge>
): Array<{
  entityId: string;
  updates: Partial<Omit<EntityKnowledge, 'updatedAt'>>;
}> {
  const dim1 = getSubjectMeta(session.config.subject1).knowledgeDimension;
  const dim2 = getSubjectMeta(session.config.subject2).knowledgeDimension;
  const dims = Array.from(new Set<KnowledgeDimension>([dim1, dim2]));

  const touchedIds = Array.from(
    new Set([...session.matchedEntityIds, ...session.errorEntityIds])
  );

  return touchedIds.map((entityId) => {
    const prev = knowledgeById[entityId] ?? createDefaultEntityKnowledge();
    const hadError = session.errorEntityIds.includes(entityId);
    const wasMatched = session.matchedEntityIds.includes(entityId);

    const updates: Partial<Omit<EntityKnowledge, 'updatedAt'>> = {};
    const nextSnapshot = { ...prev };

    for (const dim of dims) {
      let nextVal = prev[dim];
      if (hadError && !wasMatched) {
        nextVal = Math.max(0, prev[dim] - 10);
      } else if (hadError && wasMatched) {
        nextVal = Math.min(100, Math.max(prev[dim], prev[dim] + 5));
      } else if (wasMatched) {
        nextVal = Math.min(100, Math.max(50, prev[dim] + 15));
      }
      updates[dim] = nextVal;
      nextSnapshot[dim] = nextVal;
    }

    const avg = calculateEntityMasteryPercent(nextSnapshot);
    if (hadError && avg < 60) {
      updates.needsReview = true;
    } else if (!hadError && wasMatched && avg >= 60) {
      updates.needsReview = false;
    }

    return { entityId, updates };
  });
}

// ---------------- Modo Fichas (Flashcards) ----------------

export interface FlashcardItem {
  entityId: string;
  mode: GameMode;
  entity: PracticeEntity;
  needsReview: boolean;
  masteryPercent: number;
}

export interface FlashcardReviewRecord {
  entityId: string;
  rating: FlashcardRating;
  xpEarned: number;
}

export interface FlashcardSession {
  mode: GameMode;
  cards: FlashcardItem[];
  currentIndex: number;
  xpEarned: number;
  reviews: FlashcardReviewRecord[];
  completed: boolean;
}

export interface CreateFlashcardSessionOptions {
  limit?: number;
  seed?: number;
  locale?: Locale;
}

export function createFlashcardSession(
  config: Pick<PracticeConfig, 'mode' | 'regionOrEra' | 'difficulty'>,
  knowledgeById: Record<string, EntityKnowledge>,
  options: CreateFlashcardSessionOptions = {}
): FlashcardSession {
  const limit = Math.max(1, options.limit ?? 20);
  const seed = options.seed ?? 20260302;
  const locale: Locale = options.locale ?? 'pt-BR';

  const filtered = filterBasePracticeEntities(
    config.mode,
    config.regionOrEra,
    config.difficulty
  );

  const ordered = sortEntitiesForPersonalizedPractice(
    filtered,
    knowledgeById,
    [],
    seed
  ).slice(0, limit);

  const cards: FlashcardItem[] = ordered.map((entity) => {
    const entry = knowledgeById[entity.id];
    return {
      entityId: entity.id,
      mode: config.mode,
      entity: getLocalizedEntity(entity, config.mode, locale),
      needsReview: entry?.needsReview ?? false,
      masteryPercent: calculateEntityMasteryPercent(entry),
    };
  });

  return {
    mode: config.mode,
    cards,
    currentIndex: 0,
    xpEarned: 0,
    reviews: [],
    completed: cards.length === 0,
  };
}

export interface RateFlashcardResult {
  session: FlashcardSession;
  xpDelta: number;
  entityUpdate: {
    entityId: string;
    updates: Partial<Omit<EntityKnowledge, 'updatedAt'>>;
  };
}

export function rateFlashcard(
  session: FlashcardSession,
  rating: FlashcardRating,
  knowledgeById: Record<string, EntityKnowledge>
): RateFlashcardResult {
  if (session.completed || session.currentIndex >= session.cards.length) {
    throw new Error('Sessão de fichas já foi concluída.');
  }

  const card = session.cards[session.currentIndex];
  const prev = knowledgeById[card.entityId] ?? createDefaultEntityKnowledge();
  const xpDelta = FLASHCARD_XP[rating];

  const coreDims: readonly KnowledgeDimension[] = [
    'silhouette',
    'flag',
    'emblem',
    'capital',
    'neighborsOrSuccessors',
    'facts',
  ];

  const updates: Partial<Omit<EntityKnowledge, 'updatedAt'>> = {};
  const nextSnapshot: EntityKnowledge = { ...prev };

  for (const dim of coreDims) {
    let nextVal = prev[dim];
    if (rating === 'errei') {
      nextVal = Math.max(0, prev[dim] - 15);
    } else if (rating === 'dificil') {
      nextVal = Math.min(100, Math.max(35, prev[dim] + 10));
    } else {
      nextVal = Math.min(100, Math.max(65, prev[dim] + 25));
    }
    updates[dim] = nextVal;
    nextSnapshot[dim] = nextVal;
  }

  const avg = calculateEntityMasteryPercent(nextSnapshot);
  if (rating === 'errei') {
    updates.needsReview = true;
  } else if (rating === 'dificil') {
    updates.needsReview = avg < 60;
  } else {
    updates.needsReview = avg < 60 ? prev.needsReview : false;
  }

  const nextIndex = session.currentIndex + 1;
  const completed = nextIndex >= session.cards.length;

  const nextSession: FlashcardSession = {
    ...session,
    currentIndex: nextIndex,
    xpEarned: session.xpEarned + xpDelta,
    reviews: [
      ...session.reviews,
      {
        entityId: card.entityId,
        rating,
        xpEarned: xpDelta,
      },
    ],
    completed,
  };

  return {
    session: nextSession,
    xpDelta,
    entityUpdate: {
      entityId: card.entityId,
      updates,
    },
  };
}
