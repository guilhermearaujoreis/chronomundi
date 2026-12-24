import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as topojson from 'topojson-client';
import * as d3 from 'd3-geo';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const topo50 = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'node_modules/world-atlas/countries-50m.json'), 'utf8')
);
const topo10 = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'node_modules/world-atlas/countries-10m.json'), 'utf8')
);

const features50 = topojson.feature(topo50, topo50.objects.countries).features;
const features10 = topojson.feature(topo10, topo10.objects.countries).features;

const ISO3_TO_NUM = {
  ATG:'028',ARG:'032',BHS:'044',BRB:'052',BLZ:'084',BOL:'068',BRA:'076',CAN:'124',CHL:'152',COL:'170',CRI:'188',CUB:'192',DMA:'212',DOM:'214',ECU:'218',SLV:'222',GRD:'308',GTM:'320',GUY:'328',HTI:'332',HND:'340',JAM:'388',MEX:'484',NIC:'558',PAN:'591',PRY:'600',PER:'604',KNA:'659',LCA:'662',VCT:'670',SUR:'740',TTO:'780',USA:'840',URY:'858',VEN:'862',
  ALB:'008',AND:'020',AUT:'040',BLR:'112',BEL:'056',BIH:'070',BGR:'100',HRV:'191',CYP:'196',CZE:'203',DNK:'208',EST:'233',FIN:'246',FRA:'250',DEU:'276',GRC:'300',HUN:'348',ISL:'352',IRL:'372',ITA:'380',XKX:'983',LVA:'428',LIE:'438',LTU:'440',LUX:'442',MLT:'470',MDA:'498',MCO:'492',MNE:'499',NLD:'528',MKD:'807',NOR:'578',POL:'616',PRT:'620',ROU:'642',RUS:'643',SMR:'674',SRB:'688',SVK:'703',SVN:'705',ESP:'724',SWE:'752',CHE:'756',UKR:'804',GBR:'826',VAT:'336',
  DZA:'012',AGO:'024',BEN:'204',BWA:'072',BFA:'854',BDI:'108',CPV:'132',CMR:'120',CAF:'140',TCD:'148',COM:'174',COG:'178',COD:'180',CIV:'384',DJI:'262',EGY:'818',GNQ:'226',ERI:'232',SWZ:'748',ETH:'231',GAB:'266',GMB:'270',GHA:'288',GIN:'324',GNB:'624',KEN:'404',LSO:'426',LBR:'430',LBY:'434',MDG:'450',MWI:'454',MLI:'466',MRT:'478',MUS:'480',MAR:'504',MOZ:'508',NAM:'516',NER:'562',NGA:'566',RWA:'646',STP:'678',SEN:'686',SYC:'690',SLE:'694',SOM:'706',ZAF:'710',SSD:'728',SDN:'729',TZA:'834',TGO:'768',TUN:'788',UGA:'800',ZMB:'894',ZWE:'716',
  AFG:'004',ARM:'051',AZE:'031',BHR:'048',BGD:'050',BTN:'064',BRN:'096',KHM:'116',CHN:'156',GEO:'268',IND:'356',IDN:'360',IRN:'364',IRQ:'368',ISR:'376',JPN:'392',JOR:'400',KAZ:'398',KWT:'414',KGZ:'417',LAO:'418',LBN:'422',MYS:'458',MDV:'462',MNG:'496',MMR:'104',NPL:'524',PRK:'408',OMN:'512',PAK:'586',PSE:'275',PHL:'608',QAT:'634',SAU:'682',SGP:'702',KOR:'410',LKA:'144',SYR:'760',TWN:'158',TJK:'762',THA:'764',TLS:'626',TUR:'792',TKM:'795',ARE:'784',UZB:'860',VNM:'704',YEM:'887',
  AUS:'036',FJI:'242',KIR:'296',MHL:'584',FSM:'583',NRU:'520',NZL:'554',PLW:'585',PNG:'598',WSM:'882',SLB:'090',TON:'776',TUV:'798',VUT:'548'
};

function roundCoord([lng, lat]) {
  return [Number(lng.toFixed(4)), Number(lat.toFixed(4))];
}

function normalizeRingForD3(ring, isHole = false) {
  if (ring.length < 4) return null;
  const closed = ring.map(roundCoord);
  const first = closed[0];
  const last = closed[closed.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) {
    closed.push([...first]);
  }
  if (closed.length < 4) return null;
  const testFeature = {
    type: 'Feature',
    properties: {},
    geometry: { type: 'Polygon', coordinates: [closed] },
  };
  const area = d3.geoArea(testFeature);
  if (!isHole && area > Math.PI) {
    closed.reverse();
  } else if (isHole && area < Math.PI) {
    closed.reverse();
  }
  return closed;
}

/**
 * Clips a closed 2D ring [lng, lat][] against half-plane: nx * lng + ny * lat <= c
 */
function clipRingHalfPlane(ring, nx, ny, c) {
  if (!ring || ring.length < 4) return [];
  const pts = ring.slice(0, -1); // open ring
  const out = [];
  const inside = (p) => nx * p[0] + ny * p[1] <= c + 1e-9;
  const intersect = (a, b) => {
    const da = nx * a[0] + ny * a[1] - c;
    const db = nx * b[0] + ny * b[1] - c;
    const denom = da - db;
    if (Math.abs(denom) < 1e-12) return a;
    const t = da / denom;
    return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
  };

  for (let i = 0; i < pts.length; i++) {
    const curr = pts[i];
    const prev = pts[(i + pts.length - 1) % pts.length];
    const currIn = inside(curr);
    const prevIn = inside(prev);
    if (currIn) {
      if (!prevIn) out.push(intersect(prev, curr));
      out.push(curr);
    } else if (prevIn) {
      out.push(intersect(prev, curr));
    }
  }
  if (out.length < 3) return [];
  out.push([...out[0]]);
  return out;
}

/**
 * Applies a half-plane constraint ONLY to polygon components whose centroid satisfies `when(centroid)`
 * If `when` is omitted, applies to all polygon components.
 */
function clipGeometryHalfPlane(geom, nx, ny, c, when = null) {
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
  const resultPolys = [];
  for (const poly of polys) {
    const singleFeat = { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: poly } };
    if (when && !when(d3.geoCentroid(singleFeat), d3.geoBounds(singleFeat))) {
      resultPolys.push(poly);
      continue;
    }
    const outer = clipRingHalfPlane(poly[0], nx, ny, c);
    const normOuter = normalizeRingForD3(outer, false);
    if (!normOuter) continue;
    const holes = [];
    for (let h = 1; h < poly.length; h++) {
      const clippedHole = clipRingHalfPlane(poly[h], nx, ny, c);
      const normHole = normalizeRingForD3(clippedHole, true);
      if (normHole) holes.push(normHole);
    }
    resultPolys.push([normOuter, ...holes]);
  }
  return {
    type: 'MultiPolygon',
    coordinates: resultPolys,
  };
}

function filterPolygonComponents(geom, predicate) {
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
  const filtered = polys.filter((poly) => {
    const feat = { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: poly } };
    return predicate(d3.geoCentroid(feat), d3.geoBounds(feat), d3.geoArea(feat));
  });
  return {
    type: 'MultiPolygon',
    coordinates: filtered,
  };
}

function mergeIsoCountries(isoList) {
  const wantedNums = new Set(isoList.map((iso) => ISO3_TO_NUM[iso]));
  const geoms = topo50.objects.countries.geometries.filter((g) => {
    if (g.id && wantedNums.has(g.id)) return true;
    if (!g.id && g.properties?.name === 'Kosovo' && wantedNums.has('983')) return true;
    return false;
  });
  if (geoms.length === 0) {
    throw new Error('No geometries matched for: ' + isoList.join(','));
  }
  return topojson.merge(topo50, geoms);
}

function combineGeometries(...geoms) {
  const allCoords = [];
  for (const g of geoms) {
    if (!g) continue;
    if (g.type === 'Polygon') {
      if (g.coordinates.length > 0) allCoords.push(g.coordinates);
    } else if (g.type === 'MultiPolygon') {
      for (const poly of g.coordinates) {
        if (poly.length > 0) allCoords.push(poly);
      }
    }
  }
  return {
    type: 'MultiPolygon',
    coordinates: allCoords,
  };
}

function clipBox(geom, minLng, minLat, maxLng, maxLat) {
  let g = clipGeometryHalfPlane(geom, -1, 0, -minLng); // lng >= minLng
  g = clipGeometryHalfPlane(g, 1, 0, maxLng);          // lng <= maxLng
  g = clipGeometryHalfPlane(g, 0, -1, -minLat);        // lat >= minLat
  g = clipGeometryHalfPlane(g, 0, 1, maxLat);          // lat <= maxLat
  return g;
}

// 1. Build supplemental-countries.json
// - Tuvalu ('798') from 10m
// - Kosovo ('983') from 50m
// - Clean silhouette overrides for FRA ('250'), NLD ('528'), NZL ('554'), PLW ('585'), TON ('776'), MDV ('462')
//   so remote specks or sparse 1:50m island counts don't shrink archipelagos or force overlapping clickable points
function cleanArchipelagoFrom10m(geom, maxPolys = 25, predicate = () => true) {
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
  const cleaned = [];
  for (const poly of polys) {
    const rawRing = poly[0].map(roundCoord);
    if (rawRing.length < 4) continue;
    const dedup = [rawRing[0]];
    for (let i = 1; i < rawRing.length; i++) {
      const prev = dedup[dedup.length - 1];
      if (rawRing[i][0] !== prev[0] || rawRing[i][1] !== prev[1]) {
        dedup.push(rawRing[i]);
      }
    }
    const normOuter = normalizeRingForD3(dedup, false);
    if (!normOuter) continue;
    const feat = {
      type: 'Feature',
      properties: {},
      geometry: { type: 'Polygon', coordinates: [normOuter] },
    };
    const area = d3.geoArea(feat);
    if (area <= 0 || area > 0.1) continue;
    if (!predicate(d3.geoCentroid(feat), area)) continue;
    cleaned.push({ coords: [normOuter], area });
  }
  cleaned.sort((a, b) => b.area - a.area);
  return {
    type: 'MultiPolygon',
    coordinates: cleaned.slice(0, maxPolys).map((item) => item.coords),
  };
}

const tuvalu10 = features10.find((f) => f.id === '798');
const palau10 = features10.find((f) => f.id === '585');
const tonga10 = features10.find((f) => f.id === '776');
const maldives10 = features10.find((f) => f.id === '462');
const kosovo50 = features50.find((f) => !f.id && f.properties?.name === 'Kosovo');
const france50 = features50.find((f) => f.id === '250');
const nld50 = features50.find((f) => f.id === '528');
const nzl50 = features50.find((f) => f.id === '554');

const franceMetro = filterPolygonComponents(
  france50.geometry,
  ([lng, lat]) => lng > -10 && lng < 12 && lat > 40 && lat < 53
);
const nldEuro = filterPolygonComponents(
  nld50.geometry,
  ([lng, lat]) => lng > 2 && lng < 8 && lat > 50 && lat < 55
);
const nzlMain = filterPolygonComponents(
  nzl50.geometry,
  ([lng, lat]) => lng > 165 && lng <= 180 && lat > -48.5 && lat < -33.5
);
const palauMain = cleanArchipelagoFrom10m(
  palau10.geometry,
  12,
  ([lng, lat]) => lng > 133.5 && lng < 135.5 && lat > 6.5 && lat < 8.5
);
const tongaMain = cleanArchipelagoFrom10m(
  tonga10.geometry,
  12,
  ([, lat]) => lat > -22.0 && lat < -18.0
);
const maldivesMain = cleanArchipelagoFrom10m(
  maldives10.geometry,
  24,
  ([lng, lat]) => lat > -1.0 && lat < 7.5 && lng > 72.5 && lng < 74.0
);

const supplementalCountries = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      id: '798',
      properties: { name: 'Tuvalu', role: 'missing-in-50m' },
      geometry: tuvalu10.geometry,
    },
    {
      type: 'Feature',
      id: '983',
      properties: { name: 'Kosovo', role: 'missing-id-in-50m' },
      geometry: kosovo50.geometry,
    },
    {
      type: 'Feature',
      id: '250-silhouette',
      properties: { name: 'France (Metropolitan)', role: 'silhouette-override' },
      geometry: franceMetro,
    },
    {
      type: 'Feature',
      id: '528-silhouette',
      properties: { name: 'Netherlands (European)', role: 'silhouette-override' },
      geometry: nldEuro,
    },
    {
      type: 'Feature',
      id: '554-silhouette',
      properties: { name: 'New Zealand (Main Islands)', role: 'silhouette-override' },
      geometry: nzlMain,
    },
    {
      type: 'Feature',
      id: '585-silhouette',
      properties: { name: 'Palau (Main Archipelago)', role: 'silhouette-override', source: '10m' },
      geometry: palauMain,
    },
    {
      type: 'Feature',
      id: '776-silhouette',
      properties: { name: 'Tonga (Main Archipelago)', role: 'silhouette-override', source: '10m' },
      geometry: tongaMain,
    },
    {
      type: 'Feature',
      id: '462-silhouette',
      properties: { name: 'Maldives (Main Atolls)', role: 'silhouette-override', source: '10m' },
      geometry: maldivesMain,
    },
  ],
};

fs.mkdirSync(path.join(ROOT, 'src/data/geo'), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, 'src/data/geo/supplemental-countries.json'),
  JSON.stringify(supplementalCountries)
);
console.log('Wrote supplemental-countries.json with', supplementalCountries.features.length, 'features.');

// 2. Build historically faithful polygons for the 50 historical entities
function buildHistoricalGeometries() {
  const out = {};

  // --- ANTIGUIDADE ---
  // 1. Império Romano (117 d.C.): Bacia do Mediterrâneo, Gália, Península Ibérica, Britânia até Muralha de Adriano, Balcãs, Anatólia, Levante, Nilo, Norte da África costeira
  {
    const core = filterPolygonComponents(
      mergeIsoCountries(['ITA','ESP','PRT','FRA','BEL','LUX','CHE','GRC','ALB','MKD','BGR','SVN','HRV','BIH','MNE','SRB','XKX','TUN','LBN','ISR','PSE','MLT','CYP','TUR','SYR','JOR']),
      ([lng, lat]) => lng > -12 && lng < 45 && lat > 28 && lat < 53
    );
    const britain = clipBox(mergeIsoCountries(['GBR']), -7, 49.5, 2.5, 55.0);
    const limes = clipBox(mergeIsoCountries(['DEU','AUT','HUN','ROU']), 5.5, 44.0, 26.5, 49.8);
    const northAfrica = clipBox(mergeIsoCountries(['MAR','DZA','LBY']), -10, 31.2, 25.5, 37.8);
    const egypt = combineGeometries(
      clipBox(mergeIsoCountries(['EGY']), 24.8, 29.5, 35.5, 32.0),
      clipBox(mergeIsoCountries(['EGY']), 29.5, 24.0, 35.0, 30.0)
    );
    const mesopotamia = clipBox(mergeIsoCountries(['IRQ']), 38.5, 31.0, 46.5, 37.5);
    out['imperio-romano'] = combineGeometries(core, britain, limes, northAfrica, egypt, mesopotamia);
  }

  // 2. Império Persa Aquemênida (500 a.C.): Irã, Iraque, Anatólia, Levante, Egito, Ásia Central sul, Paquistão ocidental/Afeganistão
  {
    const core = mergeIsoCountries(['IRN','IRQ','SYR','LBN','ISR','PSE','JOR','TUR','ARM','AZE','AFG','TKM']);
    const egypt = clipBox(mergeIsoCountries(['EGY']), 25.0, 24.0, 36.0, 32.0);
    const indus = clipBox(mergeIsoCountries(['PAK','UZB','TJK']), 58.0, 24.0, 72.5, 41.5);
    const thrace = clipBox(mergeIsoCountries(['BGR','GRC']), 22.5, 40.2, 28.5, 42.5);
    out['imperio-persa-aquemenida'] = combineGeometries(core, egypt, indus, thrace);
  }

  // 3. Império Sassânida (620 d.C.): Planalto Iraniano, Mesopotâmia, Cáucaso Sul, Ásia Central sudoeste, Golfo Pérsico
  {
    const core = mergeIsoCountries(['IRN','IRQ','ARM','AZE','AFG','BHR','KWT']);
    const transox = clipBox(mergeIsoCountries(['TKM','PAK','OMN','ARE']), 50.0, 22.5, 68.5, 40.0);
    out['imperio-sassanida'] = combineGeometries(core, transox);
  }

  // 4. Cartago (264 a.C.): Tunísia, costa da Argélia/Líbia/Marrocos, sul da Espanha, oeste da Sicília, Sardenha, Córsega, Baleares
  {
    const maghreb = combineGeometries(
      clipBox(mergeIsoCountries(['TUN']), 7.5, 32.0, 12.0, 37.6),
      clipBox(mergeIsoCountries(['DZA','MAR']), -6.0, 34.2, 8.5, 37.5),
      clipBox(mergeIsoCountries(['LBY']), 11.0, 31.0, 16.5, 33.5)
    );
    const iberia = clipBox(mergeIsoCountries(['ESP']), -7.5, 36.0, 4.5, 40.2);
    const islands = combineGeometries(
      clipBox(mergeIsoCountries(['ITA']), 8.0, 36.6, 13.8, 41.5), // Sardenha + Oeste da Sicília
      clipBox(mergeIsoCountries(['FRA']), 8.4, 41.3, 9.7, 43.1)   // Córsega
    );
    out['cartago'] = combineGeometries(maghreb, iberia, islands);
  }

  // 5. Egito Ptolomaico (300 a.C.): Vale e Delta do Nilo, Cirenaica, Levante Sul, Chipre
  {
    const egypt = combineGeometries(
      clipBox(mergeIsoCountries(['EGY']), 24.8, 28.5, 36.0, 32.0),
      clipBox(mergeIsoCountries(['EGY']), 29.0, 23.8, 36.0, 29.0)
    );
    const cyrenaica = clipBox(mergeIsoCountries(['LBY']), 19.5, 30.5, 25.2, 33.2);
    const levant = mergeIsoCountries(['ISR','PSE','LBN','CYP']);
    out['egito-ptolomaico'] = combineGeometries(egypt, cyrenaica, levant);
  }

  // 6. Antigo Egito (Novo Império, 1450 a.C.): Nilo até a Núbia (4ª Catarata) + Sinai + Canaã/Levante costeiro
  {
    const nile = combineGeometries(
      clipBox(mergeIsoCountries(['EGY']), 27.5, 22.0, 36.0, 31.8),
      clipBox(mergeIsoCountries(['SDN']), 29.5, 18.0, 34.5, 22.2)
    );
    const levant = mergeIsoCountries(['ISR','PSE','LBN']);
    out['antigo-egito'] = combineGeometries(nile, levant);
  }

  // 7. Império Macedônico (323 a.C.): Grécia/Macedônia, Anatólia, Levante, Egito, Mesopotâmia, Pérsia, Báctria e Vale do Indo
  {
    const core = mergeIsoCountries(['GRC','MKD','ALB','BGR','TUR','SYR','LBN','ISR','PSE','JOR','IRQ','IRN','ARM','AFG']);
    const egypt = clipBox(mergeIsoCountries(['EGY']), 25.5, 24.0, 35.5, 31.8);
    const east = clipBox(mergeIsoCountries(['PAK','TJK','UZB','TKM']), 56.0, 24.5, 74.0, 41.0);
    out['imperio-macedonico'] = combineGeometries(core, egypt, east);
  }

  // 8. Império Máuria (250 a.C.): Subcontinente Indiano (exceto extremo sul Tamil), Paquistão, Bangladesh e leste do Afeganistão
  {
    const sub = clipBox(mergeIsoCountries(['IND','PAK','BGD','NPL']), 61.0, 11.5, 93.0, 36.5);
    const afg = clipBox(mergeIsoCountries(['AFG']), 64.0, 29.0, 72.0, 35.5);
    out['imperio-mauria'] = combineGeometries(sub, afg);
  }

  // 9. Dinastia Han (100 a.C.): China própria + Corredor de Hexi / Bacia do Tarim + norte do Vietnã + norte da Coreia
  {
    const china = clipBox(mergeIsoCountries(['CHN']), 76.0, 18.0, 124.5, 43.0);
    const viet = clipBox(mergeIsoCountries(['VNM','PRK']), 103.0, 18.5, 128.0, 41.0);
    out['dinastia-han'] = combineGeometries(china, viet);
  }

  // 10. Reino de Axum (350 d.C.): Norte da Etiópia, Eritreia, Djibuti, leste do Sudão e costa do Iêmen
  {
    const horn = combineGeometries(
      mergeIsoCountries(['ERI','DJI']),
      clipBox(mergeIsoCountries(['ETH','SDN']), 33.0, 10.0, 43.5, 19.0),
      clipBox(mergeIsoCountries(['YEM']), 42.5, 12.5, 47.0, 16.5)
    );
    out['reino-de-axum'] = horn;
  }

  // --- IDADE MÉDIA ---
  // 11. Império Bizantino (555 / 1025 - Basílio II + Justiniano mediterrâneo oriental): Balcãs, Grécia, Anatólia, Sul da Itália, Chipre
  {
    const core = mergeIsoCountries(['GRC','TUR','BGR','MKD','ALB','SRB','MNE','BIH','HRV','CYP']);
    const southItaly = clipBox(mergeIsoCountries(['ITA']), 12.0, 36.5, 19.0, 42.0);
    const levantCoast = clipBox(mergeIsoCountries(['SYR']), 35.5, 34.8, 38.0, 37.0);
    const crimea = clipBox(mergeIsoCountries(['UKR']), 32.5, 44.3, 36.6, 45.3);
    out['imperio-bizantino'] = combineGeometries(core, southItaly, levantCoast, crimea);
  }

  // 12. Império Mongol (1279): Mongólia, China, Coreia, Ásia Central, Pérsia, Cáucaso, estepe russa/ucraniana (sem Sibéria Ártica)
  {
    const east = mergeIsoCountries(['MNG','CHN','KOR','PRK','KAZ','KGZ','UZB','TKM','TJK','AFG','IRN','IRQ','ARM','AZE','GEO']);
    const rusSteppe = clipBox(mergeIsoCountries(['RUS','UKR','BLR','MDA']), 26.0, 43.0, 136.0, 58.5);
    const anatolia = clipBox(mergeIsoCountries(['TUR']), 31.0, 37.0, 45.0, 42.0);
    out['imperio-mongol'] = combineGeometries(east, rusSteppe, anatolia);
  }

  // 13. Califado Abássida (850 d.C.): Iraque, Irã, Península Arábica, Levante, Egito, Tunísia/Argélia oriental, Transoxiana
  {
    const core = mergeIsoCountries(['IRQ','IRN','SYR','JOR','LBN','ISR','PSE','SAU','YEM','OMN','ARE','QAT','BHR','KWT','ARM','AZE','TKM','UZB']);
    const northAfrica = combineGeometries(
      clipBox(mergeIsoCountries(['EGY']), 25.0, 23.5, 36.5, 32.0),
      clipBox(mergeIsoCountries(['LBY','TUN','DZA']), 4.0, 30.0, 25.5, 37.6)
    );
    out['califado-abassida'] = combineGeometries(core, northAfrica);
  }

  // 14. Império Mali (1350): Mali ocidental/central, Senegal, Gâmbia, Guiné, sul da Mauritânia, oeste de Níger/Burkina Faso
  {
    const core = combineGeometries(
      mergeIsoCountries(['SEN','GMB','GIN','GNB']),
      clipBox(mergeIsoCountries(['MLI','MRT','BFA','NER','CIV']), -17.5, 9.5, 4.0, 18.5)
    );
    out['imperio-mali'] = core;
  }

  // 15. República de Veneza (1500): Vêneto/Friuli, Ístria, Costa da Dalmácia, Ilhas Jônicas, Creta e Chipre
  {
    const veneto = clipBox(mergeIsoCountries(['ITA']), 9.8, 44.8, 13.9, 46.7);
    const dalmatia = clipBox(mergeIsoCountries(['SVN','HRV','MNE']), 13.4, 42.1, 19.0, 45.7);
    const islands = combineGeometries(
      clipBox(mergeIsoCountries(['GRC']), 19.3, 34.8, 26.5, 39.9),
      mergeIsoCountries(['CYP'])
    );
    out['republica-de-veneza'] = combineGeometries(veneto, dalmatia, islands);
  }

  // 16. Califado Omíada (720 d.C.): Da Península Ibérica ao Vale do Indo através do Norte da África e Oriente Médio
  {
    const iberia = clipBox(mergeIsoCountries(['ESP','PRT']), -10.0, 36.0, 3.5, 42.5);
    const maghreb = combineGeometries(
      clipBox(mergeIsoCountries(['MAR','DZA','TUN','LBY']), -10.5, 30.0, 25.5, 37.6),
      clipBox(mergeIsoCountries(['EGY']), 25.0, 23.5, 36.5, 32.0)
    );
    const east = mergeIsoCountries(['SYR','LBN','ISR','PSE','JOR','IRQ','IRN','SAU','YEM','OMN','ARE','QAT','BHR','KWT','AFG','TKM','UZB','ARM','AZE']);
    const sindh = clipBox(mergeIsoCountries(['PAK']), 61.0, 23.5, 72.0, 32.5);
    out['califado-omiada'] = combineGeometries(iberia, maghreb, east, sindh);
  }

  // 17. Império Carolíngio (814 d.C.): França, Bélgica, Países Baixos, Luxemburgo, Suíça, Alemanha Ocidental/Central, Norte da Itália, Marca Espanhola
  {
    const france = filterPolygonComponents(
      mergeIsoCountries(['FRA','BEL','LUX','CHE','AUT','SVN']),
      ([lng, lat]) => lng > -6 && lng < 18 && lat > 42 && lat < 52
    );
    const nld = filterPolygonComponents(
      mergeIsoCountries(['NLD']),
      ([lng, lat]) => lng > 2 && lng < 8 && lat > 50 && lat < 55
    );
    const germany = clipBox(mergeIsoCountries(['DEU']), 5.8, 47.2, 12.6, 54.2);
    const northItaly = clipBox(mergeIsoCountries(['ITA']), 6.5, 41.4, 14.0, 47.1);
    const marca = clipBox(mergeIsoCountries(['ESP']), -1.5, 41.2, 3.5, 43.0);
    out['imperio-carolingio'] = combineGeometries(france, nld, germany, northItaly, marca);
  }

  // 18. Sacro Império Romano-Germânico (1600 / 1250): Alemanha, Áustria, Tchéquia, Suíça, Países Baixos, Bélgica, Luxemburgo, Eslovênia, Norte da Itália, Silésia/Pomerânia
  {
    const core = mergeIsoCountries(['DEU','AUT','CZE','CHE','BEL','LUX','SVN','LIE']);
    const nld = filterPolygonComponents(
      mergeIsoCountries(['NLD']),
      ([lng, lat]) => lng > 2 && lng < 8 && lat > 50 && lat < 55
    );
    const northItaly = clipBox(mergeIsoCountries(['ITA']), 6.6, 43.0, 13.9, 47.1);
    const silesia = clipBox(mergeIsoCountries(['POL','FRA']), 5.0, 45.0, 18.5, 54.5);
    out['sacro-imperio-romano-germanico'] = combineGeometries(core, nld, northItaly, silesia);
  }

  // 19. Império Khmer (1200): Camboja, Tailândia, Laos e sul do Vietnã
  {
    const core = mergeIsoCountries(['KHM','LAO']);
    const thai = clipBox(mergeIsoCountries(['THA']), 98.0, 11.0, 106.0, 19.8);
    const mekong = clipBox(mergeIsoCountries(['VNM']), 104.0, 8.5, 109.5, 14.5);
    out['imperio-khmer'] = combineGeometries(core, thai, mekong);
  }

  // 20. União de Kalmar (1400): Dinamarca, Noruega, Suécia, Finlândia e Islândia
  {
    out['uniao-de-kalmar'] = filterPolygonComponents(
      mergeIsoCountries(['DNK','NOR','SWE','FIN','ISL']),
      ([lng, lat]) => lat < 72.0 // Exclui Svalbard distante para destacar a Escandinávia e Islândia
    );
  }

  // --- ERA MODERNA ---
  // 21. Império Otomano (1683): Balcãs até Hungria, Anatólia, Levante, Mesopotâmia, Hejaz, Egito e Costa do Norte da África + Crimeia
  {
    const core = mergeIsoCountries(['TUR','GRC','BGR','MKD','ALB','SRB','XKX','MNE','BIH','ROU','MDA','SYR','LBN','ISR','PSE','JOR','IRQ','KWT','CYP']);
    const hungary = clipBox(mergeIsoCountries(['HUN','HRV','SVK']), 16.0, 44.5, 22.8, 48.6);
    const crimea = clipBox(mergeIsoCountries(['UKR']), 29.5, 44.3, 39.0, 47.6);
    const egyptHejaz = combineGeometries(
      clipBox(mergeIsoCountries(['EGY']), 25.0, 24.0, 36.5, 32.0),
      clipBox(mergeIsoCountries(['SAU','YEM']), 34.5, 13.0, 44.5, 29.5)
    );
    const barbary = clipBox(mergeIsoCountries(['LBY','TUN','DZA']), -2.0, 31.0, 25.2, 37.6);
    out['imperio-otomano'] = combineGeometries(core, hungary, crimea, egyptHejaz, barbary);
  }

  // 22. Império Inca (Tawantinsuyo, 1525): Cordilheira e costa andina do sul da Colômbia ao centro do Chile
  {
    const north = combineGeometries(
      clipBox(mergeIsoCountries(['COL']), -79.0, 0.0, -75.5, 2.2),
      clipBox(mergeIsoCountries(['ECU']), -81.5, -5.2, -77.0, 1.5)
    );
    const peruBol = combineGeometries(
      clipBox(mergeIsoCountries(['PER']), -81.5, -18.5, -68.5, -3.0),
      clipBox(mergeIsoCountries(['BOL']), -69.8, -22.9, -63.5, -10.5)
    );
    const south = combineGeometries(
      clipBox(mergeIsoCountries(['CHL']), -74.0, -35.5, -67.0, -17.5),
      clipBox(mergeIsoCountries(['ARG']), -70.0, -33.5, -64.0, -21.5)
    );
    out['imperio-inca'] = combineGeometries(north, peruBol, south);
  }

  // 23. Império Asteca (1519): México Central e Meridional entre o Golfo e o Pacífico
  {
    out['imperio-asteca'] = clipBox(mergeIsoCountries(['MEX']), -103.5, 15.0, -94.0, 22.2);
  }

  // 24. Império Português (Metrópole + Brasil + Angola + Moçambique + Cabo Verde + Guiné-Bissau + São Tomé + Timor)
  {
    const prt = filterPolygonComponents(mergeIsoCountries(['PRT']), ([lng]) => lng > -11);
    const overseas = mergeIsoCountries(['BRA','AGO','MOZ','GNB','CPV','STP','TLS']);
    out['imperio-portugues'] = combineGeometries(prt, overseas);
  }

  // 25. Império Espanhol (Vice-Reinos das Américas + Espanha): Espanha + Hispano-América continental e caribenha
  {
    out['imperio-espanhol'] = mergeIsoCountries([
      'ESP','MEX','GTM','HND','SLV','NIC','CRI','PAN','CUB','DOM',
      'COL','VEN','ECU','PER','BOL','CHL','ARG','PRY','URY'
    ]);
  }

  // 26. União Ibérica (Península Ibérica unificada 1580-1640)
  {
    out['uniao-iberica'] = filterPolygonComponents(
      mergeIsoCountries(['ESP','PRT']),
      ([lng, lat]) => lng > -11 && lat > 35
    );
  }

  // 27. República das Duas Nações (Polônia-Lituânia, 1618): Polônia, Lituânia, Bielorrússia, Letônia, parte da Ucrânia
  {
    const core = mergeIsoCountries(['LTU','BLR','LVA']);
    const poland = clipBox(mergeIsoCountries(['POL']), 15.5, 49.0, 24.5, 55.0);
    const ukraine = clipBox(mergeIsoCountries(['UKR']), 22.0, 47.5, 35.5, 52.5);
    out['republica-das-duas-nacoes'] = combineGeometries(core, poland, ukraine);
  }

  // 28. Império Mogol (1700): Índia, Paquistão, Bangladesh e leste do Afeganistão
  {
    const core = clipBox(mergeIsoCountries(['IND','PAK','BGD']), 61.0, 10.0, 93.0, 36.5);
    const kabul = clipBox(mergeIsoCountries(['AFG']), 65.0, 31.0, 71.8, 35.5);
    out['imperio-mogol'] = combineGeometries(core, kabul);
  }

  // 29. Xogunato Tokugawa (1603-1868): Honshu, Kyushu, Shikoku e sul de Hokkaido
  {
    out['xogunato-tokugawa'] = filterPolygonComponents(
      mergeIsoCountries(['JPN']),
      ([lng, lat]) => lng > 128 && lng < 146 && lat > 30 && lat < 43.8
    );
  }

  // 30. República das Sete Províncias Unidas (Países Baixos Europeus)
  {
    out['republica-das-provincias-unidas'] = nldEuro;
  }

  // --- SÉCULO XIX ---
  // 31. Império Austro-Húngaro (1914): Áustria, Hungria, Tchéquia, Eslováquia, Eslovênia, Croácia, Bósnia + Transilvânia + Galícia + Voivodina + Trentino
  {
    const core = mergeIsoCountries(['AUT','HUN','CZE','SVK','SVN','HRV','BIH']);
    const transylvania = clipBox(mergeIsoCountries(['ROU']), 20.2, 44.6, 26.5, 48.3);
    const galicia = clipBox(mergeIsoCountries(['POL','UKR']), 18.8, 47.7, 26.5, 50.6);
    const vojvodina = clipBox(mergeIsoCountries(['SRB']), 18.8, 44.7, 21.6, 46.2);
    const trentino = clipBox(mergeIsoCountries(['ITA']), 10.4, 45.6, 13.9, 47.1);
    out['imperio-austro-hungaro'] = combineGeometries(core, transylvania, galicia, vojvodina, trentino);
  }

  // 32. Império Alemão (1871-1914): Alemanha + Alsácia-Lorena + Prússia Ocidental/Oriental/Silésia/Pomerânia + Kaliningrado
  {
    const deu = mergeIsoCountries(['DEU']);
    const eastPrussia = combineGeometries(
      clipBox(mergeIsoCountries(['POL']), 14.0, 50.0, 23.0, 54.9),
      clipBox(mergeIsoCountries(['RUS']), 19.2, 54.2, 23.0, 55.4) // Kaliningrado
    );
    const alsace = clipBox(mergeIsoCountries(['FRA']), 5.9, 47.4, 8.3, 49.5);
    out['imperio-alemao'] = combineGeometries(deu, eastPrussia, alsace);
  }

  // 33. Reino da Prússia (1870): Norte da Alemanha (acima de 49.8°N) + Silésia/Pomerânia/Prússia Oriental e Ocidental
  {
    const northDeu = clipBox(mergeIsoCountries(['DEU']), 5.8, 49.7, 15.2, 55.1);
    const eastPrussia = combineGeometries(
      clipBox(mergeIsoCountries(['POL']), 14.0, 49.8, 23.0, 54.9),
      clipBox(mergeIsoCountries(['RUS']), 19.2, 54.2, 23.0, 55.4)
    );
    out['reino-da-prussia'] = combineGeometries(northDeu, eastPrussia);
  }

  // 34. Império do Brasil (1822-1889): Território brasileiro (sem o Acre adquirido em 1903, recortando oeste de -70.5 no Acre)
  {
    const bra = mergeIsoCountries(['BRA']);
    // Recorta o extremo ocidental do Acre para fidelidade histórica ao século XIX
    out['imperio-do-brasil'] = clipGeometryHalfPlane(
      bra,
      -1,
      -0.6,
      74.5
    );
  }

  // 35. Grã-Colômbia (1819-1831): Colômbia, Venezuela, Equador e Panamá
  {
    out['gra-colombia'] = mergeIsoCountries(['COL','VEN','ECU','PAN']);
  }

  // 36. Dinastia Qing (1820): China, Mongólia, Taiwan + Manchúria Exterior
  {
    const core = mergeIsoCountries(['CHN','MNG','TWN']);
    const outerManchuria = clipBox(mergeIsoCountries(['RUS']), 126.0, 42.3, 141.5, 55.0);
    out['dinastia-qing'] = combineGeometries(core, outerManchuria);
  }

  // 37. Império Britânico (1920): Reino Unido, Canadá, Índia/Paquistão/Bangladesh/Myanmar, Austrália, Nova Zelândia, corredor africano Cairo-Cabo + Nigéria
  {
    out['imperio-britanico'] = mergeIsoCountries([
      'GBR','IRL','CAN','AUS','NZL','IND','PAK','BGD','MMR','LKA','MYS',
      'EGY','SDN','SSD','UGA','KEN','TZA','ZMB','ZWE','BWA','ZAF','NGA','GHA'
    ]);
  }

  // 38. Império Russo (1914): URSS + Finlândia + Polônia central ("Polônia do Congresso")
  {
    const ussr = mergeIsoCountries([
      'RUS','UKR','BLR','MDA','EST','LVA','LTU','GEO','ARM','AZE',
      'KAZ','UZB','TKM','KGZ','TJK','FIN'
    ]);
    const congressPoland = clipBox(mergeIsoCountries(['POL']), 17.8, 50.2, 24.2, 54.4);
    out['imperio-russo'] = combineGeometries(ussr, congressPoland);
  }

  // 39. Império Coreano (1897-1910): Península Coreana unificada
  {
    out['imperio-coreano'] = mergeIsoCountries(['KOR','PRK']);
  }

  // 40. Confederação Peru-Boliviana (1836-1839): Peru + Bolívia (incluindo litoral do Atacama histórico)
  {
    const core = mergeIsoCountries(['PER','BOL']);
    const atacama = clipBox(mergeIsoCountries(['CHL']), -71.5, -24.0, -67.0, -17.5);
    out['confederacao-peru-boliviana'] = combineGeometries(core, atacama);
  }

  // 41. Reino da Sardenha (Piemonte-Sardenha, 1850): Ilha da Sardenha + Piemonte/Ligúria/Saboia
  {
    const sardinia = clipBox(mergeIsoCountries(['ITA']), 8.0, 38.8, 10.0, 41.4);
    const piedmont = combineGeometries(
      clipBox(mergeIsoCountries(['ITA']), 6.5, 43.7, 9.5, 46.5),
      clipBox(mergeIsoCountries(['FRA']), 5.7, 43.6, 7.7, 46.4)
    );
    out['reino-da-sardenha'] = combineGeometries(sardinia, piedmont);
  }

  // --- SÉCULO XX ---
  // 42. URSS (1922-1991): 15 Repúblicas Soviéticas
  {
    out['urss'] = mergeIsoCountries([
      'RUS','UKR','BLR','MDA','EST','LVA','LTU','GEO','ARM','AZE',
      'KAZ','UZB','TKM','KGZ','TJK'
    ]);
  }

  // 43. Iugoslávia (1945-1992): Sérvia, Croácia, Bósnia, Eslovênia, Macedônia do Norte, Montenegro, Kosovo
  {
    out['iugoslavia'] = mergeIsoCountries(['SRB','HRV','BIH','SVN','MKD','MNE','XKX']);
  }

  // 44. Tchecoslováquia (1918-1992): Tchéquia + Eslováquia
  {
    out['tchecoslovaquia'] = mergeIsoCountries(['CZE','SVK']);
  }

  // 45. Alemanha Oriental (RDA, 1949-1990): Leste da Alemanha (Brandemburgo, Saxônia, Turíngia, Mecklemburgo, Saxônia-Anhalt)
  {
    let gdr = clipBox(mergeIsoCountries(['DEU']), 10.4, 50.2, 15.1, 54.8);
    // Corta a Baviera ao sul-oeste usando semiplano diagonal
    gdr = clipGeometryHalfPlane(gdr, -0.5, -1, -56.0); // 0.5*lng + lat >= 56.0 -> -0.5*lng - lat <= -56
    out['alemanha-oriental'] = gdr;
  }

  // 46. Império Etíope (1952-1974): Etiópia + Eritreia federada
  {
    out['imperio-etiope'] = mergeIsoCountries(['ETH','ERI']);
  }

  // 47. Império Japonês (1930 - Arquipélago Japonês + Coreia + Taiwan + Sacalina do Sul)
  {
    const core = mergeIsoCountries(['JPN','KOR','PRK','TWN']);
    const karafuto = clipBox(mergeIsoCountries(['RUS']), 141.5, 45.8, 145.0, 50.0);
    out['imperio-japones'] = combineGeometries(core, karafuto);
  }

  // 48. Vietnã do Sul (1955-1975): Vietnã ao sul do Paralelo 17°N
  {
    out['vietna-do-sul'] = clipBox(mergeIsoCountries(['VNM']), 103.5, 8.3, 110.0, 17.0);
  }

  // 49. República Árabe Unida (1958-1961): Egito + Síria
  {
    out['republica-arabe-unida'] = mergeIsoCountries(['EGY','SYR']);
  }

  // 50. Iêmen do Sul (República Democrática Popular do Iêmen, 1967-1990): Áden, Hadramaute e Socotra
  {
    let sy = mergeIsoCountries(['YEM']);
    // Mantém o sul e o leste (Áden + Hadramaute + Socotra): lng - 1.2*lat >= 25.5 -> -lng + 1.2*lat <= -25.5
    sy = clipGeometryHalfPlane(sy, -1, 1.25, -23.8);
    out['iemen-do-sul'] = sy;
  }

  // --- LOTE 1 (+25 ENTIDADES HISTÓRICAS) ---
  // Helper de simplificação leve (Ramer-Douglas-Peucker) para manter o bundle enxuto
  function simplifyRingDP(ring, tol = 0.03) {
    if (!ring || ring.length <= 8) return ring;
    const sqTol = tol * tol;
    const pts = ring.slice(0, -1);
    const keep = new Uint8Array(pts.length);
    keep[0] = 1;
    keep[pts.length - 1] = 1;
    const stack = [[0, pts.length - 1]];
    while (stack.length > 0) {
      const [first, last] = stack.pop();
      let maxDist = 0;
      let index = 0;
      const [ax, ay] = pts[first];
      const [bx, by] = pts[last];
      const dx = bx - ax;
      const dy = by - ay;
      const lenSq = dx * dx + dy * dy;
      for (let i = first + 1; i < last; i++) {
        const [px, py] = pts[i];
        let distSq;
        if (lenSq === 0) {
          distSq = (px - ax) ** 2 + (py - ay) ** 2;
        } else {
          const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
          const projX = ax + t * dx;
          const projY = ay + t * dy;
          distSq = (px - projX) ** 2 + (py - projY) ** 2;
        }
        if (distSq > maxDist) {
          maxDist = distSq;
          index = i;
        }
      }
      if (maxDist > sqTol) {
        keep[index] = 1;
        stack.push([first, index], [index, last]);
      }
    }
    const simplified = [];
    for (let i = 0; i < pts.length; i++) {
      if (keep[i]) simplified.push(pts[i]);
    }
    if (simplified.length < 4) return ring;
    simplified.push([...simplified[0]]);
    return simplified;
  }

  function simplifyGeom(geom, tol = 0.03) {
    const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
    const outPolys = [];
    for (const poly of polys) {
      const outer = normalizeRingForD3(simplifyRingDP(poly[0], tol), false);
      if (!outer) continue;
      const holes = [];
      for (let h = 1; h < poly.length; h++) {
        const hole = normalizeRingForD3(simplifyRingDP(poly[h], tol), true);
        if (hole) holes.push(hole);
      }
      outPolys.push([outer, ...holes]);
    }
    return { type: 'MultiPolygon', coordinates: outPolys };
  }

  // 51. Império Neobabilônico (626-539 a.C.)
  {
    const core = mergeIsoCountries(['IRQ','SYR','LBN','ISR','PSE','JOR','KWT']);
    const tayma = clipBox(mergeIsoCountries(['SAU']), 34.5, 25.0, 44.0, 32.0);
    const cilicia = clipBox(mergeIsoCountries(['TUR']), 35.0, 36.0, 42.0, 38.0);
    out['imperio-neobabilonico'] = simplifyGeom(combineGeometries(core, tayma, cilicia));
  }

  // 52. Império Neoassírio (911-609 a.C.)
  {
    const core = mergeIsoCountries(['IRQ','SYR','LBN','ISR','PSE','JOR','KWT']);
    const anatolia = clipBox(mergeIsoCountries(['TUR']), 34.0, 36.0, 44.5, 39.2);
    const zagros = clipBox(mergeIsoCountries(['IRN']), 44.0, 31.0, 49.5, 38.0);
    const egypt = clipBox(mergeIsoCountries(['EGY']), 29.0, 26.0, 35.0, 31.8);
    out['imperio-neoassirio'] = simplifyGeom(combineGeometries(core, anatolia, zagros, egypt));
  }

  // 53. Império Hitita (1650-1178 a.C.)
  {
    const anatolia = clipBox(mergeIsoCountries(['TUR']), 27.5, 36.0, 40.5, 42.0);
    const northSyria = clipBox(mergeIsoCountries(['SYR']), 35.5, 34.5, 39.5, 37.5);
    out['imperio-hitita'] = simplifyGeom(combineGeometries(anatolia, northSyria));
  }

  // 54. Império Gupta (320-550 d.C.)
  {
    const indiaBgd = clipBox(mergeIsoCountries(['IND','BGD']), 68.0, 16.0, 92.5, 32.5);
    const punjab = clipBox(mergeIsoCountries(['PAK']), 69.0, 24.0, 75.5, 32.5);
    out['imperio-gupta'] = simplifyGeom(combineGeometries(indiaBgd, punjab));
  }

  // 55. Império Parta (247 a.C.-224 d.C.)
  {
    const core = mergeIsoCountries(['IRN','IRQ','TKM','ARM','AZE']);
    const east = clipBox(mergeIsoCountries(['AFG','PAK']), 60.5, 25.0, 67.5, 36.5);
    out['imperio-parta'] = simplifyGeom(combineGeometries(core, east));
  }

  // 56. Dinastia Tang (618-907 d.C.)
  {
    const chn = mergeIsoCountries(['CHN']);
    const tarimWest = clipBox(mergeIsoCountries(['KGZ','KAZ','UZB']), 68.0, 39.0, 82.0, 46.0);
    const annam = clipBox(mergeIsoCountries(['VNM']), 102.0, 17.5, 108.5, 23.5);
    out['dinastia-tang'] = simplifyGeom(combineGeometries(chn, tarimWest, annam), 0.04);
  }

  // 57. Rus de Kiev (882-1240)
  {
    const core = mergeIsoCountries(['UKR','BLR']);
    const rusWest = clipBox(mergeIsoCountries(['RUS']), 27.5, 48.0, 44.0, 61.5);
    out['rus-de-kiev'] = simplifyGeom(combineGeometries(core, rusWest), 0.04);
  }

  // 58. Império Timúrida (1370-1507)
  {
    const core = mergeIsoCountries(['UZB','TKM','IRN','AFG','IRQ','ARM','AZE']);
    const east = clipBox(mergeIsoCountries(['PAK','TJK','KGZ']), 66.0, 29.0, 74.5, 41.5);
    out['imperio-timurida'] = simplifyGeom(combineGeometries(core, east), 0.04);
  }

  // 59. Sultanato Mameluco (1250-1517)
  {
    const core = mergeIsoCountries(['EGY','SYR','LBN','ISR','PSE','JOR']);
    const hejaz = clipBox(mergeIsoCountries(['SAU']), 34.5, 19.5, 41.5, 29.5);
    const cilicia = clipBox(mergeIsoCountries(['TUR']), 34.5, 36.0, 38.5, 38.0);
    out['sultanato-mameluco'] = simplifyGeom(combineGeometries(core, hejaz, cilicia));
  }

  // 60. Império Songhai (1464-1591)
  {
    const core = mergeIsoCountries(['MLI','NER','BFA']);
    const south = clipBox(mergeIsoCountries(['NGA','BEN']), 0.8, 9.5, 9.0, 14.0);
    out['imperio-songhai'] = simplifyGeom(combineGeometries(core, south));
  }

  // 61. Dinastia Ming (1368-1644)
  {
    out['dinastia-ming'] = simplifyGeom(clipBox(mergeIsoCountries(['CHN']), 97.5, 18.0, 130.0, 44.0), 0.04);
  }

  // 62. Império Safávida (1501-1736)
  {
    const core = mergeIsoCountries(['IRN','AZE','ARM']);
    const georgia = clipBox(mergeIsoCountries(['GEO']), 42.5, 41.0, 46.8, 43.0);
    const khorasan = clipBox(mergeIsoCountries(['AFG']), 60.5, 29.5, 66.0, 36.0);
    const mesopotamia = clipBox(mergeIsoCountries(['IRQ']), 43.5, 30.0, 48.8, 37.0);
    out['imperio-safavida'] = simplifyGeom(combineGeometries(core, georgia, khorasan, mesopotamia));
  }

  // 63. Reino da França (Antigo Regime)
  {
    out['reino-da-franca'] = simplifyGeom(
      filterPolygonComponents(
        mergeIsoCountries(['FRA']),
        ([lng, lat]) => lng > -6 && lng < 10 && lat > 41 && lat < 52
      )
    );
  }

  // 64. Império Sueco (1611-1721)
  {
    const core = mergeIsoCountries(['SWE','FIN','EST','LVA']);
    const ingria = clipBox(mergeIsoCountries(['RUS']), 27.5, 58.5, 34.5, 62.5);
    const pomerania = clipBox(mergeIsoCountries(['DEU']), 12.0, 53.5, 14.5, 54.8);
    out['imperio-sueco'] = simplifyGeom(combineGeometries(core, ingria, pomerania), 0.04);
  }

  // 65. Reino de Joseon (1392-1897)
  {
    out['reino-de-joseon'] = simplifyGeom(mergeIsoCountries(['KOR','PRK']));
  }

  // 66. Primeiro Império Francês (1804-1815)
  {
    const west = filterPolygonComponents(
      mergeIsoCountries(['FRA','BEL','LUX','CHE','SVN']),
      ([lng, lat]) => lng > -6 && lng < 17 && lat > 41 && lat < 52
    );
    const rhine = clipBox(mergeIsoCountries(['DEU']), 5.8, 47.5, 10.5, 54.2);
    const italy = clipBox(mergeIsoCountries(['ITA']), 6.6, 41.2, 13.9, 47.1);
    const illyria = clipBox(mergeIsoCountries(['HRV']), 13.5, 42.5, 16.5, 46.2);
    out['primeiro-imperio-frances'] = simplifyGeom(combineGeometries(west, nldEuro, rhine, italy, illyria));
  }

  // 67. Primeiro Império Mexicano (1821-1823)
  {
    const south = mergeIsoCountries(['MEX','GTM','BLZ','SLV','HND','NIC','CRI']);
    const north = clipBox(mergeIsoCountries(['USA']), -124.5, 25.8, -93.5, 42.0);
    out['primeiro-imperio-mexicano'] = simplifyGeom(combineGeometries(south, north), 0.04);
  }

  // 68. República do Texas (1836-1845)
  {
    out['republica-do-texas'] = simplifyGeom(clipBox(mergeIsoCountries(['USA']), -106.6, 25.8, -93.5, 36.5));
  }

  // 69. Reino das Duas Sicílias (1816-1861)
  {
    out['reino-das-duas-sicilias'] = simplifyGeom(clipBox(mergeIsoCountries(['ITA']), 12.2, 36.5, 18.6, 42.2));
  }

  // 70. Dinastia Qajar (1789-1925)
  {
    const irn = mergeIsoCountries(['IRN']);
    const caucasus = clipBox(mergeIsoCountries(['ARM','AZE']), 44.5, 38.5, 49.0, 40.5);
    out['dinastia-qajar'] = simplifyGeom(combineGeometries(irn, caucasus));
  }

  // 71. República da China (1912-1949)
  {
    out['republica-da-china'] = simplifyGeom(mergeIsoCountries(['CHN','TWN']), 0.04);
  }

  // 72. Tibete (1912-1951)
  {
    out['tibete'] = simplifyGeom(clipBox(mergeIsoCountries(['CHN']), 78.0, 27.0, 99.0, 36.5));
  }

  // 73. Zaire (1971-1997)
  {
    out['zaire'] = simplifyGeom(mergeIsoCountries(['COD']));
  }

  // 74. Iêmen do Norte (República Árabe do Iêmen, 1962-1990)
  {
    out['iemen-do-norte'] = simplifyGeom(clipGeometryHalfPlane(mergeIsoCountries(['YEM']), 1, -1.25, 25.5));
  }

  // 75. Reino do Laos (1947-1975)
  {
    out['reino-do-laos'] = simplifyGeom(mergeIsoCountries(['LAO']));
  }

  // === LOTE 2 (+25 entidades) ===

  // 76. Dinastia Qin (221 a.C.-206 a.C.)
  {
    out['dinastia-qin'] = simplifyGeom(clipBox(mergeIsoCountries(['CHN']), 98.0, 20.0, 124.5, 42.0), 0.04);
  }

  // 77. Reino de Cuxe (1070 a.C.-350 d.C.)
  {
    const sdn = mergeIsoCountries(['SDN']);
    const lowerNubia = clipBox(mergeIsoCountries(['EGY']), 28.0, 21.8, 35.5, 24.5);
    out['reino-de-cuxe'] = simplifyGeom(combineGeometries(sdn, lowerNubia), 0.04);
  }

  // 78. Império Selêucida (312 a.C.-63 a.C.)
  {
    const core = mergeIsoCountries(['SYR','IRQ','IRN','LBN','JOR','KWT','TKM']);
    const anatolia = clipBox(mergeIsoCountries(['TUR']), 34.5, 36.0, 44.5, 40.5);
    const bactria = clipBox(mergeIsoCountries(['AFG']), 60.5, 30.0, 67.5, 37.5);
    out['imperio-seleucida'] = simplifyGeom(combineGeometries(core, anatolia, bactria), 0.04);
  }

  // 79. Reino da Armênia (Artáxida, 189 a.C.-12 d.C.)
  {
    const arm = mergeIsoCountries(['ARM']);
    const sophene = clipBox(mergeIsoCountries(['TUR']), 38.5, 37.2, 44.8, 41.0);
    const atropatene = clipBox(mergeIsoCountries(['AZE']), 44.7, 38.8, 48.2, 41.2);
    const northSyria = clipBox(mergeIsoCountries(['SYR']), 36.2, 35.8, 41.5, 37.3);
    out['reino-da-armenia'] = simplifyGeom(combineGeometries(arm, sophene, atropatene, northSyria));
  }

  // 80. Atenas Clássica / Liga de Delos (478 a.C.-404 a.C.)
  {
    const greece = clipBox(mergeIsoCountries(['GRC']), 22.8, 36.2, 26.8, 41.2);
    const ionia = clipBox(mergeIsoCountries(['TUR']), 26.0, 36.8, 28.0, 40.4);
    out['atenas-classica'] = simplifyGeom(combineGeometries(greece, ionia), 0.02);
  }

  // 81. Califado Fatímida (909-1171)
  {
    const core = mergeIsoCountries(['EGY','TUN','LBY','ISR','PSE','LBN','JOR','SYR']);
    const hejaz = clipBox(mergeIsoCountries(['SAU']), 34.5, 19.5, 41.5, 29.5);
    const sicily = clipBox(mergeIsoCountries(['ITA']), 12.2, 36.5, 15.8, 38.4);
    out['califado-fatimida'] = simplifyGeom(combineGeometries(core, hejaz, sicily), 0.04);
  }

  // 82. Império Chola (848-1279)
  {
    const southIndia = clipBox(mergeIsoCountries(['IND']), 74.5, 8.0, 86.5, 20.5);
    const lka = mergeIsoCountries(['LKA']);
    out['imperio-chola'] = simplifyGeom(combineGeometries(southIndia, lka));
  }

  // 83. Império Majapahit (1293-1527)
  {
    const idn = clipBox(mergeIsoCountries(['IDN']), 95.0, -11.0, 132.0, 6.0);
    const mys = mergeIsoCountries(['MYS']);
    out['imperio-majapahit'] = simplifyGeom(combineGeometries(idn, mys), 0.04);
  }

  // 84. Sultanato de Délhi (1206-1526)
  {
    const core = mergeIsoCountries(['PAK','BGD']);
    const northIndia = clipBox(mergeIsoCountries(['IND']), 68.0, 17.5, 92.5, 34.5);
    out['sultanato-de-deli'] = simplifyGeom(combineGeometries(core, northIndia), 0.04);
  }

  // 85. Grão-Ducado da Lituânia (1236-1795)
  {
    const core = mergeIsoCountries(['LTU','BLR','UKR']);
    const podlasie = clipBox(mergeIsoCountries(['POL']), 21.5, 50.0, 24.5, 54.5);
    out['grao-ducado-da-lituania'] = simplifyGeom(combineGeometries(core, podlasie), 0.04);
  }

  // 86. Império Marata (1674-1818)
  {
    out['imperio-marata'] = simplifyGeom(clipBox(mergeIsoCountries(['IND']), 68.5, 12.0, 86.0, 31.5), 0.04);
  }

  // 87. República de Gênova (1005-1797)
  {
    const liguria = clipBox(mergeIsoCountries(['ITA']), 7.5, 43.7, 10.1, 44.8);
    const corsica = clipBox(mergeIsoCountries(['FRA']), 8.5, 41.3, 9.6, 43.05);
    out['republica-de-genova'] = simplifyGeom(combineGeometries(liguria, corsica), 0.02);
  }

  // 88. Reino de Ayutthaya (1351-1767)
  {
    const core = mergeIsoCountries(['THA','KHM']);
    const lao = clipBox(mergeIsoCountries(['LAO']), 100.0, 14.0, 106.0, 20.5);
    out['reino-de-ayutthaya'] = simplifyGeom(combineGeometries(core, lao));
  }

  // 89. Império Ashanti (1670-1902)
  {
    const core = mergeIsoCountries(['GHA','TGO']);
    const eastCiv = clipBox(mergeIsoCountries(['CIV']), -5.5, 5.0, -2.5, 9.5);
    out['imperio-ashanti'] = simplifyGeom(combineGeometries(core, eastCiv));
  }

  // 90. Estados Papais (756-1870)
  {
    out['estados-papais'] = simplifyGeom(clipBox(mergeIsoCountries(['ITA']), 11.3, 41.2, 14.0, 44.9), 0.02);
  }

  // 91. Reino da Baviera (1805-1918)
  {
    out['reino-da-baviera'] = simplifyGeom(clipBox(mergeIsoCountries(['DEU']), 9.0, 47.25, 13.85, 50.56), 0.02);
  }

  // 92. República Federal da América Central (1823-1841)
  {
    out['republica-federal-da-america-central'] = simplifyGeom(mergeIsoCountries(['GTM','SLV','HND','NIC','CRI']));
  }

  // 93. Califado de Sokoto (1804-1903)
  {
    const nga = clipBox(mergeIsoCountries(['NGA']), 2.7, 7.5, 14.7, 13.9);
    const ner = clipBox(mergeIsoCountries(['NER']), 3.0, 11.5, 13.5, 15.0);
    const cmr = clipBox(mergeIsoCountries(['CMR']), 11.5, 7.0, 15.0, 13.0);
    out['califado-de-sokoto'] = simplifyGeom(combineGeometries(nga, ner, cmr));
  }

  // 94. Reino do Havaí (1795-1893)
  {
    const usa10 = features10.find((f) => f.id === '840');
    const hawaii = clipBox(usa10.geometry, -160.6, 18.8, -154.7, 22.3);
    out['reino-do-havai'] = simplifyGeom(hawaii, 0.015);
  }

  // 95. República do Transvaal (1852-1902)
  {
    out['republica-do-transvaal'] = simplifyGeom(clipBox(mergeIsoCountries(['ZAF']), 24.7, -27.5, 32.0, -22.1), 0.02);
  }

  // 96. Reino de Sikkim (1642-1975)
  {
    out['reino-de-sikkim'] = simplifyGeom(clipBox(mergeIsoCountries(['IND']), 88.0, 27.08, 88.95, 28.15), 0.01);
  }

  // 97. Estado Imperial do Irã (Pahlavi, 1925-1979)
  {
    out['estado-imperial-do-ira'] = simplifyGeom(mergeIsoCountries(['IRN']));
  }

  // 98. Domínio de Terra Nova (1907-1949)
  {
    out['dominio-de-terra-nova'] = simplifyGeom(clipBox(mergeIsoCountries(['CAN']), -67.8, 46.5, -52.5, 60.5), 0.04);
  }

  // 99. Federação das Índias Ocidentais (1958-1962)
  {
    const caribNums = new Set(['388','780','052','028','212','308','659','662','670']);
    const carib10 = features10.filter((f) => caribNums.has(f.id));
    const combined = combineGeometries(...carib10.map((f) => f.geometry));
    out['federacao-das-indias-ocidentais'] = simplifyGeom(combined, 0.015);
  }

  // 100. República de Biafra (1967-1970)
  {
    out['republica-de-biafra'] = simplifyGeom(clipBox(mergeIsoCountries(['NGA']), 5.3, 4.2, 9.5, 7.2), 0.02);
  }

  return out;
}

const histGeoms = buildHistoricalGeometries();
const histIds = Object.keys(histGeoms);
console.log('Generated historical geometries:', histIds.length);

const publicGeoDir = path.join(ROOT, 'public/geo/historical');
fs.mkdirSync(publicGeoDir, { recursive: true });

const histCollection = {};
for (const [id, geometry] of Object.entries(histGeoms)) {
  const feature = {
    type: 'Feature',
    id,
    properties: { id },
    geometry,
  };
  const area = d3.geoArea(feature);
  if (!geometry.coordinates || geometry.coordinates.length === 0 || area <= 0 || area > 2 * Math.PI) {
    throw new Error(`Invalid geometry for ${id}: polys=${geometry.coordinates?.length}, area=${area}`);
  }
  histCollection[id] = feature;
  fs.writeFileSync(path.join(publicGeoDir, `${id}.geo.json`), JSON.stringify(feature));
}

fs.writeFileSync(
  path.join(ROOT, 'src/data/geo/historical-polygons.json'),
  JSON.stringify(histCollection)
);
console.log(`Successfully validated and saved all ${histIds.length} historical polygons!`);
