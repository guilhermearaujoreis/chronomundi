import countriesRaw from './countries.json';
import historicalRaw from './historical.json';
import type { Country, HistoricalTerritory } from '../types/game';

export const COUNTRIES: Country[] = countriesRaw as unknown as Country[];
export const HISTORICAL_TERRITORIES: HistoricalTerritory[] =
  historicalRaw as unknown as HistoricalTerritory[];

export const COUNTRY_BY_ID: Map<string, Country> = new Map(
  COUNTRIES.map((c) => [c.id, c])
);

export const COUNTRY_BY_NUMERIC_ID: Map<string, Country> = new Map(
  COUNTRIES.map((c) => [c.numericId, c])
);

export const HISTORICAL_BY_ID: Map<string, HistoricalTerritory> = new Map(
  HISTORICAL_TERRITORIES.map((h) => [h.id, h])
);
