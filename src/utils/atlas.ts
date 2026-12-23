import { feature as topoFeature, merge as topoMerge } from 'topojson-client';
import { geoCentroid, geoMercator, geoPath, type GeoProjection } from 'd3-geo';
import type { Feature, FeatureCollection, MultiPolygon, Polygon } from 'geojson';
import worldAtlas50m from 'world-atlas/countries-50m.json';

import supplementalRaw from '../data/geo/supplemental-countries.json';
import historicalPolygonsRaw from '../data/geo/historical-polygons.json';
import { COUNTRY_BY_ID, HISTORICAL_BY_ID } from '../data';
import type { Country, GameMode, HistoricalTerritory } from '../types/game';

export type GeoFeature = Feature<Polygon | MultiPolygon, Record<string, unknown>>;

const supplementalCollection =
  supplementalRaw as unknown as FeatureCollection<Polygon | MultiPolygon>;
const historicalPolygons =
  historicalPolygonsRaw as unknown as Record<string, GeoFeature>;

let worldAtlasByIdCache: Map<string, GeoFeature> | null = null;
let supplementalByIdCache: Map<string, GeoFeature> | null = null;

function ensureCaches(): {
  worldById: Map<string, GeoFeature>;
  suppById: Map<string, GeoFeature>;
} {
  if (!worldAtlasByIdCache || !supplementalByIdCache) {
    const fc = topoFeature(
      worldAtlas50m,
      worldAtlas50m.objects.countries
    ) as unknown as FeatureCollection<Polygon | MultiPolygon>;

    worldAtlasByIdCache = new Map();
    for (const f of fc.features) {
      if (f.id !== undefined && f.id !== null) {
        worldAtlasByIdCache.set(String(f.id), f as GeoFeature);
      } else if (
        f.properties &&
        (f.properties as { name?: string }).name === 'Kosovo'
      ) {
        worldAtlasByIdCache.set('983', { ...f, id: '983' } as GeoFeature);
      }
    }

    supplementalByIdCache = new Map();
    for (const f of supplementalCollection.features) {
      if (f.id !== undefined && f.id !== null) {
        supplementalByIdCache.set(String(f.id), f as GeoFeature);
      }
    }
  }

  return {
    worldById: worldAtlasByIdCache,
    suppById: supplementalByIdCache,
  };
}

export function getCountryWorldAtlasFeature(
  countryOrId: Country | string
): GeoFeature | null {
  const country =
    typeof countryOrId === 'string'
      ? COUNTRY_BY_ID.get(countryOrId)
      : countryOrId;
  if (!country) return null;

  const { worldById, suppById } = ensureCaches();
  return (
    worldById.get(country.numericId) ??
    suppById.get(country.numericId) ??
    null
  );
}

export function getCountrySilhouetteFeature(
  countryOrId: Country | string
): GeoFeature | null {
  const country =
    typeof countryOrId === 'string'
      ? COUNTRY_BY_ID.get(countryOrId)
      : countryOrId;
  if (!country) return null;

  const { suppById } = ensureCaches();
  const silhouetteOverride = suppById.get(`${country.numericId}-silhouette`);
  if (silhouetteOverride) return silhouetteOverride;

  return getCountryWorldAtlasFeature(country);
}

export function getHistoricalFeature(
  territoryOrId: HistoricalTerritory | string
): GeoFeature | null {
  const territory =
    typeof territoryOrId === 'string'
      ? HISTORICAL_BY_ID.get(territoryOrId)
      : territoryOrId;
  if (!territory) return null;

  const prebuilt = historicalPolygons[territory.id];
  if (prebuilt) return prebuilt;

  // Fallback dinâmico unindo países sucessores no world-atlas caso uma futura entidade não tenha polígono pré-compilado
  const wantedNumericIds = new Set(
    territory.successorCountryIds
      .map((iso) => COUNTRY_BY_ID.get(iso)?.numericId)
      .filter((v): v is string => Boolean(v))
  );

  const matchingGeoms = worldAtlas50m.objects.countries.geometries.filter(
    (g) =>
      (g.id && wantedNumericIds.has(String(g.id))) ||
      (!g.id &&
        g.properties?.name === 'Kosovo' &&
        wantedNumericIds.has('983'))
  );

  if (matchingGeoms.length === 0) return null;

  const mergedGeometry = topoMerge(worldAtlas50m, matchingGeoms) as MultiPolygon;
  return {
    type: 'Feature',
    id: territory.id,
    properties: { id: territory.id, name: territory.namePt },
    geometry: mergedGeometry,
  };
}

export function getEntitySilhouetteFeature(
  mode: GameMode,
  entityId: string
): GeoFeature | null {
  return mode === 'modern'
    ? getCountrySilhouetteFeature(entityId)
    : getHistoricalFeature(entityId);
}

/**
 * Cria projeção Mercator centralizada com tratamento de antimeridiano (`rotate([-centerLng, 0])`)
 * antes de calcular `fitExtent`, conforme regra obrigatória do GEMINI.md.
 */
export function createSilhouetteProjection(
  feature: GeoFeature,
  width: number,
  height: number,
  padding: number = 18
): GeoProjection {
  const [centerLng] = geoCentroid(feature);
  const safeLng = Number.isFinite(centerLng) ? centerLng : 0;

  return geoMercator()
    .rotate([-safeLng, 0])
    .fitExtent(
      [
        [padding, padding],
        [Math.max(padding + 10, width - padding), Math.max(padding + 10, height - padding)],
      ],
      feature
    );
}

export function renderFeatureSvgPath(
  feature: GeoFeature,
  width: number,
  height: number,
  padding: number = 18
): { pathD: string; projection: GeoProjection } {
  const projection = createSilhouetteProjection(feature, width, height, padding);
  const pathGenerator = geoPath(projection);
  const pathD = pathGenerator(feature) ?? '';
  return { pathD, projection };
}
