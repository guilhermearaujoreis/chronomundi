import { useSyncExternalStore } from 'react';
import type {
  ChronoMundiBackup,
  DailyModeRecords,
  DailyRecord,
  EntityKnowledge,
  GameMode,
  GameStoreState,
  GuessesCount,
  KnowledgeDimension,
  Locale,
  ModeStreak,
  PlayerLevelInfo,
  RoundStatus,
} from '../types/game';

export const LEGACY_GAME_STORE_STORAGE_KEY = 'chronoworldle:store:v1';
export const GAME_STORE_STORAGE_KEY = 'chronomundi:store:v1';

const DATE_KEY_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const VALID_GUESSES: ReadonlySet<GuessesCount> = new Set([
  1,
  2,
  3,
  4,
  5,
  6,
  'fail',
]);
const VALID_ROUND_STATUS: ReadonlySet<RoundStatus> = new Set([
  'won',
  'lost',
  'skipped',
  'pending',
]);

export function createInitialGameStoreState(): GameStoreState {
  return {
    xp: 0,
    streak: {
      modern: { current: 0, max: 0, lastWinDate: null },
      historical: { current: 0, max: 0, lastWinDate: null },
    },
    knowledgeById: {},
    dailyRecords: {},
  };
}

export function createDefaultEntityKnowledge(
  nowIso: string = new Date().toISOString()
): EntityKnowledge {
  return {
    silhouette: 0,
    flag: 0,
    emblem: 0,
    capital: 0,
    neighborsOrSuccessors: 0,
    facts: 0,
    needsReview: false,
    updatedAt: nowIso,
  };
}

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

function isFiniteInRange(val: unknown, min: number, max: number): val is number {
  return typeof val === 'number' && Number.isFinite(val) && val >= min && val <= max;
}

function isValidCalendarDate(dateStr: string): boolean {
  if (!DATE_KEY_REGEX.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function getPreviousCalendarDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d - 1));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function validateModeStreak(val: unknown, labelPt: string): string | null {
  if (!isPlainObject(val)) {
    return `O bloco de sequência (${labelPt}) é inválido.`;
  }
  if (!isFiniteInRange(val.current, 0, 1_000_000) || !Number.isInteger(val.current)) {
    return `A sequência atual (${labelPt}) deve ser um número inteiro não negativo.`;
  }
  if (
    !isFiniteInRange(val.max, 0, 1_000_000) ||
    !Number.isInteger(val.max) ||
    (val.max as number) < (val.current as number)
  ) {
    return `A sequência máxima (${labelPt}) deve ser um inteiro maior ou igual à atual.`;
  }
  if (
    val.lastWinDate !== null &&
    (typeof val.lastWinDate !== 'string' || !isValidCalendarDate(val.lastWinDate))
  ) {
    return `A data da última vitória (${labelPt}) deve ser nula ou estar no formato AAAA-MM-DD válido.`;
  }
  return null;
}

function validateEntityKnowledge(val: unknown, entityId: string): string | null {
  if (!isPlainObject(val)) {
    return `Registro de conhecimento inválido para "${entityId}".`;
  }
  const dims: KnowledgeDimension[] = [
    'silhouette',
    'flag',
    'emblem',
    'capital',
    'neighborsOrSuccessors',
    'facts',
  ];
  for (const dim of dims) {
    if (!isFiniteInRange(val[dim], 0, 100)) {
      return `A sub-nota "${dim}" de "${entityId}" deve estar entre 0 e 100.`;
    }
  }
  if (typeof val.needsReview !== 'boolean') {
    return `O campo "needsReview" de "${entityId}" deve ser booleano.`;
  }
  if (typeof val.updatedAt !== 'string' || val.updatedAt.trim().length === 0) {
    return `O campo "updatedAt" de "${entityId}" é obrigatório.`;
  }
  return null;
}

function validateDailyRecord(
  val: unknown,
  expectedDate: string,
  expectedMode: GameMode
): string | null {
  if (!isPlainObject(val)) {
    return `Registro diário inválido em ${expectedDate} (${expectedMode}).`;
  }
  if (val.date !== expectedDate) {
    return `A data interna do registro diário (${String(val.date)}) não coincide com a chave ${expectedDate}.`;
  }
  if (val.mode !== expectedMode) {
    return `O modo interno do registro em ${expectedDate} deve ser "${expectedMode}".`;
  }
  if (typeof val.entityId !== 'string' || val.entityId.trim().length === 0) {
    return `O campo "entityId" em ${expectedDate} é obrigatório.`;
  }
  if (typeof val.won !== 'boolean') {
    return `O campo "won" em ${expectedDate} deve ser booleano.`;
  }
  if (!VALID_GUESSES.has(val.guessesCount as GuessesCount)) {
    return `O campo "guessesCount" em ${expectedDate} deve ser um inteiro de 1 a 6 ou "fail".`;
  }
  if (typeof val.firstTryStrike !== 'boolean') {
    return `O campo "firstTryStrike" em ${expectedDate} deve ser booleano.`;
  }
  if (!isFiniteInRange(val.bestDistanceKm, 0, 50_000)) {
    return `O campo "bestDistanceKm" em ${expectedDate} deve ser um número válido em km.`;
  }
  if (!isPlainObject(val.roundsStatus)) {
    return `O mapa "roundsStatus" em ${expectedDate} deve ser um objeto válido.`;
  }
  for (const [roundKey, status] of Object.entries(val.roundsStatus)) {
    if (!roundKey || !VALID_ROUND_STATUS.has(status as RoundStatus)) {
      return `Status de rodada inválido ("${roundKey}") em ${expectedDate}.`;
    }
  }
  if (!isFiniteInRange(val.durationSec, 0, 864_000)) {
    return `O campo "durationSec" em ${expectedDate} deve ser não negativo.`;
  }
  if (!isFiniteInRange(val.xpEarned, 0, 1_000_000)) {
    return `O campo "xpEarned" em ${expectedDate} deve ser não negativo.`;
  }
  if (typeof val.isArchiveReplay !== 'boolean') {
    return `O campo "isArchiveReplay" em ${expectedDate} deve ser booleano.`;
  }
  if (typeof val.playedAt !== 'string' || val.playedAt.trim().length === 0) {
    return `O campo "playedAt" em ${expectedDate} é obrigatório.`;
  }
  return null;
}

export function validateGameStoreState(state: unknown): {
  valid: boolean;
  errorPt?: string;
  data?: GameStoreState;
} {
  if (!isPlainObject(state)) {
    return { valid: false, errorPt: 'Os dados do estado devem ser um objeto JSON válido.' };
  }
  if (!isFiniteInRange(state.xp, 0, 100_000_000)) {
    return { valid: false, errorPt: 'O campo "xp" deve ser um número não negativo válido.' };
  }
  if (!isPlainObject(state.streak)) {
    return { valid: false, errorPt: 'O campo "streak" está ausente ou inválido.' };
  }
  const errModern = validateModeStreak(state.streak.modern, 'Moderno');
  if (errModern) return { valid: false, errorPt: errModern };
  const errHist = validateModeStreak(state.streak.historical, 'Histórico');
  if (errHist) return { valid: false, errorPt: errHist };

  if (!isPlainObject(state.knowledgeById)) {
    return { valid: false, errorPt: 'O mapa "knowledgeById" está ausente ou inválido.' };
  }
  for (const [entityId, kVal] of Object.entries(state.knowledgeById)) {
    if (!entityId.trim()) {
      return { valid: false, errorPt: 'Chave vazia encontrada em "knowledgeById".' };
    }
    const errK = validateEntityKnowledge(kVal, entityId);
    if (errK) return { valid: false, errorPt: errK };
  }

  if (!isPlainObject(state.dailyRecords)) {
    return { valid: false, errorPt: 'O mapa "dailyRecords" está ausente ou inválido.' };
  }
  for (const [dateKey, dayEntry] of Object.entries(state.dailyRecords)) {
    if (!isValidCalendarDate(dateKey)) {
      return {
        valid: false,
        errorPt: `Chave de data inválida em "dailyRecords": "${dateKey}" (esperado AAAA-MM-DD válido).`,
      };
    }
    if (!isPlainObject(dayEntry)) {
      return { valid: false, errorPt: `Entrada diária inválida para a data ${dateKey}.` };
    }
    for (const k of Object.keys(dayEntry)) {
      if (k !== 'modern' && k !== 'historical') {
        return {
          valid: false,
          errorPt: `Modo desconhecido "${k}" encontrado no registro de ${dateKey}.`,
        };
      }
    }
    if (dayEntry.modern !== undefined) {
      const errM = validateDailyRecord(dayEntry.modern, dateKey, 'modern');
      if (errM) return { valid: false, errorPt: errM };
    }
    if (dayEntry.historical !== undefined) {
      const errH = validateDailyRecord(dayEntry.historical, dateKey, 'historical');
      if (errH) return { valid: false, errorPt: errH };
    }
  }

  if (
    state.locale !== undefined &&
    state.locale !== 'pt-BR' &&
    state.locale !== 'en'
  ) {
    return {
      valid: false,
      errorPt: `Idioma inválido no estado ("${String(state.locale)}"). Esperado "pt-BR" ou "en".`,
    };
  }

  return {
    valid: true,
    data: structuredClone(state) as unknown as GameStoreState,
  };
}

export function validateBackupPayload(payload: unknown): {
  valid: boolean;
  errorPt?: string;
  backup?: ChronoMundiBackup;
} {
  if (!isPlainObject(payload)) {
    return {
      valid: false,
      errorPt: 'O arquivo de backup não contém um objeto JSON válido.',
    };
  }
  if (payload.app !== 'ChronoMundi' && payload.app !== 'ChronoWorldle') {
    return {
      valid: false,
      errorPt: 'Este arquivo não pertence ao ChronoMundi (identificador "app" inválido).',
    };
  }
  if (payload.schemaVersion !== 1) {
    return {
      valid: false,
      errorPt: `Versão de esquema incompatível (${String(payload.schemaVersion)}). Esperado schemaVersion = 1.`,
    };
  }
  if (typeof payload.exportedAt !== 'string' || payload.exportedAt.trim().length === 0) {
    return {
      valid: false,
      errorPt: 'A data de exportação ("exportedAt") está ausente ou inválida.',
    };
  }

  const stateValidation = validateGameStoreState(payload.data);
  if (!stateValidation.valid || !stateValidation.data) {
    return {
      valid: false,
      errorPt: stateValidation.errorPt ?? 'Os dados internos do backup são inválidos.',
    };
  }

  return {
    valid: true,
    backup: {
      app: payload.app,
      schemaVersion: 1,
      exportedAt: payload.exportedAt,
      data: stateValidation.data,
    },
  };
}

// ---------------- Engine do Store com Persistência em localStorage ----------------

type Listener = () => void;

let currentState: GameStoreState = loadStateFromStorage();
const listeners = new Set<Listener>();

function loadStateFromStorage(): GameStoreState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createInitialGameStoreState();
  }
  try {
    const raw = window.localStorage.getItem(GAME_STORE_STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      const check = validateGameStoreState(parsed);
      if (check.valid && check.data) {
        return check.data;
      }
      return createInitialGameStoreState();
    }

    // Migração transparente da chave legada (chronoworldle:store:v1 -> chronomundi:store:v1)
    const legacyRaw = window.localStorage.getItem(LEGACY_GAME_STORE_STORAGE_KEY);
    if (!legacyRaw) return createInitialGameStoreState();
    const legacyParsed: unknown = JSON.parse(legacyRaw);
    const legacyCheck = validateGameStoreState(legacyParsed);
    if (legacyCheck.valid && legacyCheck.data) {
      persistStateToStorage(legacyCheck.data);
      return legacyCheck.data;
    }
    return createInitialGameStoreState();
  } catch {
    return createInitialGameStoreState();
  }
}

function persistStateToStorage(next: GameStoreState): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(GAME_STORE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Em ambientes com quota bloqueada, mantém estado em memória sem quebrar a UI
  }
}

function setStoreState(next: GameStoreState): void {
  currentState = next;
  persistStateToStorage(next);
  for (const listener of listeners) {
    listener();
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === GAME_STORE_STORAGE_KEY) {
      currentState = loadStateFromStorage();
      for (const listener of listeners) {
        listener();
      }
    }
  });
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getGameStoreState(): GameStoreState {
  return currentState;
}

export function reloadGameStoreFromStorage(): GameStoreState {
  const loaded = loadStateFromStorage();
  currentState = loaded;
  for (const listener of listeners) {
    listener();
  }
  return loaded;
}

export function resetGameStore(): void {
  const fresh = createInitialGameStoreState();
  setStoreState(fresh);
}

export function getStoreLocale(): Locale {
  return currentState.locale ?? 'pt-BR';
}

export function setLocale(locale: Locale): void {
  if (locale !== 'pt-BR' && locale !== 'en') return;
  if (currentState.locale === locale) return;
  setStoreState({
    ...currentState,
    locale,
  });
}

export function addXp(amount: number): void {
  if (!Number.isFinite(amount) || amount <= 0) return;
  setStoreState({
    ...currentState,
    xp: Math.round(currentState.xp + amount),
  });
}

export function updateEntityKnowledge(
  entityId: string,
  updates: Partial<Omit<EntityKnowledge, 'updatedAt'>>
): void {
  if (!entityId.trim()) return;
  const nowIso = new Date().toISOString();
  const prev =
    currentState.knowledgeById[entityId] ?? createDefaultEntityKnowledge(nowIso);

  const clampScore = (v: number | undefined, fallback: number): number =>
    v === undefined ? fallback : Math.max(0, Math.min(100, Math.round(v)));

  const nextEntry: EntityKnowledge = {
    silhouette: clampScore(updates.silhouette, prev.silhouette),
    flag: clampScore(updates.flag, prev.flag),
    emblem: clampScore(updates.emblem, prev.emblem),
    capital: clampScore(updates.capital, prev.capital),
    neighborsOrSuccessors: clampScore(
      updates.neighborsOrSuccessors,
      prev.neighborsOrSuccessors
    ),
    facts: clampScore(updates.facts, prev.facts),
    needsReview: updates.needsReview ?? prev.needsReview,
    updatedAt: nowIso,
  };

  setStoreState({
    ...currentState,
    knowledgeById: {
      ...currentState.knowledgeById,
      [entityId]: nextEntry,
    },
  });
}

function computeNextModeStreak(
  prev: ModeStreak,
  record: DailyRecord
): ModeStreak {
  if (record.isArchiveReplay) {
    return prev;
  }
  if (!record.won) {
    return {
      ...prev,
      current: 0,
    };
  }
  if (prev.lastWinDate === record.date) {
    return prev;
  }
  const yesterday = getPreviousCalendarDate(record.date);
  const nextCurrent = prev.lastWinDate === yesterday ? prev.current + 1 : 1;
  return {
    current: nextCurrent,
    max: Math.max(prev.max, nextCurrent),
    lastWinDate: record.date,
  };
}

export function recordDailyGame(record: DailyRecord): void {
  if (!isValidCalendarDate(record.date)) {
    throw new Error(`Data inválida no registro diário: ${record.date}`);
  }
  const existingDay: DailyModeRecords =
    currentState.dailyRecords[record.date] ?? {};
  const prevRecord = existingDay[record.mode];
  const prevXpEarned = prevRecord ? Math.max(0, prevRecord.xpEarned) : 0;
  const nextXpEarned = Math.max(0, record.xpEarned);
  const xpDelta = Math.max(0, nextXpEarned - prevXpEarned);

  const nextStreakMode = computeNextModeStreak(
    currentState.streak[record.mode],
    record
  );

  const nextState: GameStoreState = {
    ...currentState,
    xp: Math.max(0, Math.round(currentState.xp + xpDelta)),
    streak: {
      ...currentState.streak,
      [record.mode]: nextStreakMode,
    },
    dailyRecords: {
      ...currentState.dailyRecords,
      [record.date]: {
        ...existingDay,
        [record.mode]: record,
      },
    },
  };

  setStoreState(nextState);
}

export function createBackupSnapshot(): ChronoMundiBackup {
  return {
    app: 'ChronoMundi',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data: structuredClone(currentState),
  };
}

export function exportBackupJson(): string {
  return JSON.stringify(createBackupSnapshot(), null, 2);
}

export function importBackupJson(jsonText: string): {
  success: boolean;
  errorPt?: string;
} {
  if (!jsonText || !jsonText.trim()) {
    return {
      success: false,
      errorPt: 'O conteúdo do arquivo de backup está vazio.',
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return {
      success: false,
      errorPt: 'Arquivo inválido: o conteúdo não pôde ser lido como JSON.',
    };
  }

  const check = validateBackupPayload(parsed);
  if (!check.valid || !check.backup) {
    return {
      success: false,
      errorPt: check.errorPt ?? 'Falha na validação do backup.',
    };
  }

  setStoreState(check.backup.data);
  return { success: true };
}

const LEVEL_TITLES_PT: readonly string[] = [
  'Explorador Iniciante',
  'Cartógrafo',
  'Navegador',
  'Geógrafo',
  'Cronista',
  'Historiador',
  'Atlas Vivo',
  'Grão-Mestre Global',
];

const LEVEL_TITLES_EN: readonly string[] = [
  'Novice Explorer',
  'Cartographer',
  'Navigator',
  'Geographer',
  'Chronicler',
  'Historian',
  'Living Atlas',
  'Global Grandmaster',
];

export function calculatePlayerLevel(
  xpInput: number,
  locale: Locale = 'pt-BR'
): PlayerLevelInfo {
  const totalXp =
    typeof xpInput === 'number' && Number.isFinite(xpInput)
      ? Math.max(0, Math.round(xpInput))
      : 0;

  let level = 1;
  let remaining = totalXp;
  let nextLevelXp = 200;

  while (remaining >= nextLevelXp) {
    remaining -= nextLevelXp;
    level += 1;
    nextLevelXp = 200 + (level - 1) * 100;
  }

  const titles = locale === 'en' ? LEVEL_TITLES_EN : LEVEL_TITLES_PT;
  const titlePt = titles[Math.min(level - 1, titles.length - 1)];
  const progressPercent = Math.min(
    100,
    Math.max(0, Math.round((remaining / nextLevelXp) * 100))
  );

  return {
    level,
    titlePt,
    totalXp,
    currentLevelXp: remaining,
    nextLevelXp,
    progressPercent,
  };
}

export function computeProgressiveKnowledgeUpdate(
  baseline: Omit<EntityKnowledge, 'updatedAt'> | null | undefined,
  sessionScores: Partial<Record<KnowledgeDimension, number>>,
  wonPrimaryRound: boolean
): Omit<EntityKnowledge, 'updatedAt'> {
  const dims: KnowledgeDimension[] = [
    'silhouette',
    'flag',
    'emblem',
    'capital',
    'neighborsOrSuccessors',
    'facts',
  ];

  const nextScores: Record<KnowledgeDimension, number> = {
    silhouette: baseline?.silhouette ?? 0,
    flag: baseline?.flag ?? 0,
    emblem: baseline?.emblem ?? 0,
    capital: baseline?.capital ?? 0,
    neighborsOrSuccessors: baseline?.neighborsOrSuccessors ?? 0,
    facts: baseline?.facts ?? 0,
  };

  const playedValues: number[] = [];

  for (const dim of dims) {
    const rawScore = sessionScores[dim];
    if (typeof rawScore !== 'number' || !Number.isFinite(rawScore)) {
      continue;
    }
    const clamped = Math.max(0, Math.min(100, Math.round(rawScore)));
    playedValues.push(clamped);

    const prevVal = baseline?.[dim] ?? 0;
    nextScores[dim] =
      prevVal <= 0
        ? clamped
        : Math.max(0, Math.min(100, Math.round(prevVal * 0.35 + clamped * 0.65)));
  }

  const sessionAvg =
    playedValues.length > 0
      ? playedValues.reduce((acc, v) => acc + v, 0) / playedValues.length
      : 0;

  let needsReview = baseline?.needsReview ?? false;
  if (!wonPrimaryRound || (playedValues.length > 0 && sessionAvg < 50)) {
    needsReview = true;
  } else if (wonPrimaryRound && sessionAvg >= 60) {
    needsReview = false;
  }

  return {
    ...nextScores,
    needsReview,
  };
}

export function calculateEntityMasteryPercent(entry?: EntityKnowledge): number {
  if (!entry) return 0;
  const total =
    entry.silhouette +
    entry.flag +
    entry.emblem +
    entry.capital +
    entry.neighborsOrSuccessors +
    entry.facts;
  return Math.round(total / 6);
}

export function recordPracticeOutcome(
  xpEarned: number,
  entityUpdates: Array<{
    entityId: string;
    updates: Partial<Omit<EntityKnowledge, 'updatedAt'>>;
  }>
): void {
  const safeXp =
    typeof xpEarned === 'number' && Number.isFinite(xpEarned) && xpEarned > 0
      ? Math.round(xpEarned)
      : 0;

  if (safeXp === 0 && entityUpdates.length === 0) return;

  const nowIso = new Date().toISOString();
  const nextKnowledgeById: Record<string, EntityKnowledge> = {
    ...currentState.knowledgeById,
  };

  const clampScore = (v: number | undefined, fallback: number): number =>
    v === undefined ? fallback : Math.max(0, Math.min(100, Math.round(v)));

  for (const item of entityUpdates) {
    if (!item.entityId.trim()) continue;
    const prev =
      nextKnowledgeById[item.entityId] ?? createDefaultEntityKnowledge(nowIso);
    const u = item.updates;
    nextKnowledgeById[item.entityId] = {
      silhouette: clampScore(u.silhouette, prev.silhouette),
      flag: clampScore(u.flag, prev.flag),
      emblem: clampScore(u.emblem, prev.emblem),
      capital: clampScore(u.capital, prev.capital),
      neighborsOrSuccessors: clampScore(
        u.neighborsOrSuccessors,
        prev.neighborsOrSuccessors
      ),
      facts: clampScore(u.facts, prev.facts),
      needsReview: u.needsReview ?? prev.needsReview,
      updatedAt: nowIso,
    };
  }

  setStoreState({
    ...currentState,
    xp: Math.max(0, Math.round(currentState.xp + safeXp)),
    knowledgeById: nextKnowledgeById,
  });
}

export function useGameStore() {
  const state = useSyncExternalStore(
    subscribe,
    getGameStoreState,
    getGameStoreState
  );
  const locale: Locale = state.locale ?? 'pt-BR';

  return {
    ...state,
    locale,
    levelInfo: calculatePlayerLevel(state.xp, locale),
    setLocale,
    addXp,
    updateEntityKnowledge,
    recordDailyGame,
    recordPracticeOutcome,
    resetGameStore,
    exportBackupJson,
    importBackupJson,
  };
}
