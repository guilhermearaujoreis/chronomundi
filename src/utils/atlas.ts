import { feature as topoFeature, merge as topoMerge } from 'topojson-client';
import {
  geoArea,
  geoCentroid,
  geoContains,
  geoDistance,
  geoMercator,
  geoPath,
  type GeoProjection,
} from 'd3-geo';
import type { Feature, FeatureCollection, MultiPolygon, Polygon } from 'geojson';
import type {
  MultiPolygon as TopoMultiPolygon,
  Polygon as TopoPolygon,
} from 'topojson-specification';
import worldAtlas50m from 'world-atlas/countries-50m.json';

import supplementalRaw from '../data/geo/supplemental-countries.json';
import microstatesRaw from '../data/geo/microstates-geo.json';
import historicalPolygonsRaw from '../data/geo/historical-polygons.json';
import { COUNTRY_BY_ID, HISTORICAL_BY_ID } from '../data';
import type {
  ClickablePoint,
  Country,
  GameMode,
  HistoricalTerritory,
  LatLngTuple,
} from '../types/game';

export type GeoFeature = Feature<Polygon | MultiPolygon, Record<string, unknown>>;

const supplementalCollection =
  supplementalRaw as unknown as FeatureCollection<Polygon | MultiPolygon>;
const microstatesCollection =
  microstatesRaw as unknown as FeatureCollection<Polygon | MultiPolygon>;
const historicalPolygons =
  historicalPolygonsRaw as unknown as Record<string, GeoFeature>;

let worldAtlasByIdCache: Map<string, GeoFeature> | null = null;
let supplementalByIdCache: Map<string, GeoFeature> | null = null;
let microstatesByIdCache: Map<string, GeoFeature> | null = null;

function ensureCaches(): {
  worldById: Map<string, GeoFeature>;
  suppById: Map<string, GeoFeature>;
  microById: Map<string, GeoFeature>;
} {
  if (!worldAtlasByIdCache || !supplementalByIdCache || !microstatesByIdCache) {
    const fc = topoFeature(
      worldAtlas50m,
      worldAtlas50m.objects.countries
    ) as unknown as FeatureCollection<Polygon | MultiPolygon>;

    worldAtlasByIdCache = new Map();
    for (const f of fc.features) {
      if (f.id !== undefined && f.id !== null) {
        const key = String(f.id);
        const existing = worldAtlasByIdCache.get(key);
        // O world-atlas reutiliza IDs numéricos (ex.: "036" = Austrália e Ilhas Ashmore e Cartier).
        // Mantém sempre a feição de maior área para não trocar o país principal por um território menor.
        if (!existing || geoArea(f) > geoArea(existing)) {
          worldAtlasByIdCache.set(key, f as GeoFeature);
        }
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

    microstatesByIdCache = new Map();
    for (const f of microstatesCollection.features) {
      if (f.id !== undefined && f.id !== null) {
        microstatesByIdCache.set(String(f.id), f as GeoFeature);
      }
    }
  }

  return {
    worldById: worldAtlasByIdCache,
    suppById: supplementalByIdCache,
    microById: microstatesByIdCache,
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

  const { worldById, suppById, microById } = ensureCaches();
  return (
    microById.get(country.numericId) ??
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
        (g.properties as { name?: string } | undefined)?.name === 'Kosovo' &&
        wantedNumericIds.has('983'))
  ) as unknown as Array<TopoPolygon | TopoMultiPolygon>;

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

// ---------------- Pontos clicáveis da Capital (sub-etapa "2. LOCALIZAR") ----------------

const EARTH_RADIUS_KM_ATLAS = 6371;
const SNAP_RADII_DEG = [0.01, 0.02, 0.04, 0.08, 0.15, 0.25, 0.4, 0.6, 0.9, 1.3, 2, 3];
const SNAP_ANGLE_STEPS = 24;

function normalizeLng(lng: number): number {
  let x = lng;
  while (x > 180) x -= 360;
  while (x < -180) x += 360;
  return x;
}

export function isCoordInsideFeature(feature: GeoFeature, coords: LatLngTuple): boolean {
  const [lat, lng] = coords;
  return geoContains(feature, [lng, lat]);
}

/**
 * Garante que uma coordenada [lat, lng] caia dentro do polígono renderizado.
 * Capitais litorâneas/insulares (Lisboa, Copenhague, Estocolmo, Funafuti, Veneza...) costumam ficar
 * alguns km fora do contorno simplificado do world-atlas 1:50m; nesses casos o ponto é deslocado
 * para o ponto interior mais próximo encontrado por busca radial (o dado original não é alterado).
 */
export function snapCoordsInsideFeature(
  feature: GeoFeature,
  coords: LatLngTuple
): { coords: LatLngTuple; snapped: boolean; offsetKm: number } {
  if (isCoordInsideFeature(feature, coords)) {
    return { coords, snapped: false, offsetKm: 0 };
  }

  const [lat, lng] = coords;
  const lngScale = 1 / Math.max(0.2, Math.cos((lat * Math.PI) / 180));

  for (const radius of SNAP_RADII_DEG) {
    let best: { coords: LatLngTuple; dist: number } | null = null;
    for (let i = 0; i < SNAP_ANGLE_STEPS; i++) {
      const angle = (2 * Math.PI * i) / SNAP_ANGLE_STEPS;
      const candLat = Math.max(-89.9, Math.min(89.9, lat + radius * Math.sin(angle)));
      const candLng = normalizeLng(lng + radius * lngScale * Math.cos(angle));
      if (!geoContains(feature, [candLng, candLat])) continue;
      const dist = geoDistance([lng, lat], [candLng, candLat]);
      if (!best || dist < best.dist) {
        best = { coords: [candLat, candLng], dist };
      }
    }
    if (best) {
      return {
        coords: [Number(best.coords[0].toFixed(4)), Number(best.coords[1].toFixed(4))],
        snapped: true,
        offsetKm: Math.round(best.dist * EARTH_RADIUS_KM_ATLAS),
      };
    }
  }

  // Último recurso: centroide do sub-polígono interior mais próximo
  const polygons =
    feature.geometry.type === 'Polygon'
      ? [feature.geometry.coordinates]
      : feature.geometry.coordinates;
  let fallback: { coords: LatLngTuple; dist: number } | null = null;
  for (const rings of polygons) {
    const poly: Polygon = { type: 'Polygon', coordinates: rings };
    const [cLng, cLat] = geoCentroid(poly);
    if (!Number.isFinite(cLng) || !Number.isFinite(cLat)) continue;
    if (!geoContains(feature, [cLng, cLat])) continue;
    const dist = geoDistance([lng, lat], [cLng, cLat]);
    if (!fallback || dist < fallback.dist) {
      fallback = { coords: [cLat, cLng], dist };
    }
  }
  if (fallback) {
    return {
      coords: [Number(fallback.coords[0].toFixed(4)), Number(fallback.coords[1].toFixed(4))],
      snapped: true,
      offsetKm: Math.round(fallback.dist * EARTH_RADIUS_KM_ATLAS),
    };
  }

  return { coords, snapped: false, offsetKm: 0 };
}

/**
 * Retorna os 4 pontos clicáveis da sub-etapa "2. LOCALIZAR" da Capital:
 * a capital real (ajustada para dentro do polígono, se necessário) + os 3 `distractorPoints`.
 * A ordem é fixa (capital primeiro); embaralhar é responsabilidade da rodada.
 */
export function getCapitalClickablePoints(
  mode: GameMode,
  entityId: string
): ClickablePoint[] {
  const entity: Country | HistoricalTerritory | undefined =
    mode === 'modern' ? COUNTRY_BY_ID.get(entityId) : HISTORICAL_BY_ID.get(entityId);
  if (!entity) return [];

  const feature = getEntitySilhouetteFeature(mode, entityId);
  const capitalCoords = feature
    ? snapCoordsInsideFeature(feature, entity.capitalCoords).coords
    : entity.capitalCoords;

  return [
    { id: 'capital', coords: capitalCoords },
    ...entity.distractorPoints.map((coords, index) => ({
      id: `distrator-${index + 1}`,
      coords,
    })),
  ];
}
