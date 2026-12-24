export type Locale = 'pt-BR' | 'en';

export type Continent =
  | 'América do Norte'
  | 'América do Sul'
  | 'Europa'
  | 'África'
  | 'Ásia'
  | 'Oceania';

export type Difficulty = 'facil' | 'medio' | 'dificil';

export type HistoricalEra =
  | 'Antiguidade'
  | 'Idade Média'
  | 'Era Moderna'
  | 'Século XIX'
  | 'Século XX';

export type GameMode = 'modern' | 'historical';

/** Coordenada geográfica [latitude, longitude] em graus decimais */
export type LatLngTuple = [number, number];

export interface CurrencyInfo {
  namePt: string;
  code: string;
  symbol: string;
}

export interface SamplePhrase {
  text: string;
  translationPt: string;
  language: string;
}

export interface LandmarkInfo {
  namePt: string;
  descriptionPt: string;
  imageUrl: string;
}

export interface TriviaQuestion {
  questionPt: string;
  optionsPt: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface TriviaLayers {
  facts: TriviaQuestion;
  general: TriviaQuestion;
  history: TriviaQuestion;
}

export interface Country {
  id: string; // ISO-3 (ex.: "BRA")
  iso2: string; // ISO-2 (ex.: "BR")
  numericId: string; // ID numérico compatível com world-atlas (ex.: "076")
  namePt: string;
  aliases: string[];
  continent: Continent;
  difficulty: Difficulty;
  centroid: LatLngTuple;
  neighbors: string[]; // IDs ISO-3 de vizinhos terrestres ou marítimos próximos
  capital: string;
  capitalCoords: LatLngTuple;
  distractorPoints: [LatLngTuple, LatLngTuple, LatLngTuple];
  areaKm2: number;
  topCities: string[]; // 1º item é obrigatoriamente a cidade mais populosa
  population: number;
  currency: CurrencyInfo;
  gdpPerCapita: number;
  flagUrl: string;
  emblemUrl: string;
  emblemDescription: string;
  fallbackColors: [string, string];
  topLanguages: string[];
  samplePhrase: SamplePhrase;
  landmark: LandmarkInfo;
  trivia: TriviaLayers;
}

export interface GovernmentAndCurrency {
  governmentPt: string;
  currencyPt: string;
}

export interface HistoricalTerritory {
  id: string;
  namePt: string;
  aliases: string[];
  era: HistoricalEra;
  startYear: number; // Negativo para a.C.
  endYear: number; // Negativo para a.C.
  difficulty: Difficulty;
  centroid: LatLngTuple;
  capital: string;
  capitalCoords: LatLngTuple;
  distractorPoints: [LatLngTuple, LatLngTuple, LatLngTuple];
  flagPath: string; // Ex.: "/flags/historical/imperio-romano.svg"
  emblemPath: string; // Ex.: "/emblems/historical/imperio-romano.svg"
  emblemDescription: string;
  fallbackColors: [string, string];
  successorCountryIds: string[]; // IDs ISO-3 correspondentes em countries.json
  customGeoJsonPath?: string; // Ex.: "/geo/historical/imperio-romano.geo.json"
  historicalRivals: string[];
  governmentAndCurrency: GovernmentAndCurrency;
  landmark: LandmarkInfo;
  trivia: TriviaLayers;
}

export type CardinalDirection =
  | 'N'
  | 'NE'
  | 'E'
  | 'SE'
  | 'S'
  | 'SW'
  | 'W'
  | 'NW';

export interface CardinalArrowInfo {
  direction: CardinalDirection;
  arrow: '⬆️' | '↗️' | '➡️' | '↘️' | '⬇️' | '↙️' | '⬅️' | '↖️';
  labelPt: string;
  bearingDeg: number;
}

export type KnowledgeDimension =
  | 'silhouette'
  | 'flag'
  | 'emblem'
  | 'capital'
  | 'neighborsOrSuccessors'
  | 'facts';

export interface EntityKnowledge {
  silhouette: number; // 0 a 100
  flag: number; // 0 a 100
  emblem: number; // 0 a 100
  capital: number; // 0 a 100
  neighborsOrSuccessors: number; // 0 a 100
  facts: number; // 0 a 100
  needsReview: boolean;
  updatedAt: string; // ISO timestamp
}

export type RoundStatus = 'won' | 'lost' | 'skipped' | 'pending';

export type GuessesCount = 1 | 2 | 3 | 4 | 5 | 6 | 'fail';

export interface DailyRecord {
  date: string; // YYYY-MM-DD
  mode: GameMode;
  entityId: string;
  won: boolean;
  guessesCount: GuessesCount;
  firstTryStrike: boolean;
  bestDistanceKm: number;
  roundsStatus: Record<string, RoundStatus>;
  durationSec: number;
  xpEarned: number;
  isArchiveReplay: boolean;
  playedAt: string; // ISO timestamp
}

export interface DailyModeRecords {
  modern?: DailyRecord;
  historical?: DailyRecord;
}

export interface ModeStreak {
  current: number;
  max: number;
  lastWinDate: string | null; // YYYY-MM-DD
}

export interface StreakState {
  modern: ModeStreak;
  historical: ModeStreak;
}

export interface GameStoreState {
  xp: number;
  streak: StreakState;
  knowledgeById: Record<string, EntityKnowledge>;
  dailyRecords: Record<string, DailyModeRecords>; // Indexado por YYYY-MM-DD
  locale?: Locale;
}

export interface ChronoMundiBackup {
  app: 'ChronoMundi' | 'ChronoWorldle';
  schemaVersion: 1;
  exportedAt: string;
  data: GameStoreState;
}

export interface ClickablePoint {
  id: string;
  coords: LatLngTuple;
  label?: string;
  state?: 'default' | 'selected' | 'correct' | 'wrong';
}

export type PlayableDailyRoundId =
  | 'pais'
  | 'vizinhos'
  | 'capital'
  | 'orientacao'
  | 'bandeira'
  | 'trivia'
  | 'marco'
  | 'emblema'
  | 'linguas'
  | 'economia'
  | 'populacao'
  | 'cidades'
  | 'tamanho';

export type DailyRoundId = PlayableDailyRoundId | 'resumo';

export interface PlayerLevelInfo {
  level: number;
  titlePt: string;
  totalXp: number;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
}

export type PracticeSubjectId =
  | 'name'
  | 'silhouette'
  | 'flag'
  | 'emblem'
  | 'capital'
  | 'language'
  | 'population'
  | 'currency'
  | 'topCity'
  | 'neighborsOrSuccessors'
  | 'area';

export type PracticeDifficultyFilter = 'all' | Difficulty | 'media';

export type PracticeRegionFilter = 'all' | Continent | HistoricalEra;

export interface PracticeConfig {
  mode: GameMode;
  regionOrEra: PracticeRegionFilter;
  difficulty: PracticeDifficultyFilter;
  subject1: PracticeSubjectId;
  subject2: PracticeSubjectId;
  personalized: boolean;
}

export type FlashcardRating = 'errei' | 'dificil' | 'bom';
