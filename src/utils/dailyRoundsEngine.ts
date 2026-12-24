import {
  COUNTRIES,
  COUNTRY_BY_ID,
  HISTORICAL_BY_ID,
  HISTORICAL_TERRITORIES,
} from '../data';
import {
  computeProgressiveKnowledgeUpdate,
  getGameStoreState,
  recordDailyGame,
  updateEntityKnowledge,
} from '../store/useGameStore';
import type {
  CardinalArrowInfo,
  CardinalDirection,
  ClickablePoint,
  Country,
  DailyRecord,
  DailyRoundId,
  Difficulty,
  EntityKnowledge,
  GameMode,
  GuessesCount,
  HistoricalTerritory,
  KnowledgeDimension,
  Locale,
  PlayableDailyRoundId,
  RoundStatus,
  SamplePhrase,
  TriviaLayers,
} from '../types/game';
import {
  getLocalizedCountry,
  getLocalizedEntity,
  getLocalizedHistoricalTerritory,
} from '../i18n/localizeEntity';
import {
  formatHistoricalPeriod,
  formatNumber,
  getCardinalLabel,
} from '../i18n/messages';
import { getCapitalClickablePoints } from './atlas';
import {
  deterministicShuffle,
  getDailyRoundRng,
  getDailyTarget,
  isValidDateKey,
} from './dailySeed';
import {
  calculateProximityPercent,
  getCardinalArrow,
  haversineDistanceKm,
  normalizeSearchText,
} from './geo';

export const LEGACY_DAILY_SESSION_STORAGE_KEY = 'chronoworldle:daily-session:v1';
export const DAILY_SESSION_STORAGE_KEY = 'chronomundi:daily-session:v1';
const MAX_STORED_SESSIONS = 20;

export const PLAYABLE_ROUND_IDS: readonly PlayableDailyRoundId[] = [
  'pais',
  'vizinhos',
  'capital',
  'orientacao',
  'bandeira',
  'trivia',
  'marco',
  'emblema',
  'linguas',
  'economia',
  'populacao',
  'cidades',
  'tamanho',
] as const;

export const DAILY_ROUND_ORDER: readonly DailyRoundId[] = [
  ...PLAYABLE_ROUND_IDS,
  'resumo',
] as const;

export const CARDINAL_DIRECTIONS_ORDER: readonly CardinalDirection[] = [
  'N',
  'NE',
  'E',
  'SE',
  'S',
  'SW',
  'W',
  'NW',
] as const;

export function getRoundLabel(
  roundId: DailyRoundId,
  mode: GameMode,
  locale: Locale = 'pt-BR'
): string {
  if (locale === 'en') {
    switch (roundId) {
      case 'pais':
        return mode === 'modern' ? '1. Country' : '1. Historical Territory';
      case 'vizinhos':
        return mode === 'modern' ? '2. Neighbors' : '2. Successor Countries';
      case 'capital':
        return '3. Capital';
      case 'orientacao':
        return '4. Orientation';
      case 'bandeira':
        return '5. Flag';
      case 'trivia':
        return '6. Trivia';
      case 'marco':
        return '7. Landmark';
      case 'emblema':
        return '8. Emblem';
      case 'linguas':
        return mode === 'modern' ? '9. Languages & Phrase' : '9. Historical Rivals';
      case 'economia':
        return mode === 'modern' ? '10. GDP per Capita' : '10. Form of Government';
      case 'populacao':
        return mode === 'modern'
          ? '11. Population & Currency'
          : '11. Period & Currency';
      case 'cidades':
        return '12. Populous Cities';
      case 'tamanho':
        return '13. Territory Size';
      case 'resumo':
        return '14. Final Summary';
    }
  }

  switch (roundId) {
    case 'pais':
      return mode === 'modern' ? '1. País' : '1. Território Histórico';
    case 'vizinhos':
      return mode === 'modern' ? '2. Vizinhos' : '2. Países Sucessores';
    case 'capital':
      return '3. Capital';
    case 'orientacao':
      return '4. Orientação';
    case 'bandeira':
      return '5. Bandeira';
    case 'trivia':
      return '6. Trivia';
    case 'marco':
      return '7. Marco';
    case 'emblema':
      return '8. Emblema';
    case 'linguas':
      return mode === 'modern' ? '9. Línguas & Frase' : '9. Rivais Históricos';
    case 'economia':
      return mode === 'modern' ? '10. PIB per Capita' : '10. Forma de Governo';
    case 'populacao':
      return mode === 'modern'
        ? '11. População & Moeda'
        : '11. Período & Moeda';
    case 'cidades':
      return '12. Cidades Populosas';
    case 'tamanho':
      return '13. Tamanho Territorial';
    case 'resumo':
      return '14. Resumo Final';
  }
}

export function getRoundLabelPt(
  roundId: DailyRoundId,
  mode: GameMode,
  locale: Locale = 'pt-BR'
): string {
  return getRoundLabel(roundId, mode, locale);
}

// ---------------- Especificações e Estados de Cada Rodada ----------------

export interface PrimaryGuessEntry {
  entityId: string;
  namePt: string;
  distanceKm: number;
  proximityPercent: number;
  arrow: CardinalArrowInfo;
  isCorrect: boolean;
}

export interface PrimaryRoundSpec {
  maxAttempts: 6;
  targetId: string;
  targetNamePt: string;
}

export interface PrimaryRoundState {
  status: RoundStatus;
  guesses: PrimaryGuessEntry[];
}

export interface NeighborsRoundSpec {
  variant: 'multi-neighbors' | 'island-nearest' | 'historical-successors';
  targetCountryIds: string[];
  optionCountryIds: string[]; // Preenchido com 4 opções quando `island-nearest`
  maxAttempts: number;
  promptPt: string;
}

export interface NeighborsRoundState {
  status: RoundStatus;
  guessedCountryIds: string[];
  foundCountryIds: string[];
  attemptsUsed: number;
}

export interface CapitalRoundSpec {
  capitalNamePt: string;
  nameOptionsPt: [string, string, string, string];
  clickablePoints: ClickablePoint[];
  maxNameAttempts: 3;
  maxLocateAttempts: 2;
}

export interface CapitalRoundState {
  status: RoundStatus;
  stage: 'name' | 'locate' | 'done';
  nameGuesses: string[];
  nameWon: boolean;
  clickedPointIds: string[];
  locateWon: boolean;
}

export interface OrientationRoundSpec {
  referenceEntityId: string;
  referenceNamePt: string;
  distanceKm: number;
  expectedDirection: CardinalDirection;
  expectedArrow: CardinalArrowInfo;
  maxAttempts: 2;
  promptPt: string;
}

export interface OrientationRoundState {
  status: RoundStatus;
  guessedDirections: CardinalDirection[];
}

export interface VisualEntityQuizSpec {
  optionEntityIds: [string, string, string, string];
  correctEntityId: string;
  maxAttempts: 2;
  promptPt: string;
}

export interface VisualEntityQuizState {
  status: RoundStatus;
  guessedEntityIds: string[];
}

export type TriviaLayerKey = 'facts' | 'general' | 'history';
export const TRIVIA_LAYER_ORDER: readonly TriviaLayerKey[] = [
  'facts',
  'general',
  'history',
] as const;

export const TRIVIA_LAYER_LABELS_PT: Record<TriviaLayerKey, string> = {
  facts: '1. Fatos',
  general: '2. Geral',
  history: '3. História',
};

export const TRIVIA_LAYER_LABELS_EN: Record<TriviaLayerKey, string> = {
  facts: '1. Facts',
  general: '2. General',
  history: '3. History',
};

export function getTriviaLayerLabel(
  layer: TriviaLayerKey,
  locale: Locale = 'pt-BR'
): string {
  return locale === 'en'
    ? TRIVIA_LAYER_LABELS_EN[layer]
    : TRIVIA_LAYER_LABELS_PT[layer];
}

export interface TriviaRoundSpec {
  layers: TriviaLayers;
}

export interface TriviaRoundState {
  status: RoundStatus;
  currentLayerIndex: number; // 0 = facts, 1 = general, 2 = history, 3 = concluído
  selectedIndices: Record<TriviaLayerKey, (0 | 1 | 2 | 3) | null>;
  layerResults: Record<TriviaLayerKey, boolean | null>;
  correctCount: number;
}

export interface LanguagesOrRivalsRoundSpec {
  variant: 'modern-languages' | 'historical-rivals';
  targetItems: string[];
  optionsPt: string[];
  maxPrimaryMistakes: 2;
  primaryPromptPt: string;
  samplePhrase?: SamplePhrase;
  phraseTargetLanguage?: string;
  phraseOptionsPt?: [string, string, string, string];
  phrasePromptPt?: string;
}

export interface LanguagesOrRivalsRoundState {
  status: RoundStatus;
  stage: 'primary' | 'phrase' | 'done';
  selectedPrimaryItems: string[];
  foundPrimaryItems: string[];
  primaryMistakes: number;
  primaryWon: boolean;
  selectedPhraseLanguage: string | null;
  phraseWon: boolean;
}

export interface MultipleChoiceQuestionSpec {
  promptPt: string;
  optionsPt: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface SingleChoiceRoundState {
  status: RoundStatus;
  selectedIndex: (0 | 1 | 2 | 3) | null;
}

export interface DualQuestionRoundSpec {
  part1LabelPt: string;
  part1: MultipleChoiceQuestionSpec;
  part2LabelPt: string;
  part2: MultipleChoiceQuestionSpec;
}

export interface DualQuestionRoundState {
  status: RoundStatus;
  stage: 'part1' | 'part2' | 'done';
  part1SelectedIndex: (0 | 1 | 2 | 3) | null;
  part1Won: boolean;
  part2SelectedIndex: (0 | 1 | 2 | 3) | null;
  part2Won: boolean;
}

export interface DailyChallengeSpecs {
  pais: PrimaryRoundSpec;
  vizinhos: NeighborsRoundSpec;
  capital: CapitalRoundSpec;
  orientacao: OrientationRoundSpec;
  bandeira: VisualEntityQuizSpec;
  trivia: TriviaRoundSpec;
  marco: VisualEntityQuizSpec;
  emblema: VisualEntityQuizSpec;
  linguas: LanguagesOrRivalsRoundSpec;
  economia: MultipleChoiceQuestionSpec;
  populacao: DualQuestionRoundSpec;
  cidades: MultipleChoiceQuestionSpec;
  tamanho: MultipleChoiceQuestionSpec;
}

export interface DailyRoundsStateMap {
  pais: PrimaryRoundState;
  vizinhos: NeighborsRoundState;
  capital: CapitalRoundState;
  orientacao: OrientationRoundState;
  bandeira: VisualEntityQuizState;
  trivia: TriviaRoundState;
  marco: VisualEntityQuizState;
  emblema: VisualEntityQuizState;
  linguas: LanguagesOrRivalsRoundState;
  economia: SingleChoiceRoundState;
  populacao: DualQuestionRoundState;
  cidades: SingleChoiceRoundState;
  tamanho: SingleChoiceRoundState;
}

export interface DailyGameSession {
  schemaVersion: 1;
  date: string; // YYYY-MM-DD
  mode: GameMode;
  targetId: string;
  difficulty: Difficulty;
  isArchiveReplay: boolean;
  startedAt: string; // ISO
  completedPrimaryAt: string | null;
  updatedAt: string; // ISO
  currentRoundId: DailyRoundId;
  /** Snapshot do conhecimento antes desta sessão para sincronização idempotente */
  initialKnowledgeSnapshot?: Omit<EntityKnowledge, 'updatedAt'> | null;
  specs: DailyChallengeSpecs;
  rounds: DailyRoundsStateMap;
}

export interface RoundActionResult {
  accepted: boolean;
  reasonPt?: string;
  session: DailyGameSession;
}

// ---------------- Helpers Determinísticos de Construção das Rodadas ----------------

function pickDistinctStrings(
  targetValues: readonly string[],
  candidatePool: readonly string[],
  totalCount: number,
  rng: () => number,
  extraExcludedNorms?: ReadonlySet<string>
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const val of targetValues) {
    const norm = normalizeSearchText(val);
    if (!norm || seen.has(norm)) continue;
    seen.add(norm);
    result.push(val);
  }

  const shuffledPool = deterministicShuffle(candidatePool, rng);
  for (const cand of shuffledPool) {
    if (result.length >= totalCount) break;
    const norm = normalizeSearchText(cand);
    if (!norm || seen.has(norm) || extraExcludedNorms?.has(norm)) continue;
    seen.add(norm);
    result.push(cand);
  }

  return deterministicShuffle(result, rng);
}

function pickEntityOptions<T extends { id: string }>(
  target: T,
  preferredPool: readonly T[],
  fallbackPool: readonly T[],
  rng: () => number,
  distinctKey?: (item: T) => string
): [string, string, string, string] {
  const chosenIds = [target.id];
  const usedKeys = new Set<string>([
    distinctKey ? normalizeSearchText(distinctKey(target)) : target.id,
  ]);

  const tryFrom = (pool: readonly T[]) => {
    for (const item of deterministicShuffle(pool, rng)) {
      if (chosenIds.length >= 4) break;
      if (item.id === target.id || chosenIds.includes(item.id)) continue;
      const key = distinctKey
        ? normalizeSearchText(distinctKey(item))
        : item.id;
      if (!key || usedKeys.has(key)) continue;
      usedKeys.add(key);
      chosenIds.push(item.id);
    }
  };

  tryFrom(preferredPool);
  if (chosenIds.length < 4) {
    tryFrom(fallbackPool);
  }

  const shuffled = deterministicShuffle(chosenIds, rng);
  return [shuffled[0], shuffled[1], shuffled[2], shuffled[3]];
}

function pickSpacedNumericQuestion(
  targetValue: number,
  candidateValues: readonly number[],
  minRatio: number,
  formatterPt: (val: number) => string,
  promptPt: string,
  rng: () => number
): MultipleChoiceQuestionSpec {
  const safeTarget = Math.max(0.01, targetValue);
  const chosen: number[] = [safeTarget];

  const isFarEnough = (candidate: number): boolean => {
    if (!(candidate > 0) || !Number.isFinite(candidate)) return false;
    return chosen.every((existing) => {
      const hi = Math.max(existing, candidate);
      const lo = Math.min(existing, candidate);
      return lo > 0 && hi / lo >= minRatio;
    });
  };

  for (const val of deterministicShuffle(candidateValues, rng)) {
    if (chosen.length >= 4) break;
    if (isFarEnough(val)) {
      chosen.push(val);
    }
  }

  if (chosen.length < 4) {
    const fallbackMultipliers = deterministicShuffle(
      [0.14, 0.36, 2.35, 5.4, 12.2, 0.06, 26.0],
      rng
    );
    for (const mult of fallbackMultipliers) {
      if (chosen.length >= 4) break;
      const raw = safeTarget * mult;
      const synth =
        raw >= 100
          ? Math.round(raw / 10) * 10
          : raw >= 10
            ? Math.round(raw)
            : Number(raw.toFixed(2));
      if (isFarEnough(synth)) {
        chosen.push(synth);
      }
    }
  }

  const entries = deterministicShuffle(
    chosen.slice(0, 4).map((val, idx) => ({
      isTarget: idx === 0,
      label: formatterPt(val),
    })),
    rng
  );

  const correctIndex = entries.findIndex((e) => e.isTarget) as 0 | 1 | 2 | 3;
  return {
    promptPt,
    optionsPt: [
      entries[0].label,
      entries[1].label,
      entries[2].label,
      entries[3].label,
    ],
    correctIndex,
  };
}

function formatAreaKm2Pt(areaKm2: number, locale: Locale = 'pt-BR'): string {
  const unit = locale === 'en' ? 'sq km' : 'km²';
  if (areaKm2 < 10 && !Number.isInteger(areaKm2)) {
    return `${formatNumber(areaKm2, locale, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 2,
    })} ${unit}`;
  }
  return `${formatNumber(Math.max(1, Math.round(areaKm2)), locale)} ${unit}`;
}

function buildFourTextChoiceQuestion(
  correctText: string,
  candidatePool: readonly string[],
  promptPt: string,
  rng: () => number,
  excludedNorms?: ReadonlySet<string>
): MultipleChoiceQuestionSpec {
  const options = pickDistinctStrings(
    [correctText],
    candidatePool,
    4,
    rng,
    excludedNorms
  );
  const normCorrect = normalizeSearchText(correctText);
  const correctIndex = Math.max(
    0,
    options.findIndex((opt) => normalizeSearchText(opt) === normCorrect)
  ) as 0 | 1 | 2 | 3;

  return {
    promptPt,
    optionsPt: [options[0], options[1], options[2], options[3]],
    correctIndex,
  };
}

function buildModernSpecs(
  date: string,
  rawCountry: Country,
  locale: Locale = 'pt-BR'
): DailyChallengeSpecs {
  const country = getLocalizedCountry(rawCountry, locale);
  const localizedCountries = COUNTRIES.map((c) =>
    getLocalizedCountry(c, locale)
  );
  const sameContinent = localizedCountries.filter(
    (c) => c.continent === country.continent
  );

  // 2. Vizinhos (com sub-modo adaptado para ilhas com 0 vizinhos)
  const rngNeighbors = getDailyRoundRng(date, 'modern', 'vizinhos');
  let vizinhosSpec: NeighborsRoundSpec;
  if (country.neighbors.length > 0) {
    const selectedNeighbors = deterministicShuffle(
      country.neighbors,
      rngNeighbors
    ).slice(0, 6);
    vizinhosSpec = {
      variant: 'multi-neighbors',
      targetCountryIds: selectedNeighbors,
      optionCountryIds: [],
      maxAttempts: selectedNeighbors.length + 3,
      promptPt:
        locale === 'en'
          ? selectedNeighbors.length === 1
            ? `Identify the neighboring country of ${country.namePt}:`
            : `Identify ${selectedNeighbors.length} neighboring countries of ${country.namePt}:`
          : selectedNeighbors.length === 1
            ? `Identifique o país vizinho de ${country.namePt}:`
            : `Identifique ${selectedNeighbors.length} países vizinhos de ${country.namePt}:`,
    };
  } else {
    const othersByDistance = localizedCountries
      .filter((c) => c.id !== country.id)
      .map((c) => ({
        country: c,
        distKm: haversineDistanceKm(country.centroid, c.centroid),
      }))
      .sort((a, b) => a.distKm - b.distKm || a.country.id.localeCompare(b.country.id));

    const nearest = othersByDistance[0];
    const farSameContinent = othersByDistance
      .filter(
        (entry) =>
          entry.country.continent === country.continent &&
          entry.country.id !== nearest.country.id &&
          entry.distKm >= nearest.distKm + 350
      )
      .map((entry) => entry.country);
    const farGlobal = othersByDistance
      .slice(3)
      .map((entry) => entry.country);

    const islandOptions = pickEntityOptions(
      nearest.country,
      farSameContinent,
      farGlobal,
      rngNeighbors
    );

    vizinhosSpec = {
      variant: 'island-nearest',
      targetCountryIds: [nearest.country.id],
      optionCountryIds: [...islandOptions],
      maxAttempts: 2,
      promptPt:
        locale === 'en'
          ? `${country.namePt} has no direct land borders. Which of these sovereign countries is the closest?`
          : `${country.namePt} não possui fronteiras terrestres diretas. Qual destes países soberanos é o mais próximo?`,
    };
  }

  // 3. Capital
  const rngCapital = getDailyRoundRng(date, 'modern', 'capital');
  const capitalOptions = pickDistinctStrings(
    [country.capital],
    [
      ...sameContinent.map((c) => c.capital),
      ...localizedCountries.map((c) => c.capital),
    ],
    4,
    rngCapital
  );
  const clickablePoints = deterministicShuffle(
    getCapitalClickablePoints('modern', country.id),
    rngCapital
  );

  // 4. Orientação
  const rngOrientation = getDailyRoundRng(date, 'modern', 'orientacao');
  const orientCandidates = sameContinent.filter(
    (c) =>
      c.id !== country.id &&
      haversineDistanceKm(country.centroid, c.centroid) >= 300
  );
  const fallbackOrientCandidates = localizedCountries.filter(
    (c) =>
      c.id !== country.id &&
      haversineDistanceKm(country.centroid, c.centroid) >= 300
  );
  const refPool =
    orientCandidates.length > 0 ? orientCandidates : fallbackOrientCandidates;
  const refCountry = deterministicShuffle(refPool, rngOrientation)[0];
  const refDistKm = haversineDistanceKm(country.centroid, refCountry.centroid);
  const rawArrow = getCardinalArrow(country.centroid, refCountry.centroid);
  const refArrow: CardinalArrowInfo =
    locale === 'en'
      ? { ...rawArrow, labelPt: getCardinalLabel(rawArrow.direction, 'en') }
      : rawArrow;

  // 5. Bandeira
  const rngFlag = getDailyRoundRng(date, 'modern', 'bandeira');
  const flagOptions = pickEntityOptions(
    country,
    sameContinent,
    localizedCountries,
    rngFlag
  );

  // 7. Marco
  const rngLandmark = getDailyRoundRng(date, 'modern', 'marco');
  const landmarkOptions = pickEntityOptions(
    country,
    sameContinent,
    localizedCountries,
    rngLandmark,
    (c) => c.landmark.namePt
  );

  // 8. Emblema
  const rngEmblem = getDailyRoundRng(date, 'modern', 'emblema');
  const emblemOptions = pickEntityOptions(
    country,
    sameContinent,
    localizedCountries,
    rngEmblem
  );

  // 9. Línguas & Frase
  const rngLang = getDailyRoundRng(date, 'modern', 'linguas');
  const targetLanguages: string[] = [];
  const targetLangNorms = new Set<string>();
  for (const lang of country.topLanguages) {
    if (targetLanguages.length >= 2) break;
    const norm = normalizeSearchText(lang);
    if (!norm || targetLangNorms.has(norm)) continue;
    targetLangNorms.add(norm);
    targetLanguages.push(lang);
  }
  const allCountryLangNorms = new Set(
    country.topLanguages.map((l) => normalizeSearchText(l))
  );
  const globalLanguages = localizedCountries.flatMap((c) => [
    ...c.topLanguages,
    c.samplePhrase.language,
  ]);
  const languageOptions = pickDistinctStrings(
    targetLanguages,
    globalLanguages,
    6,
    rngLang,
    allCountryLangNorms
  );
  const phraseOptions = pickDistinctStrings(
    [country.samplePhrase.language],
    globalLanguages,
    4,
    rngLang
  );

  // 10. PIB per Capita
  const rngEconomy = getDailyRoundRng(date, 'modern', 'economia');
  const economiaSpec = pickSpacedNumericQuestion(
    country.gdpPerCapita,
    localizedCountries.map((c) => c.gdpPerCapita),
    1.65,
    (val) =>
      locale === 'en'
        ? `$${formatNumber(Math.round(val), 'en')}`
        : `US$ ${formatNumber(Math.round(val), 'pt-BR')}`,
    locale === 'en'
      ? `What is the approximate GDP per capita of ${country.namePt}?`
      : `Qual é o PIB per capita aproximado de ${country.namePt}?`,
    rngEconomy
  );

  // 11. População & Moeda
  const rngPop = getDailyRoundRng(date, 'modern', 'populacao');
  const popPart1 = pickSpacedNumericQuestion(
    country.population,
    localizedCountries.map((c) => c.population),
    1.75,
    (val) =>
      locale === 'en'
        ? `${formatNumber(Math.round(val), 'en')}`
        : `${formatNumber(Math.round(val), 'pt-BR')} hab.`,
    locale === 'en'
      ? `What is the approximate population of ${country.namePt}?`
      : `Qual é a população aproximada de ${country.namePt}?`,
    rngPop
  );
  const targetCurrencyLabel = `${country.currency.namePt} (${country.currency.code})`;
  const currencyPool = localizedCountries.map(
    (c) => `${c.currency.namePt} (${c.currency.code})`
  );
  const popPart2 = buildFourTextChoiceQuestion(
    targetCurrencyLabel,
    currencyPool,
    locale === 'en'
      ? `What is the official currency of ${country.namePt}?`
      : `Qual é a moeda oficial de ${country.namePt}?`,
    rngPop
  );

  // 12. Cidade Mais Populosa
  const rngCities = getDailyRoundRng(date, 'modern', 'cidades');
  const populousCity = country.topCities[0];
  const cityPool = [
    ...country.topCities.slice(1),
    ...sameContinent
      .filter((c) => c.id !== country.id)
      .flatMap((c) => c.topCities),
    ...localizedCountries
      .filter((c) => c.id !== country.id)
      .map((c) => c.topCities[0]),
  ];
  const cidadesSpec = buildFourTextChoiceQuestion(
    populousCity,
    cityPool,
    locale === 'en'
      ? `What is the most populous city in ${country.namePt}?`
      : `Qual é a cidade mais populosa de ${country.namePt}?`,
    rngCities
  );

  // 13. Tamanho Territorial
  const rngSize = getDailyRoundRng(date, 'modern', 'tamanho');
  const tamanhoSpec = pickSpacedNumericQuestion(
    country.areaKm2,
    localizedCountries.map((c) => c.areaKm2),
    1.85,
    (val) => formatAreaKm2Pt(val, locale),
    locale === 'en'
      ? `What is the approximate land area of ${country.namePt}?`
      : `Qual é a extensão territorial aproximada de ${country.namePt}?`,
    rngSize
  );

  return {
    pais: {
      maxAttempts: 6,
      targetId: country.id,
      targetNamePt: country.namePt,
    },
    vizinhos: vizinhosSpec,
    capital: {
      capitalNamePt: country.capital,
      nameOptionsPt: [
        capitalOptions[0],
        capitalOptions[1],
        capitalOptions[2],
        capitalOptions[3],
      ],
      clickablePoints,
      maxNameAttempts: 3,
      maxLocateAttempts: 2,
    },
    orientacao: {
      referenceEntityId: refCountry.id,
      referenceNamePt: refCountry.namePt,
      distanceKm: refDistKm,
      expectedDirection: refArrow.direction,
      expectedArrow: refArrow,
      maxAttempts: 2,
      promptPt:
        locale === 'en'
          ? `In which cardinal direction is ${refCountry.namePt} from ${country.namePt}?`
          : `Em qual direção cardeal fica ${refCountry.namePt} a partir de ${country.namePt}?`,
    },
    bandeira: {
      optionEntityIds: flagOptions,
      correctEntityId: country.id,
      maxAttempts: 2,
      promptPt:
        locale === 'en'
          ? `Which of these flags belongs to ${country.namePt}?`
          : `Qual destas bandeiras pertence a ${country.namePt}?`,
    },
    trivia: {
      layers: country.trivia,
    },
    marco: {
      optionEntityIds: landmarkOptions,
      correctEntityId: country.id,
      maxAttempts: 2,
      promptPt:
        locale === 'en'
          ? `Which of these landmarks is located in ${country.namePt}?`
          : `Qual destes marcos históricos ou naturais fica em ${country.namePt}?`,
    },
    emblema: {
      optionEntityIds: emblemOptions,
      correctEntityId: country.id,
      maxAttempts: 2,
      promptPt:
        locale === 'en'
          ? `Which of these coats of arms or emblems represents ${country.namePt}?`
          : `Qual destes brasões ou emblemas representa ${country.namePt}?`,
    },
    linguas: {
      variant: 'modern-languages',
      targetItems: targetLanguages,
      optionsPt: languageOptions,
      maxPrimaryMistakes: 2,
      primaryPromptPt:
        locale === 'en'
          ? targetLanguages.length === 1
            ? `What is the main language spoken in ${country.namePt}?`
            : `Select the ${targetLanguages.length} main languages spoken in ${country.namePt}:`
          : targetLanguages.length === 1
            ? `Qual é o idioma principal falado em ${country.namePt}?`
            : `Selecione os ${targetLanguages.length} principais idiomas falados em ${country.namePt}:`,
      samplePhrase: country.samplePhrase,
      phraseTargetLanguage: country.samplePhrase.language,
      phraseOptionsPt: [
        phraseOptions[0],
        phraseOptions[1],
        phraseOptions[2],
        phraseOptions[3],
      ],
      phrasePromptPt:
        locale === 'en'
          ? `In which language is the phrase "${country.samplePhrase.text}" written?`
          : `Em qual idioma está a frase "${country.samplePhrase.text}"?`,
    },
    economia: economiaSpec,
    populacao: {
      part1LabelPt: locale === 'en' ? '1. Population' : '1. População',
      part1: popPart1,
      part2LabelPt: locale === 'en' ? '2. Currency' : '2. Moeda',
      part2: popPart2,
    },
    cidades: cidadesSpec,
    tamanho: tamanhoSpec,
  };
}

function calculateHistoricalSuccessorsAreaKm2(
  territory: HistoricalTerritory
): number {
  const uniqueIds = new Set(territory.successorCountryIds);
  let sum = 0;
  for (const id of uniqueIds) {
    sum += COUNTRY_BY_ID.get(id)?.areaKm2 ?? 0;
  }
  return Math.max(1, sum);
}

function buildHistoricalSpecs(
  date: string,
  rawTerritory: HistoricalTerritory,
  locale: Locale = 'pt-BR'
): DailyChallengeSpecs {
  const territory = getLocalizedHistoricalTerritory(rawTerritory, locale);
  const localizedHistorical = HISTORICAL_TERRITORIES.map((h) =>
    getLocalizedHistoricalTerritory(h, locale)
  );
  const localizedCountries = COUNTRIES.map((c) =>
    getLocalizedCountry(c, locale)
  );
  const localizedCountryById = new Map(
    localizedCountries.map((c) => [c.id, c])
  );
  const sameEra = localizedHistorical.filter((h) => h.era === territory.era);

  // 2. Países Sucessores Atuais
  const rngSucc = getDailyRoundRng(date, 'historical', 'vizinhos');
  const selectedSuccessors = deterministicShuffle(
    territory.successorCountryIds,
    rngSucc
  ).slice(0, 6);

  // 3. Capital
  const rngCapital = getDailyRoundRng(date, 'historical', 'capital');
  const capitalOptions = pickDistinctStrings(
    [territory.capital],
    [
      ...sameEra.map((h) => h.capital),
      ...localizedHistorical.map((h) => h.capital),
    ],
    4,
    rngCapital
  );
  const clickablePoints = deterministicShuffle(
    getCapitalClickablePoints('historical', territory.id),
    rngCapital
  );

  // 4. Orientação
  const rngOrientation = getDailyRoundRng(date, 'historical', 'orientacao');
  const orientSameEra = sameEra.filter(
    (h) =>
      h.id !== territory.id &&
      haversineDistanceKm(territory.centroid, h.centroid) >= 300
  );
  const orientFallback = localizedHistorical.filter(
    (h) =>
      h.id !== territory.id &&
      haversineDistanceKm(territory.centroid, h.centroid) >= 300
  );
  const refTerritory = deterministicShuffle(
    orientSameEra.length > 0 ? orientSameEra : orientFallback,
    rngOrientation
  )[0];
  const refDistKm = haversineDistanceKm(
    territory.centroid,
    refTerritory.centroid
  );
  const rawArrow = getCardinalArrow(territory.centroid, refTerritory.centroid);
  const refArrow: CardinalArrowInfo =
    locale === 'en'
      ? { ...rawArrow, labelPt: getCardinalLabel(rawArrow.direction, 'en') }
      : rawArrow;

  // 5. Bandeira
  const rngFlag = getDailyRoundRng(date, 'historical', 'bandeira');
  const flagOptions = pickEntityOptions(
    territory,
    sameEra,
    localizedHistorical,
    rngFlag
  );

  // 7. Marco
  const rngLandmark = getDailyRoundRng(date, 'historical', 'marco');
  const landmarkOptions = pickEntityOptions(
    territory,
    sameEra,
    localizedHistorical,
    rngLandmark,
    (h) => h.landmark.namePt
  );

  // 8. Emblema
  const rngEmblem = getDailyRoundRng(date, 'historical', 'emblema');
  const emblemOptions = pickEntityOptions(
    territory,
    sameEra,
    localizedHistorical,
    rngEmblem
  );

  // 9. Rivais Históricos
  const rngRivals = getDailyRoundRng(date, 'historical', 'linguas');
  const targetRivals: string[] = [];
  const targetRivalNorms = new Set<string>();
  for (const rival of territory.historicalRivals) {
    if (targetRivals.length >= 2) break;
    const norm = normalizeSearchText(rival);
    if (!norm || targetRivalNorms.has(norm)) continue;
    targetRivalNorms.add(norm);
    targetRivals.push(rival);
  }
  const allOwnRivalNorms = new Set(
    territory.historicalRivals.map((r) => normalizeSearchText(r))
  );
  const globalRivals = localizedHistorical
    .filter((h) => h.id !== territory.id)
    .flatMap((h) => h.historicalRivals);
  const rivalOptions = pickDistinctStrings(
    targetRivals,
    globalRivals,
    6,
    rngRivals,
    allOwnRivalNorms
  );

  // 10. Forma de Governo
  const rngGov = getDailyRoundRng(date, 'historical', 'economia');
  const economiaSpec = buildFourTextChoiceQuestion(
    territory.governmentAndCurrency.governmentPt,
    [
      ...sameEra.map((h) => h.governmentAndCurrency.governmentPt),
      ...localizedHistorical.map((h) => h.governmentAndCurrency.governmentPt),
    ],
    locale === 'en'
      ? `What was the characteristic form of government of ${territory.namePt}?`
      : `Qual era a forma de governo característica de ${territory.namePt}?`,
    rngGov
  );

  // 11. Período Histórico & Moeda
  const rngPeriod = getDailyRoundRng(date, 'historical', 'populacao');
  const targetPeriodLabel = formatHistoricalPeriod(
    territory.startYear,
    territory.endYear,
    locale
  );
  const periodPool = [
    ...sameEra.map((h) =>
      formatHistoricalPeriod(h.startYear, h.endYear, locale)
    ),
    ...localizedHistorical.map((h) =>
      formatHistoricalPeriod(h.startYear, h.endYear, locale)
    ),
  ];
  const periodPart1 = buildFourTextChoiceQuestion(
    targetPeriodLabel,
    periodPool,
    locale === 'en'
      ? `Which historical period corresponds to ${territory.namePt}?`
      : `Qual período histórico corresponde a ${territory.namePt}?`,
    rngPeriod
  );
  const currencyPart2 = buildFourTextChoiceQuestion(
    territory.governmentAndCurrency.currencyPt,
    [
      ...sameEra.map((h) => h.governmentAndCurrency.currencyPt),
      ...localizedHistorical.map((h) => h.governmentAndCurrency.currencyPt),
    ],
    locale === 'en'
      ? `Which currency or monetary system circulated in ${territory.namePt}?`
      : `Qual moeda ou sistema monetário circulava em ${territory.namePt}?`,
    rngPeriod
  );

  // 12. Cidades Atuais em Países Sucessores
  const rngCities = getDailyRoundRng(date, 'historical', 'cidades');
  const successorSet = new Set(territory.successorCountryIds);
  const primarySuccessor =
    localizedCountryById.get(territory.successorCountryIds[0]) ??
    localizedCountries[0];
  const targetCity = primarySuccessor.topCities[0];
  const excludedSuccessorCityNorms = new Set(
    territory.successorCountryIds.flatMap((iso) =>
      (localizedCountryById.get(iso)?.topCities ?? []).map((city) =>
        normalizeSearchText(city)
      )
    )
  );
  excludedSuccessorCityNorms.delete(normalizeSearchText(targetCity));
  const nonSuccessorCities = localizedCountries
    .filter((c) => !successorSet.has(c.id))
    .map((c) => c.topCities[0]);
  const cidadesSpec = buildFourTextChoiceQuestion(
    targetCity,
    nonSuccessorCities,
    locale === 'en'
      ? `Which of these major modern metropolises is located in a successor country of ${territory.namePt}?`
      : `Qual destas grandes metrópoles atuais situa-se em um país sucessor de ${territory.namePt}?`,
    rngCities,
    excludedSuccessorCityNorms
  );

  // 13. Extensão Territorial Combinada dos Países Sucessores
  const rngSize = getDailyRoundRng(date, 'historical', 'tamanho');
  const targetMappedArea = calculateHistoricalSuccessorsAreaKm2(territory);
  const historicalMappedAreas = localizedHistorical.map((h) =>
    calculateHistoricalSuccessorsAreaKm2(h)
  );
  const tamanhoSpec = pickSpacedNumericQuestion(
    targetMappedArea,
    historicalMappedAreas,
    1.85,
    (val) => formatAreaKm2Pt(val, locale),
    locale === 'en'
      ? `What is the approximate combined area of the mapped modern successor countries of ${territory.namePt}?`
      : `Qual é a extensão combinada aproximada dos países atuais sucessores mapeados de ${territory.namePt}?`,
    rngSize
  );

  return {
    pais: {
      maxAttempts: 6,
      targetId: territory.id,
      targetNamePt: territory.namePt,
    },
    vizinhos: {
      variant: 'historical-successors',
      targetCountryIds: selectedSuccessors,
      optionCountryIds: [],
      maxAttempts: selectedSuccessors.length + 3,
      promptPt:
        locale === 'en'
          ? selectedSuccessors.length === 1
            ? `Identify the modern successor country of ${territory.namePt}:`
            : `Identify ${selectedSuccessors.length} modern countries whose territories were part of ${territory.namePt}:`
          : selectedSuccessors.length === 1
            ? `Identifique o país atual sucessor de ${territory.namePt}:`
            : `Identifique ${selectedSuccessors.length} países atuais cujos territórios integraram ${territory.namePt}:`,
    },
    capital: {
      capitalNamePt: territory.capital,
      nameOptionsPt: [
        capitalOptions[0],
        capitalOptions[1],
        capitalOptions[2],
        capitalOptions[3],
      ],
      clickablePoints,
      maxNameAttempts: 3,
      maxLocateAttempts: 2,
    },
    orientacao: {
      referenceEntityId: refTerritory.id,
      referenceNamePt: refTerritory.namePt,
      distanceKm: refDistKm,
      expectedDirection: refArrow.direction,
      expectedArrow: refArrow,
      maxAttempts: 2,
      promptPt:
        locale === 'en'
          ? `In which cardinal direction was the center of ${refTerritory.namePt} from ${territory.namePt}?`
          : `Em qual direção cardeal ficava o centro de ${refTerritory.namePt} a partir de ${territory.namePt}?`,
    },
    bandeira: {
      optionEntityIds: flagOptions,
      correctEntityId: territory.id,
      maxAttempts: 2,
      promptPt:
        locale === 'en'
          ? `Which of these historical standards or flags represents ${territory.namePt}?`
          : `Qual destes estandartes ou bandeiras históricas representa ${territory.namePt}?`,
    },
    trivia: {
      layers: territory.trivia,
    },
    marco: {
      optionEntityIds: landmarkOptions,
      correctEntityId: territory.id,
      maxAttempts: 2,
      promptPt:
        locale === 'en'
          ? `Which of these historical landmarks is associated with ${territory.namePt}?`
          : `Qual destes marcos históricos está associado a ${territory.namePt}?`,
    },
    emblema: {
      optionEntityIds: emblemOptions,
      correctEntityId: territory.id,
      maxAttempts: 2,
      promptPt:
        locale === 'en'
          ? `Which of these coats of arms or heraldic symbols represents ${territory.namePt}?`
          : `Qual destes brasões ou símbolos heráldicos representa ${territory.namePt}?`,
    },
    linguas: {
      variant: 'historical-rivals',
      targetItems: targetRivals,
      optionsPt: rivalOptions,
      maxPrimaryMistakes: 2,
      primaryPromptPt:
        locale === 'en'
          ? targetRivals.length === 1
            ? `Identify the historical rival of ${territory.namePt}:`
            : `Select the ${targetRivals.length} direct historical rivals of ${territory.namePt}:`
          : targetRivals.length === 1
            ? `Identifique o rival histórico de ${territory.namePt}:`
            : `Selecione os ${targetRivals.length} rivais históricos diretos de ${territory.namePt}:`,
    },
    economia: economiaSpec,
    populacao: {
      part1LabelPt: locale === 'en' ? '1. Historical Period' : '1. Período Histórico',
      part1: periodPart1,
      part2LabelPt: locale === 'en' ? '2. Currency' : '2. Moeda',
      part2: currencyPart2,
    },
    cidades: cidadesSpec,
    tamanho: tamanhoSpec,
  };
}

function createInitialRoundsState(): DailyRoundsStateMap {
  return {
    pais: { status: 'pending', guesses: [] },
    vizinhos: {
      status: 'pending',
      guessedCountryIds: [],
      foundCountryIds: [],
      attemptsUsed: 0,
    },
    capital: {
      status: 'pending',
      stage: 'name',
      nameGuesses: [],
      nameWon: false,
      clickedPointIds: [],
      locateWon: false,
    },
    orientacao: { status: 'pending', guessedDirections: [] },
    bandeira: { status: 'pending', guessedEntityIds: [] },
    trivia: {
      status: 'pending',
      currentLayerIndex: 0,
      selectedIndices: { facts: null, general: null, history: null },
      layerResults: { facts: null, general: null, history: null },
      correctCount: 0,
    },
    marco: { status: 'pending', guessedEntityIds: [] },
    emblema: { status: 'pending', guessedEntityIds: [] },
    linguas: {
      status: 'pending',
      stage: 'primary',
      selectedPrimaryItems: [],
      foundPrimaryItems: [],
      primaryMistakes: 0,
      primaryWon: false,
      selectedPhraseLanguage: null,
      phraseWon: false,
    },
    economia: { status: 'pending', selectedIndex: null },
    populacao: {
      status: 'pending',
      stage: 'part1',
      part1SelectedIndex: null,
      part1Won: false,
      part2SelectedIndex: null,
      part2Won: false,
    },
    cidades: { status: 'pending', selectedIndex: null },
    tamanho: { status: 'pending', selectedIndex: null },
  };
}

export interface CreateDailySessionOptions {
  isArchiveReplay?: boolean;
  startedAtIso?: string;
  targetOverride?: Country | HistoricalTerritory;
  locale?: Locale;
}

export function createDailySession(
  date: string,
  mode: GameMode,
  options: CreateDailySessionOptions = {}
): DailyGameSession {
  if (!isValidDateKey(date)) {
    throw new Error(
      `Data inválida ao iniciar sessão diária: "${date}". Esperado AAAA-MM-DD válido.`
    );
  }

  const locale: Locale = options.locale ?? 'pt-BR';
  const nowIso = options.startedAtIso ?? new Date().toISOString();
  const target = options.targetOverride ?? getDailyTarget(date, mode);

  const specs =
    mode === 'modern'
      ? buildModernSpecs(date, target as Country, locale)
      : buildHistoricalSpecs(date, target as HistoricalTerritory, locale);

  return {
    schemaVersion: 1,
    date,
    mode,
    targetId: target.id,
    difficulty: target.difficulty,
    isArchiveReplay: Boolean(options.isArchiveReplay),
    startedAt: nowIso,
    completedPrimaryAt: null,
    updatedAt: nowIso,
    currentRoundId: 'pais',
    specs,
    rounds: createInitialRoundsState(),
  };
}

// ---------------- Regras de Desbloqueio e Transição das 14 Rodadas ----------------

export function isPrimaryRoundFinished(session: DailyGameSession): boolean {
  return session.rounds.pais.status !== 'pending';
}

export function isRoundUnlocked(
  session: DailyGameSession,
  roundId: DailyRoundId
): boolean {
  if (roundId === 'pais') return true;
  return isPrimaryRoundFinished(session);
}

function rejectAction(
  session: DailyGameSession,
  reasonPt: string
): RoundActionResult {
  return { accepted: false, reasonPt, session };
}

function resolveEntityForMode(
  mode: GameMode,
  entityId: string
): Country | HistoricalTerritory | undefined {
  return mode === 'modern'
    ? COUNTRY_BY_ID.get(entityId)
    : HISTORICAL_BY_ID.get(entityId);
}

export function submitPrimaryEntityGuess(
  session: DailyGameSession,
  guessedEntityId: string,
  nowIso: string = new Date().toISOString(),
  locale: Locale = 'pt-BR'
): RoundActionResult {
  const round = session.rounds.pais;
  if (round.status !== 'pending') {
    return rejectAction(session, 'A rodada principal já foi encerrada.');
  }

  const rawGuessed = resolveEntityForMode(session.mode, guessedEntityId);
  if (!rawGuessed) {
    return rejectAction(session, 'Território selecionado não encontrado.');
  }
  const guessed = getLocalizedEntity(rawGuessed, session.mode, locale);

  if (round.guesses.some((g) => g.entityId === guessed.id)) {
    return rejectAction(
      session,
      `Você já tentou ${guessed.namePt} nesta rodada.`
    );
  }

  const target = resolveEntityForMode(session.mode, session.targetId);
  const targetCentroid = target?.centroid ?? guessed.centroid;

  const isCorrect = guessed.id === session.targetId;
  const rawDistanceKm = isCorrect
    ? 0
    : haversineDistanceKm(guessed.centroid, targetCentroid);
  const proximityPercent = isCorrect
    ? 100
    : Math.min(99, calculateProximityPercent(rawDistanceKm));
  const rawArrow = getCardinalArrow(guessed.centroid, targetCentroid);
  const arrow: CardinalArrowInfo =
    locale === 'en'
      ? { ...rawArrow, labelPt: getCardinalLabel(rawArrow.direction, 'en') }
      : rawArrow;

  const nextGuesses: PrimaryGuessEntry[] = [
    ...round.guesses,
    {
      entityId: guessed.id,
      namePt: guessed.namePt,
      distanceKm: rawDistanceKm,
      proximityPercent,
      arrow,
      isCorrect,
    },
  ];

  let nextStatus: RoundStatus = 'pending';
  if (isCorrect) {
    nextStatus = 'won';
  } else if (nextGuesses.length >= session.specs.pais.maxAttempts) {
    nextStatus = 'lost';
  }

  return {
    accepted: true,
    session: {
      ...session,
      completedPrimaryAt:
        nextStatus !== 'pending' && !session.completedPrimaryAt
          ? nowIso
          : session.completedPrimaryAt,
      updatedAt: nowIso,
      rounds: {
        ...session.rounds,
        pais: {
          status: nextStatus,
          guesses: nextGuesses,
        },
      },
    },
  };
}

export function submitNeighborGuess(
  session: DailyGameSession,
  countryId: string,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  if (!isRoundUnlocked(session, 'vizinhos')) {
    return rejectAction(
      session,
      'Conclua a rodada principal antes de jogar as rodadas bônus.'
    );
  }
  const round = session.rounds.vizinhos;
  const spec = session.specs.vizinhos;
  if (round.status !== 'pending') {
    return rejectAction(session, 'Esta rodada já foi concluída.');
  }

  if (!COUNTRY_BY_ID.has(countryId)) {
    return rejectAction(session, 'País inválido.');
  }
  if (session.mode === 'modern' && countryId === session.targetId) {
    return rejectAction(
      session,
      'O próprio país do desafio não conta como vizinho.'
    );
  }
  if (
    spec.variant === 'island-nearest' &&
    !spec.optionCountryIds.includes(countryId)
  ) {
    return rejectAction(
      session,
      'Escolha uma das 4 opções disponíveis para esta rodada insular.'
    );
  }
  if (round.guessedCountryIds.includes(countryId)) {
    return rejectAction(session, 'Você já selecionou este país nesta rodada.');
  }

  const nextGuessed = [...round.guessedCountryIds, countryId];
  const isHit = spec.targetCountryIds.includes(countryId);
  const nextFound = isHit
    ? [...round.foundCountryIds, countryId]
    : round.foundCountryIds;
  const nextAttempts = round.attemptsUsed + 1;

  let nextStatus: RoundStatus = 'pending';
  if (nextFound.length >= spec.targetCountryIds.length) {
    nextStatus = 'won';
  } else if (nextAttempts >= spec.maxAttempts) {
    nextStatus = 'lost';
  }

  return {
    accepted: true,
    session: {
      ...session,
      updatedAt: nowIso,
      rounds: {
        ...session.rounds,
        vizinhos: {
          status: nextStatus,
          guessedCountryIds: nextGuessed,
          foundCountryIds: nextFound,
          attemptsUsed: nextAttempts,
        },
      },
    },
  };
}

export function submitCapitalNameGuess(
  session: DailyGameSession,
  capitalGuessText: string,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  if (!isRoundUnlocked(session, 'capital')) {
    return rejectAction(
      session,
      'Conclua a rodada principal antes de jogar as rodadas bônus.'
    );
  }
  const round = session.rounds.capital;
  const spec = session.specs.capital;
  if (round.status !== 'pending' || round.stage !== 'name') {
    return rejectAction(
      session,
      'A sub-etapa do nome da capital já foi encerrada.'
    );
  }

  const trimmed = capitalGuessText.trim();
  const normGuess = normalizeSearchText(trimmed);
  if (!normGuess) {
    return rejectAction(session, 'Digite ou escolha o nome de uma capital.');
  }
  if (round.nameGuesses.some((g) => normalizeSearchText(g) === normGuess)) {
    return rejectAction(session, 'Você já tentou essa capital.');
  }

  const nextGuesses = [...round.nameGuesses, trimmed];
  const isHit = normGuess === normalizeSearchText(spec.capitalNamePt);
  const finishedNameStage =
    isHit || nextGuesses.length >= spec.maxNameAttempts;

  return {
    accepted: true,
    session: {
      ...session,
      updatedAt: nowIso,
      rounds: {
        ...session.rounds,
        capital: {
          ...round,
          stage: finishedNameStage ? 'locate' : 'name',
          nameGuesses: nextGuesses,
          nameWon: isHit,
        },
      },
    },
  };
}

export function submitCapitalLocateGuess(
  session: DailyGameSession,
  pointId: string,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  if (!isRoundUnlocked(session, 'capital')) {
    return rejectAction(
      session,
      'Conclua a rodada principal antes de jogar as rodadas bônus.'
    );
  }
  const round = session.rounds.capital;
  const spec = session.specs.capital;
  if (round.status !== 'pending' || round.stage !== 'locate') {
    return rejectAction(
      session,
      'Conclua primeiro a sub-etapa 1. NOME para localizar a capital no mapa.'
    );
  }

  if (!spec.clickablePoints.some((pt) => pt.id === pointId)) {
    return rejectAction(session, 'Ponto selecionado inválido.');
  }
  if (round.clickedPointIds.includes(pointId)) {
    return rejectAction(session, 'Você já clicou neste ponto.');
  }

  const nextClicked = [...round.clickedPointIds, pointId];
  const isHit = pointId === 'capital';
  const finishedLocate =
    isHit || nextClicked.length >= spec.maxLocateAttempts;

  const nextStatus: RoundStatus = finishedLocate
    ? round.nameWon && isHit
      ? 'won'
      : 'lost'
    : 'pending';

  return {
    accepted: true,
    session: {
      ...session,
      updatedAt: nowIso,
      rounds: {
        ...session.rounds,
        capital: {
          ...round,
          status: nextStatus,
          stage: finishedLocate ? 'done' : 'locate',
          clickedPointIds: nextClicked,
          locateWon: isHit,
        },
      },
    },
  };
}

export function submitOrientationGuess(
  session: DailyGameSession,
  direction: CardinalDirection,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  if (!isRoundUnlocked(session, 'orientacao')) {
    return rejectAction(
      session,
      'Conclua a rodada principal antes de jogar as rodadas bônus.'
    );
  }
  const round = session.rounds.orientacao;
  const spec = session.specs.orientacao;
  if (round.status !== 'pending') {
    return rejectAction(session, 'Esta rodada já foi concluída.');
  }
  if (!CARDINAL_DIRECTIONS_ORDER.includes(direction)) {
    return rejectAction(session, 'Direção cardeal inválida.');
  }
  if (round.guessedDirections.includes(direction)) {
    return rejectAction(session, 'Você já tentou essa direção.');
  }

  const nextGuesses = [...round.guessedDirections, direction];
  const isHit = direction === spec.expectedDirection;
  const nextStatus: RoundStatus = isHit
    ? 'won'
    : nextGuesses.length >= spec.maxAttempts
      ? 'lost'
      : 'pending';

  return {
    accepted: true,
    session: {
      ...session,
      updatedAt: nowIso,
      rounds: {
        ...session.rounds,
        orientacao: {
          status: nextStatus,
          guessedDirections: nextGuesses,
        },
      },
    },
  };
}

function submitVisualQuizGuess(
  session: DailyGameSession,
  roundKey: 'bandeira' | 'marco' | 'emblema',
  entityId: string,
  nowIso: string
): RoundActionResult {
  if (!isRoundUnlocked(session, roundKey)) {
    return rejectAction(
      session,
      'Conclua a rodada principal antes de jogar as rodadas bônus.'
    );
  }
  const round = session.rounds[roundKey];
  const spec = session.specs[roundKey];
  if (round.status !== 'pending') {
    return rejectAction(session, 'Esta rodada já foi concluída.');
  }
  if (!spec.optionEntityIds.includes(entityId)) {
    return rejectAction(session, 'Opção fora da grade da rodada.');
  }
  if (round.guessedEntityIds.includes(entityId)) {
    return rejectAction(session, 'Você já selecionou esta opção.');
  }

  const nextGuesses = [...round.guessedEntityIds, entityId];
  const isHit = entityId === spec.correctEntityId;
  const nextStatus: RoundStatus = isHit
    ? 'won'
    : nextGuesses.length >= spec.maxAttempts
      ? 'lost'
      : 'pending';

  return {
    accepted: true,
    session: {
      ...session,
      updatedAt: nowIso,
      rounds: {
        ...session.rounds,
        [roundKey]: {
          status: nextStatus,
          guessedEntityIds: nextGuesses,
        },
      },
    },
  };
}

export function submitFlagGuess(
  session: DailyGameSession,
  entityId: string,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  return submitVisualQuizGuess(session, 'bandeira', entityId, nowIso);
}

export function submitLandmarkGuess(
  session: DailyGameSession,
  entityId: string,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  return submitVisualQuizGuess(session, 'marco', entityId, nowIso);
}

export function submitEmblemGuess(
  session: DailyGameSession,
  entityId: string,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  return submitVisualQuizGuess(session, 'emblema', entityId, nowIso);
}

export function submitTriviaGuess(
  session: DailyGameSession,
  optionIndex: 0 | 1 | 2 | 3,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  if (!isRoundUnlocked(session, 'trivia')) {
    return rejectAction(
      session,
      'Conclua a rodada principal antes de jogar as rodadas bônus.'
    );
  }
  const round = session.rounds.trivia;
  if (round.status !== 'pending' || round.currentLayerIndex >= 3) {
    return rejectAction(session, 'A rodada de Trivia já foi concluída.');
  }
  if (![0, 1, 2, 3].includes(optionIndex)) {
    return rejectAction(session, 'Alternativa de Trivia inválida.');
  }

  const layerKey = TRIVIA_LAYER_ORDER[round.currentLayerIndex];
  const question = session.specs.trivia.layers[layerKey];
  const isCorrect = optionIndex === question.correctIndex;
  const nextCorrectCount = round.correctCount + (isCorrect ? 1 : 0);
  const nextLayerIndex = round.currentLayerIndex + 1;
  const isDone = nextLayerIndex >= TRIVIA_LAYER_ORDER.length;

  return {
    accepted: true,
    session: {
      ...session,
      updatedAt: nowIso,
      rounds: {
        ...session.rounds,
        trivia: {
          status: isDone ? (nextCorrectCount >= 2 ? 'won' : 'lost') : 'pending',
          currentLayerIndex: nextLayerIndex,
          selectedIndices: {
            ...round.selectedIndices,
            [layerKey]: optionIndex,
          },
          layerResults: {
            ...round.layerResults,
            [layerKey]: isCorrect,
          },
          correctCount: nextCorrectCount,
        },
      },
    },
  };
}

export function submitLanguageOrRivalChoice(
  session: DailyGameSession,
  choiceText: string,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  if (!isRoundUnlocked(session, 'linguas')) {
    return rejectAction(
      session,
      'Conclua a rodada principal antes de jogar as rodadas bônus.'
    );
  }
  const round = session.rounds.linguas;
  const spec = session.specs.linguas;
  if (round.status !== 'pending' || round.stage !== 'primary') {
    return rejectAction(session, 'Esta sub-etapa já foi concluída.');
  }

  const normChoice = normalizeSearchText(choiceText);
  const matchedOption = spec.optionsPt.find(
    (opt) => normalizeSearchText(opt) === normChoice
  );
  if (!matchedOption) {
    return rejectAction(session, 'Opção inválida para esta rodada.');
  }
  if (
    round.selectedPrimaryItems.some(
      (sel) => normalizeSearchText(sel) === normChoice
    )
  ) {
    return rejectAction(session, 'Você já selecionou esta opção.');
  }

  const isTarget = spec.targetItems.some(
    (t) => normalizeSearchText(t) === normChoice
  );
  const nextSelected = [...round.selectedPrimaryItems, matchedOption];
  const nextFound = isTarget
    ? [...round.foundPrimaryItems, matchedOption]
    : round.foundPrimaryItems;
  const nextMistakes = round.primaryMistakes + (isTarget ? 0 : 1);

  const wonPrimary = nextFound.length >= spec.targetItems.length;
  const failedPrimary = nextMistakes > spec.maxPrimaryMistakes;
  const primaryEnded = wonPrimary || failedPrimary;

  if (!primaryEnded) {
    return {
      accepted: true,
      session: {
        ...session,
        updatedAt: nowIso,
        rounds: {
          ...session.rounds,
          linguas: {
            ...round,
            selectedPrimaryItems: nextSelected,
            foundPrimaryItems: nextFound,
            primaryMistakes: nextMistakes,
          },
        },
      },
    };
  }

  const hasPhraseStage = spec.variant === 'modern-languages';
  return {
    accepted: true,
    session: {
      ...session,
      updatedAt: nowIso,
      rounds: {
        ...session.rounds,
        linguas: {
          ...round,
          status: hasPhraseStage ? 'pending' : wonPrimary ? 'won' : 'lost',
          stage: hasPhraseStage ? 'phrase' : 'done',
          selectedPrimaryItems: nextSelected,
          foundPrimaryItems: nextFound,
          primaryMistakes: nextMistakes,
          primaryWon: wonPrimary,
        },
      },
    },
  };
}

export function submitPhraseLanguageGuess(
  session: DailyGameSession,
  languageText: string,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  if (!isRoundUnlocked(session, 'linguas')) {
    return rejectAction(
      session,
      'Conclua a rodada principal antes de jogar as rodadas bônus.'
    );
  }
  const round = session.rounds.linguas;
  const spec = session.specs.linguas;
  if (
    spec.variant !== 'modern-languages' ||
    round.status !== 'pending' ||
    round.stage !== 'phrase'
  ) {
    return rejectAction(
      session,
      'A sub-etapa de identificação da frase não está ativa.'
    );
  }

  const normLang = normalizeSearchText(languageText);
  const matched = spec.phraseOptionsPt?.find(
    (opt) => normalizeSearchText(opt) === normLang
  );
  if (!matched) {
    return rejectAction(session, 'Idioma inválido nas alternativas da frase.');
  }

  const phraseWon =
    normLang === normalizeSearchText(spec.phraseTargetLanguage ?? '');

  return {
    accepted: true,
    session: {
      ...session,
      updatedAt: nowIso,
      rounds: {
        ...session.rounds,
        linguas: {
          ...round,
          status: round.primaryWon && phraseWon ? 'won' : 'lost',
          stage: 'done',
          selectedPhraseLanguage: matched,
          phraseWon,
        },
      },
    },
  };
}

function submitSingleChoiceGuess(
  session: DailyGameSession,
  roundKey: 'economia' | 'cidades' | 'tamanho',
  optionIndex: 0 | 1 | 2 | 3,
  nowIso: string
): RoundActionResult {
  if (!isRoundUnlocked(session, roundKey)) {
    return rejectAction(
      session,
      'Conclua a rodada principal antes de jogar as rodadas bônus.'
    );
  }
  const round = session.rounds[roundKey];
  if (round.status !== 'pending') {
    return rejectAction(session, 'Esta rodada já foi concluída.');
  }
  if (![0, 1, 2, 3].includes(optionIndex)) {
    return rejectAction(session, 'Índice de alternativa inválido.');
  }

  const isCorrect = optionIndex === session.specs[roundKey].correctIndex;
  return {
    accepted: true,
    session: {
      ...session,
      updatedAt: nowIso,
      rounds: {
        ...session.rounds,
        [roundKey]: {
          status: isCorrect ? 'won' : 'lost',
          selectedIndex: optionIndex,
        },
      },
    },
  };
}

export function submitEconomyOrGovGuess(
  session: DailyGameSession,
  optionIndex: 0 | 1 | 2 | 3,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  return submitSingleChoiceGuess(session, 'economia', optionIndex, nowIso);
}

export function submitPopulousCityGuess(
  session: DailyGameSession,
  optionIndex: 0 | 1 | 2 | 3,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  return submitSingleChoiceGuess(session, 'cidades', optionIndex, nowIso);
}

export function submitTerritorySizeGuess(
  session: DailyGameSession,
  optionIndex: 0 | 1 | 2 | 3,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  return submitSingleChoiceGuess(session, 'tamanho', optionIndex, nowIso);
}

export function submitPopulationOrPeriodGuess(
  session: DailyGameSession,
  optionIndex: 0 | 1 | 2 | 3,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  if (!isRoundUnlocked(session, 'populacao')) {
    return rejectAction(
      session,
      'Conclua a rodada principal antes de jogar as rodadas bônus.'
    );
  }
  const round = session.rounds.populacao;
  if (round.status !== 'pending' || round.stage !== 'part1') {
    return rejectAction(session, 'A primeira etapa desta rodada já foi respondida.');
  }
  if (![0, 1, 2, 3].includes(optionIndex)) {
    return rejectAction(session, 'Alternativa inválida.');
  }

  const part1Won = optionIndex === session.specs.populacao.part1.correctIndex;
  return {
    accepted: true,
    session: {
      ...session,
      updatedAt: nowIso,
      rounds: {
        ...session.rounds,
        populacao: {
          ...round,
          stage: 'part2',
          part1SelectedIndex: optionIndex,
          part1Won,
        },
      },
    },
  };
}

export function submitCurrencyGuess(
  session: DailyGameSession,
  optionIndex: 0 | 1 | 2 | 3,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  if (!isRoundUnlocked(session, 'populacao')) {
    return rejectAction(
      session,
      'Conclua a rodada principal antes de jogar as rodadas bônus.'
    );
  }
  const round = session.rounds.populacao;
  if (round.status !== 'pending' || round.stage !== 'part2') {
    return rejectAction(session, 'Responda primeiro a etapa anterior desta rodada.');
  }
  if (![0, 1, 2, 3].includes(optionIndex)) {
    return rejectAction(session, 'Alternativa inválida.');
  }

  const part2Won = optionIndex === session.specs.populacao.part2.correctIndex;
  return {
    accepted: true,
    session: {
      ...session,
      updatedAt: nowIso,
      rounds: {
        ...session.rounds,
        populacao: {
          ...round,
          status: round.part1Won && part2Won ? 'won' : 'lost',
          stage: 'done',
          part2SelectedIndex: optionIndex,
          part2Won,
        },
      },
    },
  };
}

function hasAnyAttemptInBonusRound(
  session: DailyGameSession,
  roundId: Exclude<PlayableDailyRoundId, 'pais'>
): boolean {
  switch (roundId) {
    case 'vizinhos':
      return session.rounds.vizinhos.attemptsUsed > 0;
    case 'capital':
      return (
        session.rounds.capital.nameGuesses.length > 0 ||
        session.rounds.capital.clickedPointIds.length > 0
      );
    case 'orientacao':
      return session.rounds.orientacao.guessedDirections.length > 0;
    case 'bandeira':
      return session.rounds.bandeira.guessedEntityIds.length > 0;
    case 'trivia':
      return session.rounds.trivia.currentLayerIndex > 0;
    case 'marco':
      return session.rounds.marco.guessedEntityIds.length > 0;
    case 'emblema':
      return session.rounds.emblema.guessedEntityIds.length > 0;
    case 'linguas':
      return (
        session.rounds.linguas.selectedPrimaryItems.length > 0 ||
        session.rounds.linguas.selectedPhraseLanguage !== null
      );
    case 'economia':
      return session.rounds.economia.selectedIndex !== null;
    case 'populacao':
      return session.rounds.populacao.part1SelectedIndex !== null;
    case 'cidades':
      return session.rounds.cidades.selectedIndex !== null;
    case 'tamanho':
      return session.rounds.tamanho.selectedIndex !== null;
  }
}

/**
 * Desiste ou pula a rodada informada (ou `session.currentRoundId`).
 * - Na Rodada 1 (`pais`), marca sempre `'lost'` (`guessesCount = 'fail'`), desbloqueando as rodadas bônus.
 * - Nas rodadas bônus (`2..13`), marca `'skipped'` se nenhuma tentativa foi feita ainda ou `'lost'` se já houve tentativa parcial.
 */
export function giveUpRound(
  session: DailyGameSession,
  roundId: PlayableDailyRoundId = session.currentRoundId === 'resumo'
    ? 'pais'
    : session.currentRoundId,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  if (!isRoundUnlocked(session, roundId)) {
    return rejectAction(
      session,
      'Conclua a rodada principal antes de alterar rodadas bônus.'
    );
  }
  const currentStatus = session.rounds[roundId].status;
  if (currentStatus !== 'pending') {
    return rejectAction(session, 'Esta rodada já foi encerrada.');
  }

  if (roundId === 'pais') {
    return {
      accepted: true,
      session: {
        ...session,
        completedPrimaryAt: session.completedPrimaryAt ?? nowIso,
        updatedAt: nowIso,
        rounds: {
          ...session.rounds,
          pais: {
            ...session.rounds.pais,
            status: 'lost',
          },
        },
      },
    };
  }

  const endStatus: RoundStatus = hasAnyAttemptInBonusRound(session, roundId)
    ? 'lost'
    : 'skipped';

  return {
    accepted: true,
    session: {
      ...session,
      updatedAt: nowIso,
      rounds: {
        ...session.rounds,
        [roundId]: {
          ...session.rounds[roundId],
          status: endStatus,
        },
      },
    },
  };
}

export function goToRound(
  session: DailyGameSession,
  roundId: DailyRoundId,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  if (!DAILY_ROUND_ORDER.includes(roundId)) {
    return rejectAction(session, 'Rodada inexistente.');
  }
  if (!isRoundUnlocked(session, roundId)) {
    return rejectAction(
      session,
      'Conclua a Rodada 1 antes de navegar para as rodadas bônus.'
    );
  }
  return {
    accepted: true,
    session: {
      ...session,
      updatedAt: nowIso,
      currentRoundId: roundId,
    },
  };
}

export function advanceToNextRound(
  session: DailyGameSession,
  nowIso: string = new Date().toISOString()
): RoundActionResult {
  const idx = DAILY_ROUND_ORDER.indexOf(session.currentRoundId);
  if (idx < 0 || idx >= DAILY_ROUND_ORDER.length - 1) {
    return rejectAction(session, 'Você já está no Resumo Final.');
  }
  const nextRound = DAILY_ROUND_ORDER[idx + 1];
  return goToRound(session, nextRound, nowIso);
}

// ---------------- Pontuação de XP, Domínio (6 Dimensões) e DailyRecord ----------------

const PRIMARY_XP_BY_GUESS: Record<1 | 2 | 3 | 4 | 5 | 6, number> = {
  1: 120, // 100 base + 20 bônus Strike
  2: 90,
  3: 75,
  4: 60,
  5: 45,
  6: 30,
};

const DIFFICULTY_MULTIPLIER: Record<Difficulty, number> = {
  facil: 1.0,
  medio: 1.1,
  dificil: 1.2,
};

export function calculateDailySessionXp(session: DailyGameSession): number {
  let rawXp = 0;

  // Rodada 1
  if (session.rounds.pais.status === 'won') {
    const count = Math.min(
      6,
      Math.max(1, session.rounds.pais.guesses.length)
    ) as 1 | 2 | 3 | 4 | 5 | 6;
    rawXp += PRIMARY_XP_BY_GUESS[count];
  }

  // Rodadas simples de 25 XP em caso de vitória
  const standardBonusKeys: Array<
    'vizinhos' | 'orientacao' | 'bandeira' | 'marco' | 'emblema' | 'economia' | 'cidades' | 'tamanho'
  > = [
    'vizinhos',
    'orientacao',
    'bandeira',
    'marco',
    'emblema',
    'economia',
    'cidades',
    'tamanho',
  ];
  for (const key of standardBonusKeys) {
    if (session.rounds[key].status === 'won') {
      rawXp += 25;
    }
  }

  // Capital (25 XP completa, 12 XP parcial)
  const cap = session.rounds.capital;
  if (cap.status === 'won') {
    rawXp += 25;
  } else if (cap.status === 'lost' && (cap.nameWon || cap.locateWon)) {
    rawXp += 12;
  }

  // Trivia (10 XP por camada acertada, até 30 XP)
  const triv = session.rounds.trivia;
  if (triv.status === 'won' || triv.status === 'lost') {
    rawXp += triv.correctCount * 10;
  }

  // Línguas / Rivais (25 XP completa, 12 XP parcial em 2 sub-etapas no moderno)
  const lang = session.rounds.linguas;
  if (lang.status === 'won') {
    rawXp += 25;
  } else if (
    lang.status === 'lost' &&
    session.specs.linguas.variant === 'modern-languages' &&
    (lang.primaryWon || lang.phraseWon)
  ) {
    rawXp += 12;
  }

  // População / Período & Moeda (25 XP completa, 12 XP parcial)
  const pop = session.rounds.populacao;
  if (pop.status === 'won') {
    rawXp += 25;
  } else if (pop.status === 'lost' && (pop.part1Won || pop.part2Won)) {
    rawXp += 12;
  }

  const scaled = rawXp * DIFFICULTY_MULTIPLIER[session.difficulty];
  const archiveAdjusted = session.isArchiveReplay ? scaled * 0.5 : scaled;
  return Math.max(0, Math.round(archiveAdjusted));
}

export function calculateSessionKnowledgeScores(
  session: DailyGameSession
): Partial<Record<KnowledgeDimension, number>> {
  const scores: Partial<Record<KnowledgeDimension, number>> = {};

  // 1. Silhueta (+ bônus espacial de orientação/tamanho quando jogados)
  const pais = session.rounds.pais;
  if (pais.status === 'won' || pais.status === 'lost') {
    const baseByGuesses = [100, 90, 80, 70, 60, 50];
    const baseScore =
      pais.status === 'won'
        ? baseByGuesses[Math.min(5, Math.max(0, pais.guesses.length - 1))]
        : 15;

    const spatialExtras: number[] = [];
    if (
      session.rounds.orientacao.status === 'won' ||
      session.rounds.orientacao.status === 'lost'
    ) {
      spatialExtras.push(
        session.rounds.orientacao.status === 'won'
          ? session.rounds.orientacao.guessedDirections.length === 1
            ? 100
            : 75
          : 15
      );
    }
    if (
      session.rounds.tamanho.status === 'won' ||
      session.rounds.tamanho.status === 'lost'
    ) {
      spatialExtras.push(session.rounds.tamanho.status === 'won' ? 100 : 20);
    }

    if (spatialExtras.length === 0) {
      scores.silhouette = baseScore;
    } else {
      const extraAvg =
        spatialExtras.reduce((a, b) => a + b, 0) / spatialExtras.length;
      scores.silhouette = Math.round(baseScore * 0.75 + extraAvg * 0.25);
    }
  }

  // 2. Bandeira
  const flag = session.rounds.bandeira;
  if (flag.status === 'won' || flag.status === 'lost') {
    scores.flag =
      flag.status === 'won'
        ? flag.guessedEntityIds.length === 1
          ? 100
          : 70
        : 15;
  }

  // 3. Emblema
  const emblem = session.rounds.emblema;
  if (emblem.status === 'won' || emblem.status === 'lost') {
    scores.emblem =
      emblem.status === 'won'
        ? emblem.guessedEntityIds.length === 1
          ? 100
          : 70
        : 15;
  }

  // 4. Capital
  const cap = session.rounds.capital;
  if (cap.status === 'won' || cap.status === 'lost') {
    const namePts = cap.nameWon
      ? [50, 40, 30][Math.min(2, Math.max(0, cap.nameGuesses.length - 1))]
      : 5;
    const locPts = cap.locateWon
      ? cap.clickedPointIds.length === 1
        ? 50
        : 35
      : 5;
    scores.capital = namePts + locPts;
  }

  // 5. Vizinhos ou Sucessores
  const viz = session.rounds.vizinhos;
  if (viz.status === 'won' || viz.status === 'lost') {
    if (session.specs.vizinhos.variant === 'island-nearest') {
      scores.neighborsOrSuccessors =
        viz.status === 'won' ? (viz.attemptsUsed === 1 ? 100 : 75) : 15;
    } else {
      const total = Math.max(1, session.specs.vizinhos.targetCountryIds.length);
      const ratio = viz.foundCountryIds.length / total;
      scores.neighborsOrSuccessors = Math.max(
        viz.status === 'lost' && viz.foundCountryIds.length === 0 ? 15 : 0,
        Math.round(ratio * 100)
      );
    }
  }

  // 6. Fatos (média das rodadas factuais/culturais efetivamente jogadas)
  const factSamples: number[] = [];
  const triv = session.rounds.trivia;
  if (triv.status === 'won' || triv.status === 'lost') {
    factSamples.push(Math.round((triv.correctCount / 3) * 100));
  }
  const marco = session.rounds.marco;
  if (marco.status === 'won' || marco.status === 'lost') {
    factSamples.push(
      marco.status === 'won'
        ? marco.guessedEntityIds.length === 1
          ? 100
          : 70
        : 15
    );
  }
  const lang = session.rounds.linguas;
  if (lang.status === 'won' || lang.status === 'lost') {
    if (session.specs.linguas.variant === 'modern-languages') {
      factSamples.push(
        (lang.primaryWon ? 50 : 10) + (lang.phraseWon ? 50 : 10)
      );
    } else {
      factSamples.push(lang.primaryWon ? 100 : 15);
    }
  }
  for (const k of ['economia', 'cidades'] as const) {
    const r = session.rounds[k];
    if (r.status === 'won' || r.status === 'lost') {
      factSamples.push(r.status === 'won' ? 100 : 15);
    }
  }
  const pop = session.rounds.populacao;
  if (pop.status === 'won' || pop.status === 'lost') {
    factSamples.push((pop.part1Won ? 50 : 10) + (pop.part2Won ? 50 : 10));
  }

  if (factSamples.length > 0) {
    scores.facts = Math.round(
      factSamples.reduce((a, b) => a + b, 0) / factSamples.length
    );
  }

  return scores;
}

export function extractRoundsStatusMap(
  session: DailyGameSession
): Record<PlayableDailyRoundId, RoundStatus> {
  return {
    pais: session.rounds.pais.status,
    vizinhos: session.rounds.vizinhos.status,
    capital: session.rounds.capital.status,
    orientacao: session.rounds.orientacao.status,
    bandeira: session.rounds.bandeira.status,
    trivia: session.rounds.trivia.status,
    marco: session.rounds.marco.status,
    emblema: session.rounds.emblema.status,
    linguas: session.rounds.linguas.status,
    economia: session.rounds.economia.status,
    populacao: session.rounds.populacao.status,
    cidades: session.rounds.cidades.status,
    tamanho: session.rounds.tamanho.status,
  };
}

export function buildDailyRecordFromSession(
  session: DailyGameSession,
  playedAtIso: string = session.updatedAt
): DailyRecord {
  const pais = session.rounds.pais;
  const won = pais.status === 'won';
  const guessesCount: GuessesCount = won
    ? (Math.min(6, Math.max(1, pais.guesses.length)) as 1 | 2 | 3 | 4 | 5 | 6)
    : 'fail';
  const firstTryStrike = won && guessesCount === 1;

  const bestDistanceKm =
    pais.guesses.length > 0
      ? Math.min(...pais.guesses.map((g) => g.distanceKm))
      : 20_000;

  const startMs = Date.parse(session.startedAt);
  const endMs = Date.parse(playedAtIso);
  const durationSec =
    Number.isFinite(startMs) && Number.isFinite(endMs) && endMs >= startMs
      ? Math.min(864_000, Math.round((endMs - startMs) / 1000))
      : 0;

  return {
    date: session.date,
    mode: session.mode,
    entityId: session.targetId,
    won,
    guessesCount,
    firstTryStrike,
    bestDistanceKm,
    roundsStatus: extractRoundsStatusMap(session),
    durationSec,
    xpEarned: calculateDailySessionXp(session),
    isArchiveReplay: session.isArchiveReplay,
    playedAt: playedAtIso,
  };
}

/**
 * Sincroniza de forma idempotente o progresso da sessão diária com `useGameStore`
 * (`chronomundi:store:v1`) e salva a sessão parcial em `chronomundi:daily-session:v1`.
 * Se a Rodada 1 ainda estiver `'pending'`, apenas persiste a sessão parcial em `localStorage`.
 */
export function syncDailySessionToStore(
  session: DailyGameSession,
  nowIso: string = session.updatedAt
): {
  session: DailyGameSession;
  recorded: boolean;
  record?: DailyRecord;
} {
  let workingSession = session;

  if (!isPrimaryRoundFinished(workingSession)) {
    saveDailySessionToStorage(workingSession);
    return { session: workingSession, recorded: false };
  }

  if (workingSession.initialKnowledgeSnapshot === undefined) {
    const existingEntry = getGameStoreState().knowledgeById[workingSession.targetId];
    workingSession = {
      ...workingSession,
      initialKnowledgeSnapshot: existingEntry
        ? {
            silhouette: existingEntry.silhouette,
            flag: existingEntry.flag,
            emblem: existingEntry.emblem,
            capital: existingEntry.capital,
            neighborsOrSuccessors: existingEntry.neighborsOrSuccessors,
            facts: existingEntry.facts,
            needsReview: existingEntry.needsReview,
          }
        : null,
    };
  }

  const record = buildDailyRecordFromSession(workingSession, nowIso);
  recordDailyGame(record);

  const sessionDimScores = calculateSessionKnowledgeScores(workingSession);
  const nextKnowledge = computeProgressiveKnowledgeUpdate(
    workingSession.initialKnowledgeSnapshot,
    sessionDimScores,
    record.won
  );
  updateEntityKnowledge(workingSession.targetId, nextKnowledge);

  saveDailySessionToStorage(workingSession);
  return { session: workingSession, recorded: true, record };
}

const DAILY_SHARE_URL = 'https://chronomundi.vercel.app';

export function formatDailyShareText(
  session: DailyGameSession,
  locale: Locale = 'pt-BR'
): string {
  const modeLabel =
    locale === 'en'
      ? session.mode === 'modern'
        ? 'Modern World'
        : 'Historical Mode'
      : session.mode === 'modern'
        ? 'Mundo Atual'
        : 'Modo Histórico';
  const replayTag = session.isArchiveReplay
    ? locale === 'en'
      ? ' [Archive]'
      : ' [Arquivo]'
    : '';
  const pais = session.rounds.pais;
  const attemptsLabel =
    pais.status === 'won'
      ? `${pais.guesses.length}/6 ${pais.guesses.length === 1 ? '⚡' : '🎯'}`
      : 'X/6';

  const bonusIds = PLAYABLE_ROUND_IDS.slice(1);
  const emojiRow = bonusIds
    .map((id) => {
      const st = session.rounds[id].status;
      if (st === 'won') return '🟢';
      if (st === 'lost') return '🔴';
      return '⚪';
    })
    .join('');

  const xp = calculateDailySessionXp(session);

  const lines =
    locale === 'en'
      ? [
          `ChronoMundi — ${modeLabel} (${session.date})${replayTag}`,
          `Territory: ${attemptsLabel}`,
          `Bonus: ${emojiRow}`,
          `+${formatNumber(xp, 'en')} XP`,
        ]
      : [
          `ChronoMundi — ${modeLabel} (${session.date})${replayTag}`,
          `Território: ${attemptsLabel}`,
          `Bônus: ${emojiRow}`,
          `+${formatNumber(xp, 'pt-BR')} XP`,
        ];

  if (!lines.includes(DAILY_SHARE_URL)) {
    lines.push(DAILY_SHARE_URL);
  }

  return lines.join('\n');
}

export function formatDailyShareTextPt(
  session: DailyGameSession,
  locale: Locale = 'pt-BR'
): string {
  return formatDailyShareText(session, locale);
}

// ---------------- Persistência Isolada da Sessão Parcial em localStorage ----------------

type StoredSessionsDictionary = Record<string, DailyGameSession>;

function makeSessionStorageKey(date: string, mode: GameMode): string {
  return `${date}:${mode}`;
}

function isValidStoredSession(
  val: unknown,
  expectedDate: string,
  expectedMode: GameMode
): val is DailyGameSession {
  if (typeof val !== 'object' || val === null || Array.isArray(val)) {
    return false;
  }
  const obj = val as Record<string, unknown>;
  if (obj.schemaVersion !== 1) return false;
  if (obj.date !== expectedDate || obj.mode !== expectedMode) return false;
  if (typeof obj.targetId !== 'string' || !obj.targetId) return false;
  if (
    typeof obj.currentRoundId !== 'string' ||
    !DAILY_ROUND_ORDER.includes(obj.currentRoundId as DailyRoundId)
  ) {
    return false;
  }
  if (
    typeof obj.rounds !== 'object' ||
    obj.rounds === null ||
    typeof obj.specs !== 'object' ||
    obj.specs === null
  ) {
    return false;
  }
  const roundsObj = obj.rounds as Record<string, { status?: unknown }>;
  return PLAYABLE_ROUND_IDS.every(
    (id) =>
      roundsObj[id] &&
      typeof roundsObj[id] === 'object' &&
      ['won', 'lost', 'skipped', 'pending'].includes(
        String(roundsObj[id].status)
      )
  );
}

function readAllStoredSessions(): StoredSessionsDictionary {
  if (typeof window === 'undefined' || !window.localStorage) {
    return {};
  }
  try {
    let raw = window.localStorage.getItem(DAILY_SESSION_STORAGE_KEY);
    let migratedFromLegacy = false;
    if (!raw) {
      raw = window.localStorage.getItem(LEGACY_DAILY_SESSION_STORAGE_KEY);
      migratedFromLegacy = Boolean(raw);
    }
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return {};
    }
    if (migratedFromLegacy) {
      try {
        window.localStorage.setItem(DAILY_SESSION_STORAGE_KEY, JSON.stringify(parsed));
      } catch {
        // Ignora erro de quota durante migração
      }
    }
    return parsed as StoredSessionsDictionary;
  } catch {
    return {};
  }
}

export function loadDailySessionFromStorage(
  date: string,
  mode: GameMode
): DailyGameSession | null {
  if (!isValidDateKey(date)) return null;
  const dict = readAllStoredSessions();
  const key = makeSessionStorageKey(date, mode);
  const candidate = dict[key];
  if (!isValidStoredSession(candidate, date, mode)) {
    return null;
  }
  // Garante que o alvo armazenado ainda coincide com a semente determinística da data
  const expectedTarget = getDailyTarget(date, mode);
  if (candidate.targetId !== expectedTarget.id) {
    return null;
  }
  return structuredClone(candidate);
}

export function saveDailySessionToStorage(session: DailyGameSession): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const dict = readAllStoredSessions();
    const key = makeSessionStorageKey(session.date, session.mode);
    dict[key] = structuredClone(session);

    const entries = Object.entries(dict);
    if (entries.length > MAX_STORED_SESSIONS) {
      entries.sort((a, b) =>
        String(b[1]?.updatedAt ?? '').localeCompare(String(a[1]?.updatedAt ?? ''))
      );
      const trimmed: StoredSessionsDictionary = {};
      for (const [k, v] of entries.slice(0, MAX_STORED_SESSIONS)) {
        trimmed[k] = v;
      }
      window.localStorage.setItem(
        DAILY_SESSION_STORAGE_KEY,
        JSON.stringify(trimmed)
      );
      return;
    }

    window.localStorage.setItem(
      DAILY_SESSION_STORAGE_KEY,
      JSON.stringify(dict)
    );
  } catch {
    // Mantém operação em memória caso quota do navegador esteja indisponível
  }
}

export function localizeDailySession(
  session: DailyGameSession,
  locale: Locale = 'pt-BR'
): DailyGameSession {
  const target = resolveEntityForMode(session.mode, session.targetId);
  if (!target) return session;

  const localizedSpecs =
    session.mode === 'modern'
      ? buildModernSpecs(session.date, target as Country, locale)
      : buildHistoricalSpecs(
          session.date,
          target as HistoricalTerritory,
          locale
        );

  const localizedGuesses = session.rounds.pais.guesses.map((g) => {
    const raw = resolveEntityForMode(session.mode, g.entityId);
    const localizedName = raw
      ? getLocalizedEntity(raw, session.mode, locale).namePt
      : g.namePt;
    return {
      ...g,
      namePt: localizedName,
      arrow: {
        ...g.arrow,
        labelPt: getCardinalLabel(g.arrow.direction, locale),
      },
    };
  });

  return {
    ...session,
    specs: localizedSpecs,
    rounds: {
      ...session.rounds,
      pais: {
        ...session.rounds.pais,
        guesses: localizedGuesses,
      },
    },
  };
}

export function getOrCreateDailySession(
  date: string,
  mode: GameMode,
  options: Omit<CreateDailySessionOptions, 'targetOverride'> = {}
): DailyGameSession {
  const locale: Locale = options.locale ?? 'pt-BR';
  const loaded = loadDailySessionFromStorage(date, mode);
  if (loaded) return localizeDailySession(loaded, locale);
  const fresh = createDailySession(date, mode, options);
  saveDailySessionToStorage(fresh);
  return fresh;
}

export function clearDailySessionsFromStorage(): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.removeItem(DAILY_SESSION_STORAGE_KEY);
  } catch {
    // Ignora falhas de acesso ao storage
  }
}
