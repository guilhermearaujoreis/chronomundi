import type { Locale } from '../types/game';

export type { Locale };

export interface TriviaQuestionEn {
  question: string;
  options: [string, string, string, string];
}

export interface ModernEntityEnTranslation {
  name: string;
  aliases: string[];
  capital: string;
  topCities: string[];
  currencyName: string;
  topLanguages: string[];
  samplePhrase: {
    translation: string;
    language: string;
  };
  emblemDescription: string;
  landmark: {
    name: string;
    description: string;
  };
  trivia: {
    facts: TriviaQuestionEn;
    general: TriviaQuestionEn;
    history: TriviaQuestionEn;
  };
}

export interface HistoricalEntityEnTranslation {
  name: string;
  aliases: string[];
  capital: string;
  emblemDescription: string;
  historicalRivals: string[];
  governmentAndCurrency: {
    government: string;
    currency: string;
  };
  landmark: {
    name: string;
    description: string;
  };
  trivia: {
    facts: TriviaQuestionEn;
    general: TriviaQuestionEn;
    history: TriviaQuestionEn;
  };
}

export interface EntitiesEnDataset {
  modern: Record<string, ModernEntityEnTranslation>;
  historical: Record<string, HistoricalEntityEnTranslation>;
}
