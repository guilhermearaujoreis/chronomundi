import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as topojson from 'topojson-client';
import * as d3 from 'd3-geo';

import { computeDistractorPoints, computeSafeCentroid } from './lib/polygon-points.mjs';
import { AMERICAS_COUNTRIES } from './data-sources/americas.mjs';
import { OCEANIA_COUNTRIES } from './data-sources/oceania.mjs';
import { EUROPE_WEST_COUNTRIES } from './data-sources/europe-west.mjs';
import { EUROPE_EAST_COUNTRIES } from './data-sources/europe-east.mjs';
import { ASIA_WEST_CENTRAL_COUNTRIES } from './data-sources/asia-west-central.mjs';
import { ASIA_EAST_SOUTH_COUNTRIES } from './data-sources/asia-east-south.mjs';
import { AFRICA_NORTH_WEST_COUNTRIES } from './data-sources/africa-north-west.mjs';
import { AFRICA_CENTRAL_EAST_SOUTH_COUNTRIES } from './data-sources/africa-central-east-south.mjs';
import { HISTORICAL_PART1 } from './data-sources/historical-part1.mjs';
import { HISTORICAL_PART2 } from './data-sources/historical-part2.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const topo50 = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'node_modules/world-atlas/countries-50m.json'), 'utf8')
);
const supplemental = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/data/geo/supplemental-countries.json'), 'utf8')
);
const histPolygons = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/data/geo/historical-polygons.json'), 'utf8')
);
const features50 = topojson.feature(topo50, topo50.objects.countries).features;

function hashStr(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

/**
 * Deterministically rotates optionsPt so correctIndex is evenly distributed across 0, 1, 2, 3
 */
function permuteTriviaQuestion(q, seedKey) {
  const shift = hashStr(seedKey) % 4;
  if (shift === 0) return q;
  const opts = [...q.optionsPt];
  const newOpts = [0, 1, 2, 3].map((i) => opts[(i - shift + 4) % 4]);
  const newCorrect = (q.correctIndex + shift) % 4;
  return {
    questionPt: q.questionPt,
    optionsPt: newOpts,
    correctIndex: newCorrect,
  };
}

function permuteTriviaLayers(trivia, id) {
  return {
    facts: permuteTriviaQuestion(trivia.facts, `${id}:facts`),
    general: permuteTriviaQuestion(trivia.general, `${id}:general`),
    history: permuteTriviaQuestion(trivia.history, `${id}:history`),
  };
}

// 1. Assemble & validate 197 countries
const rawCountries = [
  ...AMERICAS_COUNTRIES,
  ...EUROPE_WEST_COUNTRIES,
  ...EUROPE_EAST_COUNTRIES,
  ...ASIA_WEST_CENTRAL_COUNTRIES,
  ...ASIA_EAST_SOUTH_COUNTRIES,
  ...AFRICA_NORTH_WEST_COUNTRIES,
  ...AFRICA_CENTRAL_EAST_SOUTH_COUNTRIES,
  ...OCEANIA_COUNTRIES,
];

console.log('Raw countries count:', rawCountries.length);
if (rawCountries.length !== 197) {
  throw new Error(`Expected 197 countries, got ${rawCountries.length}`);
}

const countryIds = new Set(rawCountries.map((c) => c.id));
if (countryIds.size !== 197) {
  throw new Error('Duplicate country ID detected!');
}

const compiledCountries = rawCountries
  .map((c) => {
    const matching50 = features50.filter((f) => f.id === c.numericId);
    const baseFeature =
      matching50.sort((a, b) => d3.geoArea(b) - d3.geoArea(a))[0] ||
      supplemental.features.find((f) => f.id === c.numericId);
    if (!baseFeature) {
      throw new Error(`No GeoJSON feature found for country ${c.id} (${c.numericId})`);
    }
    const silOverride = supplemental.features.find((f) => f.id === `${c.numericId}-silhouette`);
    const silFeature = silOverride || baseFeature;
    const secondaryFeature =
      silOverride && silOverride.properties?.source === '10m' ? null : baseFeature;

    // Validate neighbors exist
    for (const n of c.neighbors) {
      if (!countryIds.has(n) || n === c.id) {
        throw new Error(`Invalid neighbor '${n}' in country ${c.id}`);
      }
    }

    const centroid = computeSafeCentroid(silFeature);
    const distractorPoints = computeDistractorPoints(silFeature, c.capitalCoords, secondaryFeature);

    // Double-check 100% containment
    for (const pt of distractorPoints) {
      if (!d3.geoContains(silFeature, [pt[1], pt[0]])) {
        throw new Error(`Distractor point ${pt} outside silhouette polygon for ${c.id}`);
      }
    }

    const isoLower = c.iso2.toLowerCase();
    return {
      id: c.id,
      iso2: c.iso2,
      numericId: c.numericId,
      namePt: c.namePt,
      aliases: c.aliases,
      continent: c.continent,
      difficulty: c.difficulty,
      centroid,
      neighbors: c.neighbors,
      capital: c.capital,
      capitalCoords: c.capitalCoords,
      distractorPoints,
      areaKm2: c.areaKm2,
      topCities: c.topCities,
      population: c.population,
      currency: {
        namePt: c.currency[0],
        code: c.currency[1],
        symbol: c.currency[2],
      },
      gdpPerCapita: c.gdpPerCapita,
      flagUrl: `https://flagcdn.com/${isoLower}.svg`,
      emblemUrl: `https://mainfacts.com/media/images/coats_of_arms/${isoLower}.svg`,
      emblemDescription: c.emblemDescription,
      fallbackColors: c.fallbackColors,
      topLanguages: c.topLanguages,
      samplePhrase: {
        text: c.samplePhrase[0],
        translationPt: c.samplePhrase[1],
        language: c.samplePhrase[2],
      },
      landmark: {
        namePt: c.landmark[0],
        descriptionPt: c.landmark[1],
        imageUrl: c.landmark[2],
      },
      trivia: permuteTriviaLayers(c.trivia, c.id),
    };
  })
  .sort((a, b) => a.namePt.localeCompare(b.namePt, 'pt-BR'));

// 2. Assemble & validate 50 historical entities
const rawHistorical = [...HISTORICAL_PART1, ...HISTORICAL_PART2];
console.log('Raw historical count:', rawHistorical.length);
if (rawHistorical.length !== 50) {
  throw new Error(`Expected 50 historical territories, got ${rawHistorical.length}`);
}

const histIds = new Set(rawHistorical.map((h) => h.id));
if (histIds.size !== 50) {
  throw new Error('Duplicate historical ID detected!');
}

const compiledHistorical = rawHistorical.map((h) => {
  const feat = histPolygons[h.id];
  if (!feat) {
    throw new Error(`No historical polygon found for ${h.id}`);
  }

  for (const succ of h.successorCountryIds) {
    if (!countryIds.has(succ)) {
      throw new Error(`Invalid successorCountryId '${succ}' in ${h.id}`);
    }
  }

  const flagFile = path.join(ROOT, 'public/flags/historical', `${h.id}.svg`);
  const emblemFile = path.join(ROOT, 'public/emblems/historical', `${h.id}.svg`);
  const geoFile = path.join(ROOT, 'public/geo/historical', `${h.id}.geo.json`);
  if (!fs.existsSync(flagFile)) throw new Error(`Missing flag SVG: ${flagFile}`);
  if (!fs.existsSync(emblemFile)) throw new Error(`Missing emblem SVG: ${emblemFile}`);
  if (!fs.existsSync(geoFile)) throw new Error(`Missing geojson file: ${geoFile}`);

  const centroid = computeSafeCentroid(feat);
  const distractorPoints = computeDistractorPoints(feat, h.capitalCoords);

  for (const pt of distractorPoints) {
    if (!d3.geoContains(feat, [pt[1], pt[0]])) {
      throw new Error(`Distractor point ${pt} outside historical polygon for ${h.id}`);
    }
  }

  return {
    id: h.id,
    namePt: h.namePt,
    aliases: h.aliases,
    era: h.era,
    startYear: h.startYear,
    endYear: h.endYear,
    difficulty: h.difficulty,
    centroid,
    capital: h.capital,
    capitalCoords: h.capitalCoords,
    distractorPoints,
    flagPath: `/flags/historical/${h.id}.svg`,
    emblemPath: `/emblems/historical/${h.id}.svg`,
    emblemDescription: h.emblemDescription,
    fallbackColors: h.fallbackColors,
    successorCountryIds: h.successorCountryIds,
    customGeoJsonPath: `/geo/historical/${h.id}.geo.json`,
    historicalRivals: h.historicalRivals,
    governmentAndCurrency: h.governmentAndCurrency,
    landmark: {
      namePt: h.landmark[0],
      descriptionPt: h.landmark[1],
      imageUrl: h.landmark[2],
    },
    trivia: permuteTriviaLayers(h.trivia, h.id),
  };
});

fs.mkdirSync(path.join(ROOT, 'src/data'), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, 'src/data/countries.json'),
  JSON.stringify(compiledCountries, null, 2) + '\n'
);
fs.writeFileSync(
  path.join(ROOT, 'src/data/historical.json'),
  JSON.stringify(compiledHistorical, null, 2) + '\n'
);

console.log(
  `Successfully compiled ${compiledCountries.length} countries and ${compiledHistorical.length} historical territories with 100% verified polygon-interior distractorPoints!`
);
