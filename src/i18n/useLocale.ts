import { useCallback } from 'react';
import { useGameStore } from '../store/useGameStore';
import { t as translateMessage, type I18nMessageKey } from './messages';

export function useLocale() {
  const { locale, setLocale } = useGameStore();

  const t = useCallback(
    (key: I18nMessageKey, params?: Record<string, string | number>) =>
      translateMessage(locale, key, params),
    [locale]
  );

  return {
    locale,
    setLocale,
    t,
  };
}
