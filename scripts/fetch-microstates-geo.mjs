import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { geoArea, geoCentroid, geoContains, geoMercator } from 'd3-geo';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const COUNTRIES_PATH = path.join(ROOT, 'src/data/countries.json');
const OUTPUT_PATH = path.join(ROOT, 'src/data/geo/microstates-geo.json');

/**
 * Países modernos identificados na auditoria com polígono degenerado (< 12 vértices no anel principal)
 * no world-atlas 1:50m.
 */
const TARGET_ISO3 = [
  'BRB', // Barbados (9 -> real)
  'DMA', // Dominica (10 -> real)
  'GRD', // Granada (9 -> real)
  'MLT', // Malta (8 -> real)
  'MCO', // Mônaco (7 -> real)
  'NRU', // Nauru (8 -> real)
  'SMR', // San Marino (7 -> real)
  'LCA', // Santa Lúcia (10 -> real)
  'SYC', // Seicheles (8 -> real)
  'SGP', // Singapura (9 -> real)
  'VAT', // Vaticano (6 -> real)
];

function roundCoord([lng, lat], decimals = 5) {
  const factor = 10 ** decimals;
  return [Math.round(lng * factor) / factor, Math.round(lat * factor) / factor];
}

function perpDistance(pt, lineStart, lineEnd) {
  const [x, y] = pt;
  const [x1, y1] = lineStart;
  const [x2, y2] = lineEnd;
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (dx === 0 && dy === 0) {
    return Math.hypot(x - x1, y - y1);
  }
  const t = ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy);
  const projX = x1 + t * dx;
  const projY = y1 + t * dy;
  return Math.hypot(x - projX, y - projY);
}

function rdpOpen(points, epsilon) {
  if (points.length <= 3) return points;
  let maxDist = 0;
  let index = 0;
  const end = points.length - 1;
  for (let i = 1; i < end; i++) {
    const d = perpDistance(points[i], points[0], points[end]);
    if (d > maxDist) {
      maxDist = d;
      index = i;
    }
  }
  if (maxDist > epsilon) {
    const left = rdpOpen(points.slice(0, index + 1), epsilon);
    const right = rdpOpen(points.slice(index), epsilon);
    return [...left.slice(0, -1), ...right];
  }
  return [points[0], points[end]];
}

/**
 * Simplifica um anel fechado [lng, lat][] usando Ramer-Douglas-Peucker
 * dividindo nos dois pontos extremos para preservar a forma fechada.
 */
function simplifyClosedRing(ring, targetMin, targetMax) {
  const open = ring.slice(0, -1);
  if (open.length <= targetMax) {
    return ring;
  }

  // Encontra o ponto mais distante do ponto 0 para quebrar o anel em 2 arcos
  let splitIdx = Math.floor(open.length / 2);
  let bestDist = -1;
  for (let i = 1; i < open.length; i++) {
    const d = Math.hypot(open[i][0] - open[0][0], open[i][1] - open[0][1]);
    if (d > bestDist) {
      bestDist = d;
      splitIdx = i;
    }
  }

  const arc1 = open.slice(0, splitIdx + 1);
  const arc2 = [...open.slice(splitIdx), open[0]];

  const runWithEps = (eps) => {
    const s1 = rdpOpen(arc1, eps);
    const s2 = rdpOpen(arc2, eps);
    const merged = [...s1.slice(0, -1), ...s2.slice(0, -1)];
    if (merged.length < 4) return null;
    return [...merged, [...merged[0]]];
  };

  // Busca binária na tolerância (em graus) para atingir [targetMin, targetMax]
  let lo = 1e-7;
  let hi = 0.05;
  let best = null;

  for (let iter = 0; iter < 45; iter++) {
    const mid = (lo + hi) / 2;
    const candidate = runWithEps(mid);
    if (!candidate) {
      hi = mid;
      continue;
    }
    if (candidate.length >= targetMin) {
      if (!best || candidate.length <= targetMax || candidate.length < best.length) {
        best = candidate;
      }
    }
    if (candidate.length > targetMax) {
      lo = mid;
    } else if (candidate.length < targetMin) {
      hi = mid;
    } else {
      best = candidate;
      break;
    }
  }

  return best ?? ring;
}

function normalizeRingForD3(ring, isHole = false, decimals = 5) {
  if (!ring || ring.length < 4) return null;
  const deduped = [];
  for (const pt of ring) {
    const r = roundCoord(pt, decimals);
    const prev = deduped[deduped.length - 1];
    if (!prev || prev[0] !== r[0] || prev[1] !== r[1]) {
      deduped.push(r);
    }
  }
  if (deduped.length < 4) return null;
  const first = deduped[0];
  const last = deduped[deduped.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) {
    deduped.push([...first]);
  }
  if (deduped.length < 4) return null;

  const testFeature = {
    type: 'Feature',
    properties: {},
    geometry: { type: 'Polygon', coordinates: [deduped] },
  };
  const area = geoArea(testFeature);
  if (!isHole && area > Math.PI) {
    deduped.reverse();
  } else if (isHole && area < Math.PI) {
    deduped.reverse();
  }
  return deduped;
}

function processGeometry(geom, iso3) {
  const rawPolys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;

  // Calcula área esférica de cada polígono (normalizada para evitar inversão de winding)
  const withArea = rawPolys.map((poly) => {
    const rawArea = geoArea({
      type: 'Feature',
      properties: {},
      geometry: { type: 'Polygon', coordinates: poly },
    });
    return {
      poly,
      area: Math.min(rawArea, 4 * Math.PI - rawArea),
    };
  });
  withArea.sort((a, b) => b.area - a.area);

  const maxArea = withArea[0]?.area ?? 0;
  // Mantém polígonos com pelo menos 1% da área da ilha principal (ou até os 12 maiores)
  const kept = withArea
    .filter((item, idx) => idx === 0 || (item.area >= maxArea * 0.01 && idx < 12))
    .map((item, idx) => {
      const outer = item.poly[0];
      // Ilha principal: 35–75 vértices; ilhas secundárias: 14–32 vértices
      const minV = idx === 0 ? 35 : 14;
      const maxV = idx === 0 ? 75 : 32;
      const simplifiedOuter = simplifyClosedRing(outer, minV, maxV);
      const normOuter = normalizeRingForD3(simplifiedOuter, false, iso3 === 'VAT' ? 5 : 4);
      if (!normOuter) return null;
      return [normOuter];
    })
    .filter(Boolean);

  if (kept.length === 1) {
    return { type: 'Polygon', coordinates: kept[0] };
  }
  return { type: 'MultiPolygon', coordinates: kept };
}

async function fetchGeoBoundariesADM0(iso3) {
  const metaUrl = `https://www.geoboundaries.org/api/current/gbOpen/${iso3}/ADM0/`;
  const metaRes = await fetch(metaUrl);
  if (!metaRes.ok) {
    throw new Error(`Falha ao buscar metadados geoBoundaries para ${iso3}: HTTP ${metaRes.status}`);
  }
  const meta = await metaRes.json();
  const gjRes = await fetch(meta.gjDownloadURL);
  if (!gjRes.ok) {
    throw new Error(`Falha ao baixar GeoJSON para ${iso3}: HTTP ${gjRes.status}`);
  }
  const gj = await gjRes.json();
  const feature = gj.type === 'FeatureCollection' ? gj.features[0] : gj;
  if (!feature?.geometry) {
    throw new Error(`GeoJSON inválido para ${iso3}`);
  }
  return feature;
}

function getMaxRingVertices(geom) {
  const rings = geom.type === 'Polygon' ? [geom.coordinates[0]] : geom.coordinates.map((p) => p[0]);
  return Math.max(...rings.map((r) => r.length));
}

function getTotalVertices(geom) {
  const rings = geom.type === 'Polygon' ? [geom.coordinates[0]] : geom.coordinates.map((p) => p[0]);
  return rings.reduce((acc, r) => acc + r.length, 0);
}

async function main() {
  const countries = JSON.parse(fs.readFileSync(COUNTRIES_PATH, 'utf8'));
  const byIso = new Map(countries.map((c) => [c.id, c]));

  const features = [];
  for (const iso3 of TARGET_ISO3) {
    const country = byIso.get(iso3);
    if (!country) throw new Error(`País ${iso3} não encontrado em countries.json`);

    process.stdout.write(`Baixando ${iso3} (${country.namePt})... `);
    const rawFeat = await fetchGeoBoundariesADM0(iso3);
    const geom = processGeometry(rawFeat.geometry, iso3);

    const feat = {
      type: 'Feature',
      id: country.numericId,
      properties: {
        iso3: country.id,
        namePt: country.namePt,
        source: 'geoBoundaries-ADM0',
      },
      geometry: geom,
    };

    const maxV = getMaxRingVertices(geom);
    const totV = getTotalVertices(geom);
    const polys = geom.type === 'Polygon' ? 1 : geom.coordinates.length;
    console.log(`OK (${geom.type}, ${polys} poly(s), maxRing=${maxV}, total=${totV})`);
    features.push(feat);
  }

  const outCollection = {
    type: 'FeatureCollection',
    features,
  };

  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(outCollection), 'utf8');
  const sizeKb = (fs.statSync(OUTPUT_PATH).size / 1024).toFixed(2);
  console.log(`\nSalvo em ${OUTPUT_PATH} (${sizeKb} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
