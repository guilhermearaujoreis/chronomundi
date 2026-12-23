import type { CardinalArrowInfo, CardinalDirection, LatLngTuple } from '../types/game';

const EARTH_RADIUS_KM = 6371;
const MAX_WORLDLE_DISTANCE_KM = 20000;

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

/**
 * Normaliza texto para busca e autocomplete universal:
 * remove acentos, cedilha, til, hifens, apóstrofos, pontuação e espaços extras.
 */
export function normalizeSearchText(input: string): string {
  if (!input) return '';
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’‘`´\-\u2010-\u2015_.,/\\()[\]{}!?:;"“”«»]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Verifica e pontua correspondência de busca em `namePt` e `aliases`.
 * Retorna 0 se não houver correspondência; valores maiores indicam melhor relevância.
 */
export function scoreSearchMatch(
  query: string,
  namePt: string,
  aliases: string[] = []
): number {
  const q = normalizeSearchText(query);
  if (!q) return 0;

  const normName = normalizeSearchText(namePt);
  const compactQ = q.replace(/\s+/g, '');
  const compactName = normName.replace(/\s+/g, '');

  if (normName === q || compactName === compactQ) return 100;
  if (normName.startsWith(q) || compactName.startsWith(compactQ)) return 85;

  const normAliases = aliases.map(normalizeSearchText);
  if (normAliases.some((a) => a === q || a.replace(/\s+/g, '') === compactQ)) return 80;
  if (normAliases.some((a) => a.startsWith(q) || a.replace(/\s+/g, '').startsWith(compactQ))) {
    return 70;
  }

  // Início de alguma palavra interna no nome
  const words = normName.split(' ');
  if (words.some((w) => w.startsWith(q))) return 60;

  if (normName.includes(q) || compactName.includes(compactQ)) return 45;
  if (normAliases.some((a) => a.includes(q) || a.replace(/\s+/g, '').includes(compactQ))) {
    return 35;
  }

  return 0;
}

export function filterEntitiesBySearch<T extends { namePt: string; aliases: string[] }>(
  items: T[],
  query: string,
  limit?: number
): T[] {
  const q = normalizeSearchText(query);
  if (!q) return limit ? items.slice(0, limit) : [...items];

  const scored = items
    .map((item) => ({
      item,
      score: scoreSearchMatch(q, item.namePt, item.aliases),
    }))
    .filter((entry) => entry.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || a.item.namePt.localeCompare(b.item.namePt, 'pt-BR')
    )
    .map((entry) => entry.item);

  return limit ? scored.slice(0, limit) : scored;
}

/**
 * Calcula a distância esférica (fórmula de Haversine) entre duas coordenadas [lat, lng] em km (inteiro arredondado).
 */
export function haversineDistanceKm(from: LatLngTuple, to: LatLngTuple): number {
  const [lat1, lng1] = from;
  const [lat2, lng2] = to;

  if (lat1 === lat2 && lng1 === lng2) return 0;

  const dLat = (lat2 - lat1) * DEG_TO_RAD;
  const dLng = (lng2 - lng1) * DEG_TO_RAD;

  const rLat1 = lat1 * DEG_TO_RAD;
  const rLat2 = lat2 * DEG_TO_RAD;

  const sinHalfLat = Math.sin(dLat / 2);
  const sinHalfLng = Math.sin(dLng / 2);

  const a =
    sinHalfLat * sinHalfLat +
    Math.cos(rLat1) * Math.cos(rLat2) * sinHalfLng * sinHalfLng;

  const clampedA = Math.min(1, Math.max(0, a));
  const c = 2 * Math.atan2(Math.sqrt(clampedA), Math.sqrt(1 - clampedA));

  return Math.round(EARTH_RADIUS_KM * c);
}

/**
 * Calcula o azimute inicial (bearing) em graus [0, 360) da origem para o destino.
 * 0° = Norte, 90° = Leste, 180° = Sul, 270° = Oeste.
 */
export function calculateInitialBearingDeg(from: LatLngTuple, to: LatLngTuple): number {
  const [lat1, lng1] = from;
  const [lat2, lng2] = to;

  if (lat1 === lat2 && lng1 === lng2) return 0;

  const phi1 = lat1 * DEG_TO_RAD;
  const phi2 = lat2 * DEG_TO_RAD;
  const dLambda = (lng2 - lng1) * DEG_TO_RAD;

  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);

  const theta = Math.atan2(y, x) * RAD_TO_DEG;
  return (theta + 360) % 360;
}

const CARDINAL_TABLE: Array<{
  direction: CardinalDirection;
  arrow: CardinalArrowInfo['arrow'];
  labelPt: string;
}> = [
  { direction: 'N', arrow: '⬆️', labelPt: 'Norte' },
  { direction: 'NE', arrow: '↗️', labelPt: 'Nordeste' },
  { direction: 'E', arrow: '➡️', labelPt: 'Leste' },
  { direction: 'SE', arrow: '↘️', labelPt: 'Sudeste' },
  { direction: 'S', arrow: '⬇️', labelPt: 'Sul' },
  { direction: 'SW', arrow: '↙️', labelPt: 'Sudoeste' },
  { direction: 'W', arrow: '⬅️', labelPt: 'Oeste' },
  { direction: 'NW', arrow: '↖️', labelPt: 'Noroeste' },
];

/**
 * Retorna a direção cardeal (8 setores de 45°) e a seta correspondente em PT-BR.
 */
export function getCardinalArrow(from: LatLngTuple, to: LatLngTuple): CardinalArrowInfo {
  const bearingDeg = calculateInitialBearingDeg(from, to);
  const index = Math.round(bearingDeg / 45) % 8;
  const entry = CARDINAL_TABLE[index];
  return {
    ...entry,
    bearingDeg: Math.round(bearingDeg * 10) / 10,
  };
}

/**
 * Calcula a porcentagem de proximidade (0% a 100%) no estilo Worldle.
 */
export function calculateProximityPercent(
  distanceKm: number,
  maxDistanceKm: number = MAX_WORLDLE_DISTANCE_KM
): number {
  if (distanceKm <= 0) return 100;
  if (distanceKm >= maxDistanceKm) return 0;
  const ratio = 1 - distanceKm / maxDistanceKm;
  return Math.max(0, Math.min(100, Math.round(ratio * 100)));
}

export function formatDistanceKmPt(distanceKm: number): string {
  return `${Math.max(0, Math.round(distanceKm)).toLocaleString('pt-BR')} km`;
}

export function formatHistoricalYearPt(year: number): string {
  if (year < 0) {
    return `${Math.abs(year)} a.C.`;
  }
  return year < 1000 ? `${year} d.C.` : `${year}`;
}

export function formatHistoricalPeriodPt(startYear: number, endYear: number): string {
  return `${formatHistoricalYearPt(startYear)} – ${formatHistoricalYearPt(endYear)}`;
}
