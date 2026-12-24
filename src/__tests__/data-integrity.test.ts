import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  COUNTRIES,
  COUNTRY_BY_ID,
  COUNTRY_BY_NUMERIC_ID,
  HISTORICAL_BY_ID,
  HISTORICAL_TERRITORIES,
} from '../data';
import { normalizeSearchText } from '../utils/geo';
import type {
  Continent,
  Difficulty,
  HistoricalEra,
  LatLngTuple,
  TriviaLayers,
} from '../types/game';

const PUBLIC_DIR = resolve(process.cwd(), 'public');

const CONTINENTS: Continent[] = [
  'América do Norte',
  'América do Sul',
  'Europa',
  'África',
  'Ásia',
  'Oceania',
];
const ERAS: HistoricalEra[] = [
  'Antiguidade',
  'Idade Média',
  'Era Moderna',
  'Século XIX',
  'Século XX',
];
const DIFFICULTIES: Difficulty[] = ['facil', 'medio', 'dificil'];
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

function isValidLatLng(p: unknown): p is LatLngTuple {
  return (
    Array.isArray(p) &&
    p.length === 2 &&
    typeof p[0] === 'number' &&
    typeof p[1] === 'number' &&
    Number.isFinite(p[0]) &&
    Number.isFinite(p[1]) &&
    p[0] >= -90 &&
    p[0] <= 90 &&
    p[1] >= -180 &&
    p[1] <= 180
  );
}

function nonEmpty(s: unknown): boolean {
  return typeof s === 'string' && s.trim().length > 0;
}

function triviaProblems(entityId: string, trivia: TriviaLayers | undefined): string[] {
  const problems: string[] = [];
  if (!trivia) return [`${entityId}: trivia ausente`];
  for (const layer of ['facts', 'general', 'history'] as const) {
    const q = trivia[layer];
    if (!q) {
      problems.push(`${entityId}.${layer}: ausente`);
      continue;
    }
    if (!nonEmpty(q.questionPt)) problems.push(`${entityId}.${layer}: pergunta vazia`);
    if (!Array.isArray(q.optionsPt) || q.optionsPt.length !== 4) {
      problems.push(`${entityId}.${layer}: precisa de 4 alternativas`);
    } else {
      if (q.optionsPt.some((o) => !nonEmpty(o))) {
        problems.push(`${entityId}.${layer}: alternativa vazia`);
      }
      const unique = new Set(q.optionsPt.map((o) => normalizeSearchText(o)));
      if (unique.size !== 4) problems.push(`${entityId}.${layer}: alternativas repetidas`);
    }
    if (![0, 1, 2, 3].includes(q.correctIndex)) {
      problems.push(`${entityId}.${layer}: correctIndex inválido`);
    }
  }
  return problems;
}

/** Termos em inglês proibidos pela diretriz 100% PT-BR (GEMINI.md §1). */
const ENGLISH_RESIDUE = /\b(GUESS|Show all|NEIGHBOU?R|All Time|AVG GUESSES|Empire|Kingdom|Republic of|Dynasty)\b/;

describe('integridade: países soberanos', () => {
  it('contém exatamente 197 países', () => {
    expect(COUNTRIES).toHaveLength(197);
  });

  it('IDs ISO-3, ISO-2 e numéricos são únicos e bem formados', () => {
    const iso3 = new Set(COUNTRIES.map((c) => c.id));
    const iso2 = new Set(COUNTRIES.map((c) => c.iso2));
    const numeric = new Set(COUNTRIES.map((c) => c.numericId));
    expect(iso3.size).toBe(197);
    expect(iso2.size).toBe(197);
    expect(numeric.size).toBe(197);
    expect(COUNTRY_BY_ID.size).toBe(197);
    expect(COUNTRY_BY_NUMERIC_ID.size).toBe(197);
    for (const c of COUNTRIES) {
      expect(c.id, c.id).toMatch(/^[A-Z]{3}$/);
      expect(c.iso2, c.id).toMatch(/^[A-Z]{2}$/);
      expect(c.numericId, c.id).toMatch(/^\d{3}$/);
    }
  });

  it('nomes em PT-BR são únicos após normalização (sem colisão no autocomplete)', () => {
    const seen = new Map<string, string>();
    const collisions: string[] = [];
    for (const c of COUNTRIES) {
      const key = normalizeSearchText(c.namePt);
      if (seen.has(key)) collisions.push(`${seen.get(key)} × ${c.id}`);
      seen.set(key, c.id);
    }
    expect(collisions).toEqual([]);
  });

  it('todos os campos obrigatórios estão preenchidos e válidos', () => {
    const problems: string[] = [];
    for (const c of COUNTRIES) {
      const p = (msg: string) => problems.push(`${c.id}: ${msg}`);
      if (!nonEmpty(c.namePt)) p('namePt vazio');
      if (!Array.isArray(c.aliases)) p('aliases não é lista');
      if (!CONTINENTS.includes(c.continent)) p(`continente inválido (${c.continent})`);
      if (!DIFFICULTIES.includes(c.difficulty)) p('dificuldade inválida');
      if (!isValidLatLng(c.centroid)) p('centroid inválido');
      if (!nonEmpty(c.capital)) p('capital vazia');
      if (!isValidLatLng(c.capitalCoords)) p('capitalCoords inválida');
      if (!Array.isArray(c.distractorPoints) || c.distractorPoints.length !== 3) {
        p('precisa de 3 distractorPoints');
      } else if (!c.distractorPoints.every(isValidLatLng)) {
        p('distractorPoint inválido');
      }
      if (!(c.areaKm2 > 0)) p('areaKm2 deve ser positiva');
      if (!(c.population > 0)) p('população deve ser positiva');
      if (!(c.gdpPerCapita > 0)) p('PIB per capita deve ser positivo');
      if (!Array.isArray(c.topCities) || c.topCities.length < 1 || !c.topCities.every(nonEmpty)) {
        p('topCities inválido');
      }
      if (!nonEmpty(c.currency?.namePt) || !/^[A-Z]{3}$/.test(c.currency?.code ?? '')) {
        p('moeda inválida');
      }
      if (!nonEmpty(c.flagUrl) || !nonEmpty(c.emblemUrl)) p('URLs de bandeira/emblema vazias');
      if (!nonEmpty(c.emblemDescription)) p('emblemDescription vazia');
      if (!c.fallbackColors?.every((col) => HEX_COLOR.test(col))) p('fallbackColors inválidas');
      if (!Array.isArray(c.topLanguages) || c.topLanguages.length < 1) p('topLanguages vazio');
      if (!nonEmpty(c.samplePhrase?.text) || !nonEmpty(c.samplePhrase?.translationPt)) {
        p('samplePhrase incompleta');
      }
      if (!nonEmpty(c.landmark?.namePt) || !nonEmpty(c.landmark?.descriptionPt)) {
        p('landmark incompleto');
      }
      problems.push(...triviaProblems(c.id, c.trivia));
    }
    expect(problems).toEqual([]);
  });

  it('vizinhos referenciam países existentes, sem duplicatas nem auto-referência', () => {
    const problems: string[] = [];
    for (const c of COUNTRIES) {
      if (new Set(c.neighbors).size !== c.neighbors.length) problems.push(`${c.id}: vizinho duplicado`);
      for (const n of c.neighbors) {
        if (n === c.id) problems.push(`${c.id}: auto-referência`);
        if (!COUNTRY_BY_ID.has(n)) problems.push(`${c.id}: vizinho inexistente ${n}`);
      }
    }
    expect(problems).toEqual([]);
  });

  it('fronteiras terrestres conhecidas estão presentes e são recíprocas', () => {
    const pairs: Array<[string, string]> = [
      ['BRA', 'ARG'],
      ['FRA', 'ESP'],
      ['USA', 'CAN'],
      ['CHN', 'IND'],
      ['RUS', 'MNG'],
      ['ZAF', 'LSO'],
      ['ITA', 'VAT'],
    ];
    for (const [a, b] of pairs) {
      expect(COUNTRY_BY_ID.get(a)?.neighbors, `${a}→${b}`).toContain(b);
      expect(COUNTRY_BY_ID.get(b)?.neighbors, `${b}→${a}`).toContain(a);
    }
  });

  it('a primeira cidade de topCities é a mais populosa em casos de controle', () => {
    expect(COUNTRY_BY_ID.get('BRA')?.topCities[0]).toBe('São Paulo');
    expect(COUNTRY_BY_ID.get('USA')?.topCities[0]).toBe('Nova York');
    expect(COUNTRY_BY_ID.get('AUS')?.topCities[0]).toBe('Sydney');
    expect(COUNTRY_BY_ID.get('TUR')?.topCities[0]).toBe('Istambul');
  });

  it('distribui os países pelos 6 continentes', () => {
    for (const continent of CONTINENTS) {
      expect(COUNTRIES.some((c) => c.continent === continent), continent).toBe(true);
    }
  });
});

describe('integridade: entidades históricas', () => {
  it('contém exatamente 100 entidades com IDs únicos em kebab-case', () => {
    expect(HISTORICAL_TERRITORIES).toHaveLength(100);
    expect(HISTORICAL_BY_ID.size).toBe(100);
    for (const h of HISTORICAL_TERRITORIES) {
      expect(h.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it('nomes históricos são únicos após normalização', () => {
    const names = HISTORICAL_TERRITORIES.map((h) => normalizeSearchText(h.namePt));
    expect(new Set(names).size).toBe(names.length);
  });

  it('todos os campos obrigatórios estão preenchidos e válidos', () => {
    const problems: string[] = [];
    for (const h of HISTORICAL_TERRITORIES) {
      const p = (msg: string) => problems.push(`${h.id}: ${msg}`);
      if (!nonEmpty(h.namePt)) p('namePt vazio');
      if (!ERAS.includes(h.era)) p(`era inválida (${h.era})`);
      if (!DIFFICULTIES.includes(h.difficulty)) p('dificuldade inválida');
      if (!Number.isInteger(h.startYear) || !Number.isInteger(h.endYear)) p('anos não inteiros');
      if (!(h.startYear < h.endYear)) p(`período invertido (${h.startYear}–${h.endYear})`);
      if (h.endYear > 2000) p('endYear no futuro para entidade histórica');
      if (!isValidLatLng(h.centroid)) p('centroid inválido');
      if (!nonEmpty(h.capital)) p('capital vazia');
      if (!isValidLatLng(h.capitalCoords)) p('capitalCoords inválida');
      if (h.distractorPoints?.length !== 3 || !h.distractorPoints.every(isValidLatLng)) {
        p('distractorPoints inválidos');
      }
      if (!h.fallbackColors?.every((col) => HEX_COLOR.test(col))) p('fallbackColors inválidas');
      if (!Array.isArray(h.successorCountryIds) || h.successorCountryIds.length < 1) {
        p('sem países sucessores');
      }
      for (const iso of h.successorCountryIds ?? []) {
        if (!COUNTRY_BY_ID.has(iso)) p(`sucessor inexistente ${iso}`);
      }
      if (!Array.isArray(h.historicalRivals) || h.historicalRivals.length < 1) p('sem rivais');
      if (!nonEmpty(h.governmentAndCurrency?.governmentPt)) p('governo vazio');
      if (!nonEmpty(h.governmentAndCurrency?.currencyPt)) p('moeda vazia');
      if (!nonEmpty(h.emblemDescription)) p('emblemDescription vazia');
      if (!nonEmpty(h.landmark?.namePt)) p('landmark incompleto');
      problems.push(...triviaProblems(h.id, h.trivia));
    }
    expect(problems).toEqual([]);
  });

  it('cobre as 5 eras históricas', () => {
    for (const era of ERAS) {
      expect(HISTORICAL_TERRITORIES.some((h) => h.era === era), era).toBe(true);
    }
  });
});

describe('integridade: arquivos locais em public/', () => {
  it('cada entidade histórica tem bandeira, emblema e GeoJSON locais existentes', () => {
    const missing: string[] = [];
    for (const h of HISTORICAL_TERRITORIES) {
      for (const [label, path] of [
        ['bandeira', h.flagPath],
        ['emblema', h.emblemPath],
        ['geojson', h.customGeoJsonPath ?? ''],
      ] as const) {
        if (!path || !path.startsWith('/')) {
          missing.push(`${h.id}: ${label} sem caminho absoluto`);
          continue;
        }
        if (!existsSync(resolve(PUBLIC_DIR, `.${path}`))) {
          missing.push(`${h.id}: ${label} ${path} não existe`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it('as bandeiras e emblemas locais são SVGs XML estritamente válidos e não vazios', () => {
    const parser = new DOMParser();
    const invalid: string[] = [];
    const pathsToCheck = [
      '/favicon.svg',
      ...HISTORICAL_TERRITORIES.flatMap((h) => [h.flagPath, h.emblemPath]),
    ];
    for (const path of pathsToCheck) {
      const content = readFileSync(resolve(PUBLIC_DIR, `.${path}`), 'utf8');
      if (!/<svg[\s>]/.test(content) || !content.includes('</svg>') || content.length < 80) {
        invalid.push(`${path} (estrutura incompleta)`);
        continue;
      }
      const doc = parser.parseFromString(content, 'image/svg+xml');
      const parseErr = doc.querySelector('parsererror');
      if (parseErr) {
        invalid.push(`${path} (XML inválido: ${parseErr.textContent ?? 'parsererror'})`);
      }
    }
    expect(invalid).toEqual([]);
  }, 30_000);

  it('nenhuma entidade histórica partilha exatamente o mesmo conteúdo SVG de bandeira ou emblema com outra entidade', () => {
    const seenFlags = new Map<string, string>();
    const seenEmblems = new Map<string, string>();
    const duplicates: string[] = [];

    for (const h of HISTORICAL_TERRITORIES) {
      const flagContent = readFileSync(resolve(PUBLIC_DIR, `.${h.flagPath}`), 'utf8').trim();
      const emblemContent = readFileSync(resolve(PUBLIC_DIR, `.${h.emblemPath}`), 'utf8').trim();

      if (seenFlags.has(flagContent)) {
        duplicates.push(`bandeira duplicada: ${seenFlags.get(flagContent)} × ${h.id}`);
      } else {
        seenFlags.set(flagContent, h.id);
      }

      if (seenEmblems.has(emblemContent)) {
        duplicates.push(`emblema duplicado: ${seenEmblems.get(emblemContent)} × ${h.id}`);
      } else {
        seenEmblems.set(emblemContent, h.id);
      }
    }

    expect(duplicates).toEqual([]);
  });

  it('os GeoJSON públicos são Features Polygon/MultiPolygon válidas', () => {
    const invalid: string[] = [];
    for (const h of HISTORICAL_TERRITORIES) {
      const raw = JSON.parse(
        readFileSync(resolve(PUBLIC_DIR, `.${h.customGeoJsonPath}`), 'utf8')
      ) as { type?: string; geometry?: { type?: string; coordinates?: unknown[] } };
      const geomType = raw.type === 'Feature' ? raw.geometry?.type : undefined;
      if (
        (geomType !== 'Polygon' && geomType !== 'MultiPolygon') ||
        !Array.isArray(raw.geometry?.coordinates) ||
        raw.geometry!.coordinates!.length === 0
      ) {
        invalid.push(h.id);
      }
    }
    expect(invalid).toEqual([]);
  }, 30_000);
});

describe('idioma: sem resíduos em inglês nos textos exibidos', () => {
  it('nomes, capitais, moedas, governos, marcos e todas as camadas de trivia não usam termos em inglês proibidos', () => {
    const offenders: string[] = [];
    const check = (id: string, text: string | undefined) => {
      if (text && ENGLISH_RESIDUE.test(text)) offenders.push(`${id}: "${text}"`);
    };
    for (const c of COUNTRIES) {
      check(c.id, c.namePt);
      check(c.id, c.capital);
      check(c.id, c.currency.namePt);
      check(c.id, c.landmark.namePt);
      check(c.id, c.landmark.descriptionPt);
      for (const layer of ['facts', 'general', 'history'] as const) {
        check(`${c.id}.${layer}`, c.trivia[layer].questionPt);
        c.trivia[layer].optionsPt.forEach((opt, i) => check(`${c.id}.${layer}[${i}]`, opt));
      }
    }
    for (const h of HISTORICAL_TERRITORIES) {
      check(h.id, h.namePt);
      check(h.id, h.capital);
      check(h.id, h.governmentAndCurrency.governmentPt);
      check(h.id, h.governmentAndCurrency.currencyPt);
      check(h.id, h.landmark.namePt);
      check(h.id, h.landmark.descriptionPt);
      h.historicalRivals.forEach((r, i) => check(`${h.id}.rival[${i}]`, r));
      for (const layer of ['facts', 'general', 'history'] as const) {
        check(`${h.id}.${layer}`, h.trivia[layer].questionPt);
        h.trivia[layer].optionsPt.forEach((opt, i) => check(`${h.id}.${layer}[${i}]`, opt));
      }
    }
    expect(offenders).toEqual([]);
  });
});
