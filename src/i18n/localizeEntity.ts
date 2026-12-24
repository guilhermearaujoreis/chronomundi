import entitiesEnRaw from '../data/i18n/entities-en.json';
import type {
  EntitiesEnDataset,
  HistoricalEntityEnTranslation,
  ModernEntityEnTranslation,
} from './types';
import { getContinentLabel, getHistoricalEraLabel } from './messages';
import type {
  Country,
  GameMode,
  HistoricalTerritory,
  Locale,
} from '../types/game';

const ENTITIES_EN = entitiesEnRaw as unknown as EntitiesEnDataset;

export type LocalizedCountry = Country & {
  continentLabel: string;
};

export type LocalizedHistoricalTerritory = HistoricalTerritory & {
  eraLabel: string;
};

export function getModernEntityEnTranslation(
  id: string
): ModernEntityEnTranslation | undefined {
  return ENTITIES_EN.modern[id];
}

export function getHistoricalEntityEnTranslation(
  id: string
): HistoricalEntityEnTranslation | undefined {
  return ENTITIES_EN.historical[id];
}

export function getLocalizedCountry(
  country: Country,
  locale: Locale = 'pt-BR'
): LocalizedCountry {
  if (locale === 'pt-BR') {
    return {
      ...country,
      continentLabel: country.continent,
    };
  }

  const tr = ENTITIES_EN.modern[country.id];
  if (!tr) {
    return {
      ...country,
      continentLabel: getContinentLabel(country.continent, locale),
    };
  }

  return {
    ...country,
    namePt: tr.name,
    aliases: tr.aliases,
    continentLabel: getContinentLabel(country.continent, locale),
    capital: tr.capital,
    topCities: tr.topCities,
    currency: {
      ...country.currency,
      namePt: tr.currencyName,
    },
    emblemDescription: tr.emblemDescription,
    topLanguages: tr.topLanguages,
    samplePhrase: {
      ...country.samplePhrase,
      translationPt: tr.samplePhrase.translation,
      language: tr.samplePhrase.language,
    },
    landmark: {
      ...country.landmark,
      namePt: tr.landmark.name,
      descriptionPt: tr.landmark.description,
    },
    trivia: {
      facts: {
        questionPt: tr.trivia.facts.question,
        optionsPt: tr.trivia.facts.options,
        correctIndex: country.trivia.facts.correctIndex,
      },
      general: {
        questionPt: tr.trivia.general.question,
        optionsPt: tr.trivia.general.options,
        correctIndex: country.trivia.general.correctIndex,
      },
      history: {
        questionPt: tr.trivia.history.question,
        optionsPt: tr.trivia.history.options,
        correctIndex: country.trivia.history.correctIndex,
      },
    },
  };
}

export function getLocalizedHistoricalTerritory(
  territory: HistoricalTerritory,
  locale: Locale = 'pt-BR'
): LocalizedHistoricalTerritory {
  if (locale === 'pt-BR') {
    return {
      ...territory,
      eraLabel: territory.era,
    };
  }

  const tr = ENTITIES_EN.historical[territory.id];
  if (!tr) {
    return {
      ...territory,
      eraLabel: getHistoricalEraLabel(territory.era, locale),
    };
  }

  return {
    ...territory,
    namePt: tr.name,
    aliases: tr.aliases,
    eraLabel: getHistoricalEraLabel(territory.era, locale),
    capital: tr.capital,
    emblemDescription: tr.emblemDescription,
    historicalRivals: tr.historicalRivals,
    governmentAndCurrency: {
      governmentPt: tr.governmentAndCurrency.government,
      currencyPt: tr.governmentAndCurrency.currency,
    },
    landmark: {
      ...territory.landmark,
      namePt: tr.landmark.name,
      descriptionPt: tr.landmark.description,
    },
    trivia: {
      facts: {
        questionPt: tr.trivia.facts.question,
        optionsPt: tr.trivia.facts.options,
        correctIndex: territory.trivia.facts.correctIndex,
      },
      general: {
        questionPt: tr.trivia.general.question,
        optionsPt: tr.trivia.general.options,
        correctIndex: territory.trivia.general.correctIndex,
      },
      history: {
        questionPt: tr.trivia.history.question,
        optionsPt: tr.trivia.history.options,
        correctIndex: territory.trivia.history.correctIndex,
      },
    },
  };
}

export function getLocalizedEntity(
  entity: Country | HistoricalTerritory,
  mode: GameMode,
  locale: Locale = 'pt-BR'
): LocalizedCountry | LocalizedHistoricalTerritory {
  if (mode === 'historical') {
    return getLocalizedHistoricalTerritory(
      entity as HistoricalTerritory,
      locale
    );
  }
  return getLocalizedCountry(entity as Country, locale);
}

/**
 * Retorna os termos de busca (nome principal + aliases) para a entidade no idioma ativo.
 * Quando `locale === 'en'`, inclui também os termos em PT-BR como fallback de busca
 * para não frustrar usuários bilíngues, mantendo `name` em inglês como principal.
 */
export function getEntitySearchTerms(
  entity: Country | HistoricalTerritory,
  locale: Locale = 'pt-BR'
): { name: string; aliases: string[] } {
  if (locale === 'pt-BR') {
    return {
      name: entity.namePt,
      aliases: entity.aliases,
    };
  }

  const tr =
    'iso2' in entity
      ? ENTITIES_EN.modern[entity.id]
      : ENTITIES_EN.historical[entity.id];

  if (!tr) {
    return {
      name: entity.namePt,
      aliases: entity.aliases,
    };
  }

  const mergedAliases = Array.from(
    new Set([...tr.aliases, entity.namePt, ...entity.aliases])
  );

  return {
    name: tr.name,
    aliases: mergedAliases,
  };
}
