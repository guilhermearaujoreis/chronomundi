import type {
  CardinalDirection,
  Continent,
  GameMode,
  HistoricalEra,
  KnowledgeDimension,
  Locale,
} from '../types/game';

export const UI_MESSAGES = {
  'pt-BR': {
    'app.name': 'ChronoMundi',
    'mode.modern': 'Mundo Atual',
    'mode.historical': 'Modo Histórico',
    'mode.all': 'Todos os modos',
    'nav.daily': 'Desafio Diário',
    'nav.archive': 'Arquivo & Estatísticas',
    'nav.practice': 'Modo Treino',
    'nav.map': 'Mapa de Conhecimento',
    'nav.diagnostics': 'Diagnóstico',
    'common.loading': 'Carregando...',
    'common.back': 'Voltar',
    'common.save': 'Salvar',
    'common.cancel': 'Cancelar',
    'common.confirm': 'Confirmar',
    'common.search': 'Buscar',
    'common.all': 'Todos',
    'common.archiveTag': 'Arquivo',
    'common.km': 'km',
    'common.km2': 'km²',
    'common.hab': 'hab.',
    'common.xp': 'XP',
    'share.territory': 'Território',
    'share.bonus': 'Bônus',
    'unit.yearBC': '{year} a.C.',
    'unit.yearAD': '{year} d.C.',
  },
  en: {
    'app.name': 'ChronoMundi',
    'mode.modern': 'Modern World',
    'mode.historical': 'Historical Mode',
    'mode.all': 'All modes',
    'nav.daily': 'Daily Challenge',
    'nav.archive': 'Archive & Stats',
    'nav.practice': 'Practice Mode',
    'nav.map': 'Knowledge Map',
    'nav.diagnostics': 'Diagnostics',
    'common.loading': 'Loading...',
    'common.back': 'Back',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.confirm': 'Confirm',
    'common.search': 'Search',
    'common.all': 'All',
    'common.archiveTag': 'Archive',
    'common.km': 'km',
    'common.km2': 'sq km',
    'common.hab': 'pop.',
    'common.xp': 'XP',
    'share.territory': 'Territory',
    'share.bonus': 'Bonus',
    'unit.yearBC': '{year} BC',
    'unit.yearAD': '{year} AD',
  },
} as const;

export type I18nMessageKey = keyof (typeof UI_MESSAGES)['pt-BR'];

export function t(
  locale: Locale,
  key: I18nMessageKey,
  params?: Record<string, string | number>
): string {
  const dict = UI_MESSAGES[locale] ?? UI_MESSAGES['pt-BR'];
  let template: string = dict[key] ?? UI_MESSAGES['pt-BR'][key] ?? key;
  if (params) {
    for (const [paramKey, paramValue] of Object.entries(params)) {
      template = template.replace(
        new RegExp(`\\{${paramKey}\\}`, 'g'),
        String(paramValue)
      );
    }
  }
  return template;
}

export function formatNumber(
  value: number,
  locale: Locale = 'pt-BR',
  options?: Intl.NumberFormatOptions
): string {
  return value.toLocaleString(locale === 'en' ? 'en-US' : 'pt-BR', options);
}

export function formatDateLabel(dateKey: string, locale: Locale = 'pt-BR'): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return dateKey;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString(locale === 'en' ? 'en-US' : 'pt-BR', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatHistoricalYear(
  year: number,
  locale: Locale = 'pt-BR'
): string {
  if (year < 0) {
    return locale === 'en'
      ? `${Math.abs(year)} BC`
      : `${Math.abs(year)} a.C.`;
  }
  if (year < 1000) {
    return locale === 'en' ? `${year} AD` : `${year} d.C.`;
  }
  return String(year);
}

export function formatHistoricalPeriod(
  startYear: number,
  endYear: number,
  locale: Locale = 'pt-BR'
): string {
  return `${formatHistoricalYear(startYear, locale)} – ${formatHistoricalYear(endYear, locale)}`;
}

const CONTINENT_LABELS: Record<Continent, Record<Locale, string>> = {
  'América do Norte': { 'pt-BR': 'América do Norte', en: 'North America' },
  'América do Sul': { 'pt-BR': 'América do Sul', en: 'South America' },
  Europa: { 'pt-BR': 'Europa', en: 'Europe' },
  África: { 'pt-BR': 'África', en: 'Africa' },
  Ásia: { 'pt-BR': 'Ásia', en: 'Asia' },
  Oceania: { 'pt-BR': 'Oceania', en: 'Oceania' },
};

export function getContinentLabel(
  continent: Continent,
  locale: Locale = 'pt-BR'
): string {
  return CONTINENT_LABELS[continent]?.[locale] ?? continent;
}

const HISTORICAL_ERA_LABELS: Record<HistoricalEra, Record<Locale, string>> = {
  Antiguidade: { 'pt-BR': 'Antiguidade', en: 'Antiquity' },
  'Idade Média': { 'pt-BR': 'Idade Média', en: 'Middle Ages' },
  'Era Moderna': { 'pt-BR': 'Era Moderna', en: 'Early Modern Era' },
  'Século XIX': { 'pt-BR': 'Século XIX', en: '19th Century' },
  'Século XX': { 'pt-BR': 'Século XX', en: '20th Century' },
};

export function getHistoricalEraLabel(
  era: HistoricalEra,
  locale: Locale = 'pt-BR'
): string {
  return HISTORICAL_ERA_LABELS[era]?.[locale] ?? era;
}

export function getRegionOrEraLabel(
  regionOrEra: string,
  mode: GameMode,
  locale: Locale = 'pt-BR'
): string {
  if (regionOrEra === 'all') {
    return locale === 'en' ? 'All' : 'Todos';
  }
  if (mode === 'historical') {
    return getHistoricalEraLabel(regionOrEra as HistoricalEra, locale);
  }
  return getContinentLabel(regionOrEra as Continent, locale);
}

const CARDINAL_LABELS: Record<CardinalDirection, Record<Locale, string>> = {
  N: { 'pt-BR': 'Norte', en: 'North' },
  NE: { 'pt-BR': 'Nordeste', en: 'Northeast' },
  E: { 'pt-BR': 'Leste', en: 'East' },
  SE: { 'pt-BR': 'Sudeste', en: 'Southeast' },
  S: { 'pt-BR': 'Sul', en: 'South' },
  SW: { 'pt-BR': 'Sudoeste', en: 'Southwest' },
  W: { 'pt-BR': 'Oeste', en: 'West' },
  NW: { 'pt-BR': 'Noroeste', en: 'Northwest' },
};

export function getCardinalLabel(
  direction: CardinalDirection,
  locale: Locale = 'pt-BR'
): string {
  return CARDINAL_LABELS[direction]?.[locale] ?? direction;
}

export function getKnowledgeDimensionLabel(
  dimension: KnowledgeDimension,
  mode: GameMode = 'modern',
  locale: Locale = 'pt-BR'
): string {
  if (locale === 'en') {
    switch (dimension) {
      case 'silhouette':
        return 'Silhouette';
      case 'flag':
        return 'Flag';
      case 'emblem':
        return 'Coat of Arms / Emblem';
      case 'capital':
        return 'Capital';
      case 'neighborsOrSuccessors':
        return mode === 'historical' ? 'Successor Countries' : 'Neighbors';
      case 'facts':
        return 'Facts & Data';
    }
  }
  switch (dimension) {
    case 'silhouette':
      return 'Silhueta';
    case 'flag':
      return 'Bandeira';
    case 'emblem':
      return 'Brasão / Emblema';
    case 'capital':
      return 'Capital';
    case 'neighborsOrSuccessors':
      return mode === 'historical' ? 'Países sucessores' : 'Vizinhos';
    case 'facts':
      return 'Fatos e Dados';
  }
}
