import { COUNTRIES, HISTORICAL_TERRITORIES } from '../data';
import type { Country, GameMode, HistoricalTerritory } from '../types/game';

const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const MS_PER_DAY = 86_400_000;
const BUCKET_COUNT = 4;
const HISTORICAL_EXPANSION_CUTOFF_DATE = '2026-12-25';
const HISTORICAL_BATCH2_CUTOFF_DATE = '2026-12-27';
const LEGACY_HISTORICAL_COUNT = 50;
const BATCH1_HISTORICAL_COUNT = 75;

/**
 * Valida estritamente se `dateKey` está no formato `YYYY-MM-DD` e corresponde
 * a uma data civil real no calendário gregoriano (UTC).
 */
export function isValidDateKey(dateKey: string): boolean {
  if (typeof dateKey !== 'string' || !DATE_KEY_PATTERN.test(dateKey)) {
    return false;
  }
  const [year, month, day] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(year, month - 1, day));
  return (
    dt.getUTCFullYear() === year &&
    dt.getUTCMonth() === month - 1 &&
    dt.getUTCDate() === day
  );
}

/**
 * Converte `YYYY-MM-DD` para número inteiro de dias desde `1970-01-01` (UTC),
 * garantindo total independência do fuso horário do sistema.
 */
export function parseDateKeyToEpochDay(dateKey: string): number {
  if (!isValidDateKey(dateKey)) {
    throw new Error(
      `Data inválida para semente diária: "${dateKey}". Esperado formato AAAA-MM-DD válido.`
    );
  }
  const [year, month, day] = dateKey.split('-').map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / MS_PER_DAY);
}

/**
 * Converte um índice inteiro de dias desde `1970-01-01` (UTC) de volta para `YYYY-MM-DD`.
 */
export function epochDayToDateKey(epochDay: number): string {
  if (!Number.isFinite(epochDay) || !Number.isInteger(epochDay)) {
    throw new Error(`Índice de dia inválido: ${String(epochDay)}`);
  }
  const dt = new Date(epochDay * MS_PER_DAY);
  const year = String(dt.getUTCFullYear()).padStart(4, '0');
  const month = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const day = String(dt.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Soma ou subtrai dias civis a uma chave `YYYY-MM-DD` puramente em UTC.
 */
export function addDaysToDateKey(dateKey: string, deltaDays: number): string {
  if (!Number.isFinite(deltaDays) || !Number.isInteger(deltaDays)) {
    throw new Error(`Deslocamento de dias inválido: ${String(deltaDays)}`);
  }
  return epochDayToDateKey(parseDateKeyToEpochDay(dateKey) + deltaDays);
}

/**
 * Retorna a chave `YYYY-MM-DD` correspondente à data civil local do dispositivo.
 */
export function getLocalDateKey(now: Date = new Date()): string {
  const year = String(now.getFullYear()).padStart(4, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Hash FNV-1a de 32 bits sem sinal.
 */
export function hashStringFNV1a(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/**
 * Gerador pseudoaleatório determinístico Mulberry32 em `[0, 1)`.
 */
export function createSeededRng(seed: string | number): () => number {
  let state =
    typeof seed === 'number' ? seed >>> 0 : hashStringFNV1a(String(seed));
  if (state === 0) {
    state = 0x6d2b79f5;
  }

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Embaralhamento Fisher-Yates determinístico e puro (não altera o array de entrada).
 */
export function deterministicShuffle<T>(
  items: readonly T[],
  seedOrRng: string | number | (() => number)
): T[] {
  const copy = [...items];
  const rng =
    typeof seedOrRng === 'function' ? seedOrRng : createSeededRng(seedOrRng);

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

interface PartitionedPool<T> {
  total: number;
  buckets: T[][];
  bucketStarts: number[];
}

function buildPartitionedPool<T extends { id: string }>(
  rawPool: readonly T[],
  mode: GameMode
): PartitionedPool<T> {
  const sorted = [...rawPool].sort((a, b) => a.id.localeCompare(b.id));
  const master = deterministicShuffle(
    sorted,
    // Salt interno imutável ("chronoworldle") para preservar 100% o histórico do Arquivo
    `chronoworldle:master-pool:v1:${mode}`
  );

  const total = master.length;
  const baseSize = Math.floor(total / BUCKET_COUNT);
  const remainder = total % BUCKET_COUNT;

  const buckets: T[][] = [];
  const bucketStarts: number[] = [];
  let cursor = 0;

  for (let q = 0; q < BUCKET_COUNT; q++) {
    // Os primeiros blocos têm `baseSize` e os últimos absorvem o resto (+1)
    const extra = q >= BUCKET_COUNT - remainder ? 1 : 0;
    const size = baseSize + extra;
    bucketStarts.push(cursor);
    buckets.push(master.slice(cursor, cursor + size));
    cursor += size;
  }

  return { total, buckets, bucketStarts };
}

let modernPoolCache: PartitionedPool<Country> | null = null;
let legacyHistoricalPoolCache: PartitionedPool<HistoricalTerritory> | null = null;
let batch1HistoricalPoolCache: PartitionedPool<HistoricalTerritory> | null = null;
let historicalPoolCache: PartitionedPool<HistoricalTerritory> | null = null;

function getModernPartitionedPool(): PartitionedPool<Country> {
  if (!modernPoolCache) {
    modernPoolCache = buildPartitionedPool(COUNTRIES, 'modern');
  }
  return modernPoolCache;
}

function getLegacyHistoricalPartitionedPool(): PartitionedPool<HistoricalTerritory> {
  if (!legacyHistoricalPoolCache) {
    legacyHistoricalPoolCache = buildPartitionedPool(
      HISTORICAL_TERRITORIES.slice(0, LEGACY_HISTORICAL_COUNT),
      'historical'
    );
  }
  return legacyHistoricalPoolCache;
}

function getBatch1HistoricalPartitionedPool(): PartitionedPool<HistoricalTerritory> {
  if (!batch1HistoricalPoolCache) {
    batch1HistoricalPoolCache = buildPartitionedPool(
      HISTORICAL_TERRITORIES.slice(0, BATCH1_HISTORICAL_COUNT),
      'historical'
    );
  }
  return batch1HistoricalPoolCache;
}

function getHistoricalPartitionedPool(): PartitionedPool<HistoricalTerritory> {
  if (!historicalPoolCache) {
    historicalPoolCache = buildPartitionedPool(
      HISTORICAL_TERRITORIES,
      'historical'
    );
  }
  return historicalPoolCache;
}

function selectFromPartitionedPool<T>(
  pool: PartitionedPool<T>,
  dateKey: string,
  mode: GameMode
): T {
  const epochDay = parseDateKeyToEpochDay(dateKey);
  const n = pool.total;
  const cycleIndex = Math.floor(epochDay / n);
  const offset = ((epochDay % n) + n) % n;

  let bucketIndex = BUCKET_COUNT - 1;
  for (let q = 0; q < BUCKET_COUNT - 1; q++) {
    if (offset < pool.bucketStarts[q + 1]) {
      bucketIndex = q;
      break;
    }
  }

  const bucket = pool.buckets[bucketIndex];
  const localIndex = offset - pool.bucketStarts[bucketIndex];
  const shuffledBucket = deterministicShuffle(
    bucket,
    // Salt interno imutável ("chronoworldle") para preservar 100% o histórico do Arquivo
    `chronoworldle:daily:v1:${mode}:cycle:${cycleIndex}:bucket:${bucketIndex}`
  );

  return shuffledBucket[localIndex];
}

export function getDailyCountry(dateKey: string): Country {
  return selectFromPartitionedPool(
    getModernPartitionedPool(),
    dateKey,
    'modern'
  );
}

export function getDailyHistoricalTerritory(
  dateKey: string
): HistoricalTerritory {
  if (!isValidDateKey(dateKey)) {
    throw new Error(
      `Data inválida para semente diária: "${dateKey}". Esperado formato AAAA-MM-DD válido.`
    );
  }
  const pool =
    dateKey < HISTORICAL_EXPANSION_CUTOFF_DATE
      ? getLegacyHistoricalPartitionedPool()
      : dateKey < HISTORICAL_BATCH2_CUTOFF_DATE
        ? getBatch1HistoricalPartitionedPool()
        : getHistoricalPartitionedPool();
  return selectFromPartitionedPool(pool, dateKey, 'historical');
}

export function getDailyTarget(
  dateKey: string,
  mode: GameMode
): Country | HistoricalTerritory {
  return mode === 'modern'
    ? getDailyCountry(dateKey)
    : getDailyHistoricalTerritory(dateKey);
}

/**
 * Cria um PRNG determinístico exclusivo para uma rodada específica de `(dateKey, mode)`.
 */
export function getDailyRoundRng(
  dateKey: string,
  mode: GameMode,
  roundKey: string
): () => number {
  if (!isValidDateKey(dateKey)) {
    throw new Error(
      `Data inválida para semente de rodada: "${dateKey}". Esperado AAAA-MM-DD.`
    );
  }
  return createSeededRng(
    // Salt interno imutável ("chronoworldle") para preservar 100% o histórico do Arquivo
    `chronoworldle:round:v1:${dateKey}:${mode}:${roundKey}`
  );
}
