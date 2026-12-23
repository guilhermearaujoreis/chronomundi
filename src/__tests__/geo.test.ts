import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { createElement } from 'react';
import { geoArea, geoPath } from 'd3-geo';
import { COUNTRIES, HISTORICAL_TERRITORIES } from '../data';
import {
  calculateInitialBearingDeg,
  calculateProximityPercent,
  filterEntitiesBySearch,
  formatDistanceKmPt,
  formatHistoricalPeriodPt,
  formatHistoricalYearPt,
  getCardinalArrow,
  haversineDistanceKm,
  normalizeSearchText,
  scoreSearchMatch,
} from '../utils/geo';
import {
  createSilhouetteProjection,
  getCapitalClickablePoints,
  getCountrySilhouetteFeature,
  getCountryWorldAtlasFeature,
  getEntitySilhouetteFeature,
  getHistoricalFeature,
  isCoordInsideFeature,
  renderFeatureSvgPath,
  snapCoordsInsideFeature,
  type GeoFeature,
} from '../utils/atlas';
import { SilhouetteSVG } from '../components/visuals/SilhouetteSVG';
import type { GameMode, LatLngTuple } from '../types/game';

describe('normalizeSearchText', () => {
  it('remove acentos, cedilha, til e caixa', () => {
    expect(normalizeSearchText('São Tomé e Príncipe')).toBe('sao tome e principe');
    expect(normalizeSearchText('AÇORES')).toBe('acores');
    expect(normalizeSearchText('Ñandú')).toBe('nandu');
  });

  it('trata hifens, apóstrofos e pontuação como espaços', () => {
    expect(normalizeSearchText("Costa-do-Marfim")).toBe('costa do marfim');
    expect(normalizeSearchText("Côte d'Ivoire")).toBe('cote d ivoire');
    expect(normalizeSearchText('Guiné–Bissau.')).toBe('guine bissau');
    expect(normalizeSearchText('Timor‑Leste')).toBe('timor leste');
    expect(normalizeSearchText('  Coreia   do  Sul!! ')).toBe('coreia do sul');
  });

  it('retorna string vazia para entrada vazia', () => {
    expect(normalizeSearchText('')).toBe('');
    expect(normalizeSearchText('   ')).toBe('');
  });
});

describe('busca e autocomplete', () => {
  it('pontua nome exato acima de prefixo e de alias', () => {
    expect(scoreSearchMatch('brasil', 'Brasil', [])).toBe(100);
    expect(scoreSearchMatch('bra', 'Brasil', [])).toBe(85);
    expect(scoreSearchMatch('urss', 'União Soviética', ['URSS'])).toBe(80);
    expect(scoreSearchMatch('xyz', 'Brasil', ['Brazil'])).toBe(0);
    expect(scoreSearchMatch('', 'Brasil', [])).toBe(0);
  });

  it('encontra países sem acentos e por alias na base real', () => {
    const results = filterEntitiesBySearch(COUNTRIES, 'indonesia', 5);
    expect(results[0]?.id).toBe('IDN');

    const sao = filterEntitiesBySearch(COUNTRIES, 'sao tome', 5);
    expect(sao[0]?.id).toBe('STP');

    const brazil = filterEntitiesBySearch(COUNTRIES, 'republica federativa do brasil', 3);
    expect(brazil[0]?.id).toBe('BRA');
  });

  it('encontra entidades históricas por nome sem acento e alias', () => {
    const roma = filterEntitiesBySearch(HISTORICAL_TERRITORIES, 'imperio romano', 3);
    expect(roma[0]?.id).toBe('imperio-romano');
    const spqr = filterEntitiesBySearch(HISTORICAL_TERRITORIES, 'spqr', 3);
    expect(spqr[0]?.id).toBe('imperio-romano');
    const urss = filterEntitiesBySearch(HISTORICAL_TERRITORIES, 'urss', 3);
    expect(urss.map((h) => h.id)).toContain('urss');
  });

  it('respeita o limite e devolve lista completa para busca vazia', () => {
    expect(filterEntitiesBySearch(COUNTRIES, '', 10)).toHaveLength(10);
    expect(filterEntitiesBySearch(COUNTRIES, '')).toHaveLength(COUNTRIES.length);
    expect(filterEntitiesBySearch(COUNTRIES, 'zzzzqqq')).toHaveLength(0);
  });
});

describe('distância, direção e proximidade', () => {
  const PARIS: LatLngTuple = [48.8566, 2.3522];
  const LONDRES: LatLngTuple = [51.5074, -0.1278];
  const SYDNEY: LatLngTuple = [-33.8688, 151.2093];

  it('calcula Haversine com valores conhecidos', () => {
    expect(haversineDistanceKm(PARIS, LONDRES)).toBeGreaterThanOrEqual(340);
    expect(haversineDistanceKm(PARIS, LONDRES)).toBeLessThanOrEqual(347);
    expect(haversineDistanceKm(PARIS, PARIS)).toBe(0);
    // Antípodas aproximados: metade da circunferência (~20.015 km)
    expect(haversineDistanceKm([0, 0], [0, 180])).toBe(20015);
    // Simétrico
    expect(haversineDistanceKm(PARIS, SYDNEY)).toBe(haversineDistanceKm(SYDNEY, PARIS));
  });

  it('atravessa o antimeridiano pelo caminho curto', () => {
    // Fiji (178°E) → Samoa (172°W): ~1.150 km, não ~39.000 km
    const d = haversineDistanceKm([-18.1416, 178.4419], [-13.8333, -171.7667]);
    expect(d).toBeGreaterThan(1000);
    expect(d).toBeLessThan(1300);
    expect(getCardinalArrow([-18.1416, 178.4419], [-13.8333, -171.7667]).direction).toBe('E');
  });

  it('retorna as 8 direções cardeais em PT-BR', () => {
    expect(getCardinalArrow([0, 0], [10, 0])).toMatchObject({ direction: 'N', labelPt: 'Norte' });
    expect(getCardinalArrow([0, 0], [-10, 0])).toMatchObject({ direction: 'S', labelPt: 'Sul' });
    expect(getCardinalArrow([0, 0], [0, 10])).toMatchObject({ direction: 'E', labelPt: 'Leste' });
    expect(getCardinalArrow([0, 0], [0, -10])).toMatchObject({ direction: 'W', labelPt: 'Oeste' });
    expect(getCardinalArrow([0, 0], [10, 10]).direction).toBe('NE');
    expect(getCardinalArrow([0, 0], [-10, 10]).direction).toBe('SE');
    expect(getCardinalArrow([0, 0], [-10, -10]).direction).toBe('SW');
    expect(getCardinalArrow([0, 0], [10, -10]).labelPt).toBe('Noroeste');
    expect(calculateInitialBearingDeg(PARIS, PARIS)).toBe(0);
  });

  it('calcula a porcentagem de proximidade nos limites', () => {
    expect(calculateProximityPercent(0)).toBe(100);
    expect(calculateProximityPercent(-5)).toBe(100);
    expect(calculateProximityPercent(20000)).toBe(0);
    expect(calculateProximityPercent(25000)).toBe(0);
    expect(calculateProximityPercent(10000)).toBe(50);
  });

  it('formata km e anos históricos em PT-BR', () => {
    expect(formatDistanceKmPt(12345)).toBe('12.345 km');
    expect(formatDistanceKmPt(-3)).toBe('0 km');
    expect(formatHistoricalYearPt(-27)).toBe('27 a.C.');
    expect(formatHistoricalYearPt(476)).toBe('476 d.C.');
    expect(formatHistoricalYearPt(1922)).toBe('1922');
    expect(formatHistoricalPeriodPt(-27, 476)).toBe('27 a.C. – 476 d.C.');
  });
});

describe('atlas e silhuetas', () => {
  it('resolve a Austrália continental mesmo com o ID 036 duplicado no world-atlas', () => {
    const aus = getCountryWorldAtlasFeature('AUS');
    expect(aus).not.toBeNull();
    // Austrália ≈ 7,7 milhões de km² ≈ 0,19 esterorradiano; Ashmore e Cartier é minúsculo
    expect(geoArea(aus!)).toBeGreaterThan(0.15);
    expect(isCoordInsideFeature(aus!, [-25, 134])).toBe(true);
  });

  it('usa silhuetas sem territórios ultramarinos para França, Países Baixos e Nova Zelândia', () => {
    const fra = getCountrySilhouetteFeature('FRA')!;
    // Guiana Francesa não pode fazer parte da silhueta
    expect(isCoordInsideFeature(fra, [4.0, -53.0])).toBe(false);
    expect(isCoordInsideFeature(fra, [46.5, 2.5])).toBe(true);

    const nld = getCountrySilhouetteFeature('NLD')!;
    // Aruba / Curaçao fora
    expect(isCoordInsideFeature(nld, [12.5, -70.0])).toBe(false);
    expect(isCoordInsideFeature(nld, [52.2, 5.5])).toBe(true);
  });

  it('resolve polígono para todos os 197 países e 50 entidades históricas', () => {
    const missing = [
      ...COUNTRIES.filter((c) => !getCountrySilhouetteFeature(c)).map((c) => c.id),
      ...HISTORICAL_TERRITORIES.filter((h) => !getHistoricalFeature(h)).map((h) => h.id),
    ];
    expect(missing).toEqual([]);
  });

  it('todas as geometrias têm orientação correta (área < hemisfério)', () => {
    const inverted: string[] = [];
    for (const c of COUNTRIES) {
      const f = getCountrySilhouetteFeature(c);
      if (f && geoArea(f) > 2 * Math.PI) inverted.push(c.id);
    }
    for (const h of HISTORICAL_TERRITORIES) {
      const f = getHistoricalFeature(h);
      if (f && geoArea(f) > 2 * Math.PI) inverted.push(h.id);
    }
    expect(inverted).toEqual([]);
  });

  it('devolve null para IDs inexistentes', () => {
    expect(getCountrySilhouetteFeature('XXX')).toBeNull();
    expect(getHistoricalFeature('nao-existe')).toBeNull();
    expect(getEntitySilhouetteFeature('modern', '')).toBeNull();
    expect(getCapitalClickablePoints('historical', 'nao-existe')).toEqual([]);
  });
});

describe('antimeridiano: silhuetas não podem ficar rasgadas nem achatadas', () => {
  const W = 300;
  const H = 300;
  const PAD = 20;

  const ANTIMERIDIAN_CASES: Array<[GameMode, string]> = [
    ['modern', 'RUS'],
    ['modern', 'USA'],
    ['modern', 'FJI'],
    ['modern', 'KIR'],
    ['modern', 'NZL'],
    ['modern', 'TUV'],
    ['historical', 'imperio-mongol'],
    ['historical', 'urss'],
    ['historical', 'imperio-russo'],
  ];

  /**
   * Mede o quanto a silhueta "ocupa" o próprio retângulo envolvente na projeção.
   * Uma silhueta rasgada no antimeridiano espalha dois pedaços nas bordas opostas,
   * deixando um buraco enorme no meio (razão muito baixa) e/ou fica achatada.
   */
  function measure(feature: GeoFeature, rotate: boolean) {
    const projection = createSilhouetteProjection(feature, W, H, PAD);
    if (!rotate) projection.rotate([0, 0]).fitExtent([[PAD, PAD], [W - PAD, H - PAD]], feature);
    const path = geoPath(projection);
    const [[x0, y0], [x1, y1]] = path.bounds(feature);
    return {
      bounds: { x0, y0, x1, y1 },
      fill: path.area(feature) / Math.max(1, (x1 - x0) * (y1 - y0)),
      bboxArea: (x1 - x0) * (y1 - y0),
    };
  }

  it.each(ANTIMERIDIAN_CASES)('%s/%s cabe na área útil e usa o espaço disponível', (mode, id) => {
    const feature = getEntitySilhouetteFeature(mode, id);
    expect(feature).not.toBeNull();
    const { bounds } = measure(feature!, true);
    expect(bounds.x0).toBeGreaterThanOrEqual(PAD - 1);
    expect(bounds.y0).toBeGreaterThanOrEqual(PAD - 1);
    expect(bounds.x1).toBeLessThanOrEqual(W - PAD + 1);
    expect(bounds.y1).toBeLessThanOrEqual(H - PAD + 1);
    // fitExtent deve encostar em pelo menos um dos eixos da área útil
    const usedW = bounds.x1 - bounds.x0;
    const usedH = bounds.y1 - bounds.y0;
    expect(Math.max(usedW, usedH)).toBeGreaterThan(W - 2 * PAD - 2);
    // Nunca achatada em uma faixa fina
    expect(Math.min(usedW, usedH)).toBeGreaterThan(40);
  });

  it.each([
    ['modern', 'RUS'],
    ['modern', 'FJI'],
    ['historical', 'urss'],
  ] as Array<[GameMode, string]>)(
    '%s/%s fica mais compacta com rotate([-centroLng, 0]) do que sem rotação',
    (mode, id) => {
      const feature = getEntitySilhouetteFeature(mode, id)!;
      const rotated = measure(feature, true);
      const naive = measure(feature, false);
      expect(rotated.fill).toBeGreaterThan(naive.fill);
    }
  );

  it('o SVG renderizado de Fiji tem path e 4 pontos clicáveis dentro do viewBox', () => {
    const points = getCapitalClickablePoints('modern', 'FJI');
    const { container } = render(
      createElement(SilhouetteSVG, {
        mode: 'modern',
        entityId: 'FJI',
        width: W,
        height: H,
        clickablePoints: points,
        onPointClick: () => undefined,
      })
    );
    const path = container.querySelector('path');
    expect(path?.getAttribute('d')?.length ?? 0).toBeGreaterThan(20);
    const groups = container.querySelectorAll('g[role="button"]');
    expect(groups).toHaveLength(4);
    groups.forEach((g) => {
      const match = /translate\(([-\d.]+), ([-\d.]+)\)/.exec(g.getAttribute('transform') ?? '');
      expect(match).not.toBeNull();
      const x = Number(match![1]);
      const y = Number(match![2]);
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(W);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThanOrEqual(H);
    });
  });

  it('pontos e silhueta usam a mesma projeção (renderFeatureSvgPath)', () => {
    const feature = getEntitySilhouetteFeature('modern', 'RUS')!;
    const { projection, pathD } = renderFeatureSvgPath(feature, W, H, PAD);
    expect(pathD.length).toBeGreaterThan(100);
    const moscow = projection([37.6173, 55.7558]);
    expect(moscow).not.toBeNull();
    expect(moscow![0]).toBeGreaterThan(PAD - 1);
    expect(moscow![0]).toBeLessThan(W / 2); // Moscou fica no oeste da silhueta
  });
});

describe('capital: 4 pontos clicáveis dentro do polígono', () => {
  it('snapCoordsInsideFeature não altera pontos já internos', () => {
    const bra = getCountrySilhouetteFeature('BRA')!;
    const result = snapCoordsInsideFeature(bra, [-15.7939, -47.8828]);
    expect(result).toEqual({ coords: [-15.7939, -47.8828], snapped: false, offsetKm: 0 });
  });

  it('snapCoordsInsideFeature puxa capitais litorâneas para dentro do contorno', () => {
    const prt = getCountrySilhouetteFeature('PRT')!;
    const lisboa: LatLngTuple = [38.7223, -9.1393];
    const result = snapCoordsInsideFeature(prt, lisboa);
    expect(isCoordInsideFeature(prt, result.coords)).toBe(true);
    expect(result.offsetKm).toBeLessThan(40);
  });

  const ALL: Array<[GameMode, string, string]> = [
    ...COUNTRIES.map((c): [GameMode, string, string] => ['modern', c.id, c.namePt]),
    ...HISTORICAL_TERRITORIES.map((h): [GameMode, string, string] => [
      'historical',
      h.id,
      h.namePt,
    ]),
  ];

  it('as 247 entidades têm capital + 3 distratores dentro do polígono renderizado', () => {
    const outside: string[] = [];
    const farSnaps: string[] = [];
    for (const [mode, id] of ALL) {
      const feature = getEntitySilhouetteFeature(mode, id)!;
      const points = getCapitalClickablePoints(mode, id);
      expect(points).toHaveLength(4);
      expect(points[0].id).toBe('capital');
      for (const p of points) {
        if (!isCoordInsideFeature(feature, p.coords)) outside.push(`${id}:${p.id}`);
      }
    }
    for (const c of COUNTRIES) {
      const snap = snapCoordsInsideFeature(getCountrySilhouetteFeature(c)!, c.capitalCoords);
      if (snap.offsetKm > 150) farSnaps.push(`${c.id}:${snap.offsetKm}km`);
    }
    for (const h of HISTORICAL_TERRITORIES) {
      const snap = snapCoordsInsideFeature(getHistoricalFeature(h)!, h.capitalCoords);
      if (snap.offsetKm > 150) farSnaps.push(`${h.id}:${snap.offsetKm}km`);
    }
    expect(outside).toEqual([]);
    expect(farSnaps).toEqual([]);
  });

  it('os 4 pontos são distintos e não se sobrepõem visualmente (≥ 10 px em 300×300)', () => {
    const overlaps: string[] = [];
    for (const [mode, id] of ALL) {
      const feature = getEntitySilhouetteFeature(mode, id)!;
      const projection = createSilhouetteProjection(feature, 300, 300, 20);
      const px = getCapitalClickablePoints(mode, id).map((p) => projection([p.coords[1], p.coords[0]])!);
      for (let i = 0; i < px.length; i++) {
        for (let j = i + 1; j < px.length; j++) {
          const d = Math.hypot(px[i][0] - px[j][0], px[i][1] - px[j][1]);
          if (d < 10) overlaps.push(`${id}:${i}-${j}:${d.toFixed(1)}px`);
        }
      }
    }
    expect(overlaps).toEqual([]);
  });
});
