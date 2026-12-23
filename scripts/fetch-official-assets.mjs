#!/usr/bin/env node
/**
 * Baixa os SVGs oficiais reais da Wikimedia Commons para todas as 50 entidades históricas
 * em public/flags/historical/<slug>.svg e public/emblems/historical/<slug>.svg.
 *
 * Uso: node scripts/fetch-official-assets.mjs
 */

import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const FLAGS_DIR = resolve(ROOT, 'public/flags/historical');
const EMBLEMS_DIR = resolve(ROOT, 'public/emblems/historical');

const USER_AGENT = 'ChronoWorldle/1.0 (https://github.com/chronoworldle; official-assets-sync)';
const REQUEST_DELAY_MS = 350;
const MAX_RETRIES = 5;

/**
 * Mapeamento canônico das 50 entidades históricas para arquivos .svg oficiais na Wikimedia Commons.
 */
export const HISTORICAL_ASSETS = {
  'imperio-romano': {
    flagFile: 'File:Vexilloid of the Roman Empire.svg',
    emblemFile: 'File:SPQRomani.svg',
  },
  'imperio-persa-aquemenida': {
    flagFile: 'File:Standard of Cyrus the Great.svg',
    emblemFile: 'File:Faravahar-Gold.svg',
  },
  'imperio-sassanida': {
    flagFile: 'File:Derafsh Kaviani flag of the late Sassanid Empire.svg',
    emblemFile: 'File:Golden Sassanid Vexillum.svg',
  },
  'cartago': {
    flagFile: 'File:Carthage standard.svg',
    emblemFile: 'File:Tanit-Symbol.svg',
  },
  'egito-ptolomaico': {
    flagFile: 'File:Eagle rising holding a bundle of lightning.svg',
    emblemFile: 'File:Coat of Arms - Alexandria, Egypt.svg',
  },
  'antigo-egito': {
    flagFile: 'File:Ancient Egypt Wings.svg',
    emblemFile: 'File:Crook and flail.svg',
  },
  'imperio-macedonico': {
    flagFile: 'File:Flag of Macedonia (1992–1995).svg',
    emblemFile: 'File:Vergina Sun.svg',
  },
  'imperio-mauria': {
    flagFile: 'File:Ashoka Chakra Y.svg',
    emblemFile: 'File:Emblem of India (gold).svg',
  },
  'dinastia-han': {
    flagFile: 'File:Han Chinese flag.svg',
    emblemFile: 'File:King of Na gold seal imprint.svg',
  },
  'reino-de-axum': {
    flagFile: 'File:P lion of judah yellow.svg',
    emblemFile: 'File:Lion of Judah emblem of the Ethiopian Empire.svg',
  },
  'imperio-bizantino': {
    flagFile: 'File:Flag of Palaeologus Dynasty.svg',
    emblemFile: 'File:Byzantine imperial flag, 14th century, square.svg',
  },
  'imperio-mongol': {
    flagFile: 'File:Flag of the Mongol Empire.svg',
    emblemFile: 'File:Soyombo yellow1939.svg',
  },
  'califado-abassida': {
    flagFile: 'File:Black Standard.svg',
    emblemFile: 'File:Muhammad Seal.svg',
  },
  'imperio-mali': {
    flagFile: 'File:Flag of the Mali Empire.svg',
    emblemFile: 'File:Coat of arms of Mali.svg',
  },
  'republica-de-veneza': {
    flagFile: 'File:Flag of Republic of Venice (1659-1675).svg',
    emblemFile: 'File:Coat of arms of Republic of Venice.svg',
  },
  'califado-omiada': {
    flagFile: 'File:Allah-green.svg',
    emblemFile: 'File:Allah Masjid an-Nabawi Calligraphy.svg',
  },
  'imperio-carolingio': {
    flagFile: 'File:Oriflamme.svg',
    emblemFile: 'File:Imperial Monogram of Charlemagne, Holy Roman Emperor.svg',
  },
  'sacro-imperio-romano-germanico': {
    flagFile: 'File:Banner of the Holy Roman Emperor (after 1400).svg',
    emblemFile: 'File:Coat of arms of the Holy Roman Empire (1200 - 1400).svg',
  },
  'imperio-khmer': {
    flagFile: 'File:Flag of Cambodia (1863–1948).svg',
    emblemFile: 'File:Angkor Wat in Flag of Cambodia.svg',
  },
  'uniao-de-kalmar': {
    flagFile: 'File:Flag of the Kalmar Union.svg',
    emblemFile: 'File:Armoiries medievales d Eric de Poméranie 1382-1459.svg',
  },
  'imperio-otomano': {
    flagFile: 'File:Flag of the Ottoman Empire (1844–1922).svg',
    emblemFile: 'File:Coat of arms of the Ottoman Empire (1882–1922).svg',
  },
  'imperio-inca': {
    flagFile: 'File:Banner of the Inca Empire.svg',
    emblemFile: 'File:Sun of May (Peru, 1822-1825).svg',
  },
  'imperio-asteca': {
    flagFile: 'File:Glyphs for the member States of the Aztec Triple Alliance.svg',
    emblemFile: 'File:Coat of arms of Mexico.svg',
  },
  'imperio-portugues': {
    flagFile: 'File:Flag of Portugal (1830).svg',
    emblemFile: 'File:Coat of Arms of the Kingdom of Portugal 1640-1910 (3).svg',
  },
  'imperio-espanhol': {
    flagFile: 'File:Flag of Cross of Burgundy.svg',
    emblemFile: 'File:Royal Coat of Arms of Spain (1700-1761)-Common Version.svg',
  },
  'uniao-iberica': {
    flagFile: 'File:Flag of Portugal (1578).svg',
    emblemFile: 'File:Royal Coat of Arms of Spain (1580-1668).svg',
  },
  'republica-das-duas-nacoes': {
    flagFile: 'File:Chorągiew królewska króla Zygmunta III Wazy.svg',
    emblemFile: 'File:Coat of arms of the Polish-Lithuanian Commonwealth.svg',
  },
  'imperio-mogol': {
    flagFile: 'File:Flag of the Mughal Empire.svg',
    emblemFile: 'File:Alam of the Mughal Empire.svg',
  },
  'xogunato-tokugawa': {
    flagFile: 'File:Flag of the Tokugawa Shogunate.svg',
    emblemFile: 'File:Tokugawa family crest.svg',
  },
  'republica-das-provincias-unidas': {
    flagFile: 'File:Statenvlag.svg',
    emblemFile: 'File:Coat of arms of the republic of the united Netherlands (after 1665).svg',
  },
  'imperio-austro-hungaro': {
    flagFile: 'File:Ensign of Austro-Hungarian civil fleet (1869-1918).svg',
    emblemFile: 'File:Coat of arms of Austria-Hungary (1914).svg',
  },
  'imperio-alemao': {
    flagFile: 'File:Flag of Germany (1867–1918).svg',
    emblemFile: 'File:Reichsadler (1871-1918).svg',
  },
  'reino-da-prussia': {
    flagFile: 'File:Flag of Prussia (1892-1918).svg',
    emblemFile: 'File:Coat of Arms of the Kingdom of Prussia 1873-1918.svg',
  },
  'imperio-do-brasil': {
    flagFile: 'File:Flag of Empire of Brazil (1870-1889).svg',
    emblemFile: 'File:Coat of arms of the Empire of Brazil.svg',
  },
  'gra-colombia': {
    flagFile: 'File:Flag of Gran Colombia.svg',
    emblemFile: 'File:Coat of arms of Gran Colombia (1821–1830).svg',
  },
  'dinastia-qing': {
    flagFile: 'File:Flag of China (1889–1912).svg',
    emblemFile: 'File:Twelve Symbols national emblem.svg',
  },
  'imperio-britanico': {
    flagFile: 'File:Flag of the United Kingdom.svg',
    emblemFile: 'File:Royal Coat of Arms of the United Kingdom.svg',
  },
  'imperio-russo': {
    flagFile: 'File:Flag of Russia.svg',
    emblemFile: 'File:Lesser coat of arms of the Russian Empire.svg',
  },
  'imperio-coreano': {
    flagFile: 'File:Flag of Korea (1882–1910).svg',
    emblemFile: 'File:Imperial emblem of the Korean Empire (yellow).svg',
  },
  'confederacao-peru-boliviana': {
    flagFile: 'File:Flag of the Peru-Bolivian Confederation.svg',
    emblemFile: 'File:Emblem of the Peru-Bolivian Confederation.svg',
  },
  'reino-da-sardenha': {
    flagFile: 'File:Civil Flag and Civil Ensign of the Savoyard States (1816-1848).svg',
    emblemFile: 'File:Arms of the House of Savoy.svg',
  },
  'urss': {
    flagFile: 'File:Flag of the Soviet Union.svg',
    emblemFile: 'File:State Emblem of the Soviet Union.svg',
  },
  'iugoslavia': {
    flagFile: 'File:Flag of Yugoslavia (1946-1992).svg',
    emblemFile: 'File:Emblem of Yugoslavia (1963–1992).svg',
  },
  'tchecoslovaquia': {
    flagFile: 'File:Flag of Czechoslovakia.svg',
    emblemFile: 'File:Coat of arms of Czechoslovakia (1960–1990).svg',
  },
  'alemanha-oriental': {
    flagFile: 'File:Flag of East Germany.svg',
    emblemFile: 'File:Coat of arms of East Germany.svg',
  },
  'imperio-etiope': {
    flagFile: 'File:Flag of Ethiopia (1897–1974).svg',
    emblemFile: 'File:Imperial coat of arms of Ethiopia (Haile Selassie).svg',
  },
  'imperio-japones': {
    flagFile: 'File:Flag of Japan (1870–1999).svg',
    emblemFile: 'File:Imperial Seal of Japan.svg',
  },
  'vietna-do-sul': {
    flagFile: 'File:Flag of South Vietnam.svg',
    emblemFile: 'File:Coat of arms of the Republic of Vietnam (1967–1975).svg',
  },
  'republica-arabe-unida': {
    flagFile: 'File:Flag of the United Arab Republic (1958–1971).svg',
    emblemFile: 'File:Coat of arms of the United Arab Republic.svg',
  },
  'iemen-do-sul': {
    flagFile: 'File:Flag of South Yemen.svg',
    emblemFile: 'File:Coat of arms of South Yemen (1970-1990).svg',
  },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchWithRetry(url, expectJson = false) {
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    const res = await fetch(url, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: expectJson ? 'application/json' : 'image/svg+xml,text/plain,*/*',
      },
    });
    if (res.status === 429 || res.status >= 500) {
      const wait = attempt * 3000;
      console.warn(`  [HTTP ${res.status}] tentativa ${attempt}/${MAX_RETRIES}, aguardando ${wait}ms...`);
      await sleep(wait);
      continue;
    }
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ao acessar ${url}`);
    }
    return expectJson ? res.json() : res.text();
  }
  throw new Error(`Falha após ${MAX_RETRIES} tentativas em ${url}`);
}

async function resolveCommonsUrl(fileTitle) {
  const params = new URLSearchParams({
    action: 'query',
    titles: fileTitle,
    prop: 'imageinfo',
    iiprop: 'url',
    redirects: '1',
    format: 'json',
  });
  const apiUrl = `https://commons.wikimedia.org/w/api.php?${params.toString()}`;
  const data = await fetchWithRetry(apiUrl, true);
  const pages = data?.query?.pages;
  if (!pages) {
    throw new Error(`Resposta inesperada da API para "${fileTitle}"`);
  }
  const page = Object.values(pages)[0];
  if (!page || page.missing !== undefined || !page.imageinfo?.[0]?.url) {
    throw new Error(`Arquivo ausente (missing) na Wikimedia Commons: "${fileTitle}"`);
  }
  const url = page.imageinfo[0].url;
  if (!new URL(url).pathname.toLowerCase().endsWith('.svg')) {
    throw new Error(`Arquivo "${fileTitle}" não é .svg (${url})`);
  }
  return url;
}

function validateSvgContent(content, label) {
  const trimmed = content.trim();
  if (!trimmed || trimmed.length < 100) {
    throw new Error(`SVG vazio ou muito curto para ${label}`);
  }
  if (!/<svg[\s>]/i.test(trimmed) || !trimmed.toLowerCase().includes('</svg>')) {
    throw new Error(`Conteúdo XML <svg> inválido para ${label}`);
  }
}

async function downloadAsset(slug, kind, fileTitle, outPath) {
  const svgUrl = await resolveCommonsUrl(fileTitle);
  await sleep(REQUEST_DELAY_MS);
  const svgText = await fetchWithRetry(svgUrl, false);
  validateSvgContent(svgText, `${slug} (${kind}) -> ${fileTitle}`);
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      await writeFile(outPath, svgText, 'utf8');
      break;
    } catch (err) {
      if (attempt === 3) throw err;
      await sleep(300 * attempt);
    }
  }
  return svgUrl;
}

async function main() {
  if (!existsSync(FLAGS_DIR)) await mkdir(FLAGS_DIR, { recursive: true });
  if (!existsSync(EMBLEMS_DIR)) await mkdir(EMBLEMS_DIR, { recursive: true });

  const onlyArg = process.argv.find((a) => a.startsWith('--only='));
  const onlySet = onlyArg
    ? new Set(onlyArg.slice('--only='.length).split(',').map((s) => s.trim()).filter(Boolean))
    : null;

  const entries = Object.entries(HISTORICAL_ASSETS).filter(([slug]) => !onlySet || onlySet.has(slug));
  console.log(`Iniciando download oficial de ${entries.length} bandeiras e ${entries.length} brasões...`);

  const failures = [];
  let okFlags = 0;
  let okEmblems = 0;

  for (const [slug, { flagFile, emblemFile }] of entries) {
    const flagOut = resolve(FLAGS_DIR, `${slug}.svg`);
    const emblemOut = resolve(EMBLEMS_DIR, `${slug}.svg`);

    try {
      await downloadAsset(slug, 'flag', flagFile, flagOut);
      okFlags++;
      console.log(`[OK][FLAG]   ${slug} <- ${flagFile}`);
    } catch (err) {
      failures.push({ slug, kind: 'flag', fileTitle: flagFile, error: err.message });
      console.error(`[FAIL][FLAG] ${slug} <- ${flagFile}: ${err.message}`);
    }

    await sleep(REQUEST_DELAY_MS);

    try {
      await downloadAsset(slug, 'emblem', emblemFile, emblemOut);
      okEmblems++;
      console.log(`[OK][EMBLEM] ${slug} <- ${emblemFile}`);
    } catch (err) {
      failures.push({ slug, kind: 'emblem', fileTitle: emblemFile, error: err.message });
      console.error(`[FAIL][EMBLEM] ${slug} <- ${emblemFile}: ${err.message}`);
    }

    await sleep(REQUEST_DELAY_MS);
  }

  console.log(`\nResumo: ${okFlags}/50 bandeiras, ${okEmblems}/50 brasões baixados com sucesso.`);

  if (failures.length > 0) {
    console.error(`\n${failures.length} falha(s) encontrada(s):`);
    for (const f of failures) {
      console.error(` - ${f.slug} [${f.kind}] ${f.fileTitle}: ${f.error}`);
    }
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Erro fatal:', err);
  process.exit(1);
});
