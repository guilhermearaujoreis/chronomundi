import React, { useMemo } from 'react';
import { Check, Lock, MapPin, X } from 'lucide-react';
import { COUNTRIES, HISTORICAL_TERRITORIES } from '../../data';
import {
  getLocalizedCountry,
  getLocalizedHistoricalTerritory,
} from '../../i18n/localizeEntity';
import { useLocale } from '../../i18n/useLocale';
import type { ClickablePoint, GameMode } from '../../types/game';
import type {
  CapitalRoundSpec,
  CapitalRoundState,
} from '../../utils/dailyRoundsEngine';
import { normalizeSearchText } from '../../utils/geo';
import { AutocompleteInput, type AutocompleteOption } from '../ui/AutocompleteInput';
import { SilhouetteSVG } from '../visuals/SilhouetteSVG';
import { RoundFooterActions } from './RoundFooterActions';

interface RoundCapitalViewProps {
  mode: GameMode;
  targetId: string;
  targetNamePt: string;
  spec: CapitalRoundSpec;
  state: CapitalRoundState;
  onGuessName: (capitalName: string) => void;
  onGuessPoint: (pointId: string) => void;
  onGiveUp: () => void;
  onNextRound: () => void;
}

export const RoundCapitalView: React.FC<RoundCapitalViewProps> = ({
  mode,
  targetId,
  targetNamePt,
  spec,
  state,
  onGuessName,
  onGuessPoint,
  onGiveUp,
  onNextRound,
}) => {
  const { locale, t } = useLocale();
  const isFinished = state.status !== 'pending';
  const guessedNorms = useMemo(
    () => new Set(state.nameGuesses.map((g) => normalizeSearchText(g))),
    [state.nameGuesses]
  );

  const capitalOptions = useMemo<AutocompleteOption[]>(() => {
    const map = new Map<string, AutocompleteOption>();
    const register = (capName: string, subtitlePt: string) => {
      const norm = normalizeSearchText(capName);
      if (!norm || map.has(norm)) return;
      map.set(norm, {
        id: norm,
        namePt: capName,
        aliases: [],
        subtitlePt,
      });
    };

    register(spec.capitalNamePt, targetNamePt);
    for (const rawC of COUNTRIES) {
      const c = getLocalizedCountry(rawC, locale);
      register(c.capital, c.namePt);
    }
    for (const rawH of HISTORICAL_TERRITORIES) {
      const h = getLocalizedHistoricalTerritory(rawH, locale);
      register(h.capital, h.namePt);
    }

    return Array.from(map.values())
      .filter((opt) => !guessedNorms.has(opt.id))
      .sort((a, b) =>
        a.namePt.localeCompare(b.namePt, locale === 'en' ? 'en-US' : 'pt-BR')
      );
  }, [spec.capitalNamePt, targetNamePt, guessedNorms, locale]);

  const pointsWithState: ClickablePoint[] = useMemo(() => {
    return spec.clickablePoints.map((pt) => {
      const wasClicked = state.clickedPointIds.includes(pt.id);
      if (wasClicked) {
        return {
          ...pt,
          state: pt.id === 'capital' ? 'correct' : 'wrong',
        };
      }
      if ((state.stage === 'done' || isFinished) && pt.id === 'capital') {
        return { ...pt, state: 'correct' };
      }
      return { ...pt, state: 'default' };
    });
  }, [spec.clickablePoints, state.clickedPointIds, state.stage, isFinished]);

  const remainingNameAttempts = Math.max(
    0,
    spec.maxNameAttempts - state.nameGuesses.length
  );
  const remainingLocateAttempts = Math.max(
    0,
    spec.maxLocateAttempts - state.clickedPointIds.length
  );

  return (
    <div className="space-y-5">
      {/* Abas de sub-etapa: 1. NOME | 2. LOCALIZAR */}
      <div className="grid grid-cols-2 gap-2">
        <div
          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-extrabold uppercase tracking-wide ${
            state.stage === 'name' && !isFinished
              ? 'border-white bg-white text-[#0b1120]'
              : state.nameWon
                ? 'border-[#22c55e]/50 bg-[#22c55e]/15 text-[#84cc16]'
                : 'border-[#ef4444]/50 bg-[#ef4444]/15 text-[#ef4444]'
          }`}
        >
          <span>{t('daily.capital.tabName')}</span>
          {state.stage !== 'name' &&
            (state.nameWon ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <X className="h-3.5 w-3.5" />
            ))}
        </div>

        <div
          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-extrabold uppercase tracking-wide ${
            state.stage === 'locate' && !isFinished
              ? 'border-white bg-white text-[#0b1120]'
              : state.stage === 'done'
                ? state.locateWon
                  ? 'border-[#22c55e]/50 bg-[#22c55e]/15 text-[#84cc16]'
                  : 'border-[#ef4444]/50 bg-[#ef4444]/15 text-[#ef4444]'
                : 'border-[#2a3852] bg-[#0f172a] text-slate-500'
          }`}
        >
          <span>{t('daily.capital.tabLocate')}</span>
          {state.stage === 'name' && !isFinished && (
            <Lock className="h-3.5 w-3.5" />
          )}
          {state.stage === 'done' &&
            (state.locateWon ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <X className="h-3.5 w-3.5" />
            ))}
        </div>
      </div>

      {/* Sub-etapa 1: NOME */}
      {state.stage === 'name' && !isFinished ? (
        <div className="space-y-4">
          <div className="text-center">
            <h2 className="text-lg font-extrabold text-white sm:text-xl">
              {t('daily.capital.namePrompt', { target: targetNamePt })}
            </h2>
            <p className="mt-1 text-xs tabular-nums text-slate-400">
              {t('daily.neighbors.attemptsRemaining', {
                rem: remainingNameAttempts,
                max: spec.maxNameAttempts,
              })}
            </p>
          </div>

          <div className="flex justify-center">
            <div className="flex h-44 w-44 items-center justify-center rounded-2xl border border-[#2a3852] bg-[#0b1120] p-3">
              <SilhouetteSVG
                mode={mode}
                entityId={targetId}
                width={180}
                height={180}
                ariaLabelPt={t('daily.capital.silhouetteAria', {
                  target: targetNamePt,
                })}
                className="h-full w-full"
              />
            </div>
          </div>

          <div className="mx-auto w-full max-w-md">
            <AutocompleteInput
              items={capitalOptions}
              clearOnSelect
              placeholderPt={t('daily.capital.placeholder')}
              ariaLabelPt={t('daily.capital.inputAria')}
              onSelect={(item) => onGuessName(item.namePt)}
            />
          </div>

          <div className="mx-auto w-full max-w-md space-y-2">
            {state.nameGuesses.map((guess, idx) => (
              <div
                key={`${guess}-${idx}`}
                className="flex items-center justify-between rounded-xl border border-[#ef4444]/50 bg-[#ef4444]/10 px-3.5 py-2 text-xs font-bold text-[#ef4444]"
              >
                <span>{guess}</span>
                <X className="h-4 w-4" />
              </div>
            ))}
            {Array.from({ length: remainingNameAttempts }).map((_, idx) => (
              <div
                key={`cap-empty-${idx}`}
                className="flex h-9 items-center justify-center rounded-xl border border-dashed border-[#2a3852] bg-[#0f172a]/50 text-xs font-semibold tabular-nums text-slate-500"
              >
                {t('daily.primary.attemptOf', {
                  num: state.nameGuesses.length + idx + 1,
                  max: spec.maxNameAttempts,
                })}
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Sub-etapa 2: LOCALIZAR (ou resumo após concluir) */
        <div className="space-y-4">
          <div className="text-center">
            <h2 className="text-lg font-extrabold text-white sm:text-xl">
              {isFinished
                ? t('daily.capital.locateFinished', {
                    capital: spec.capitalNamePt,
                  })
                : t('daily.capital.locatePrompt', {
                    capital: spec.capitalNamePt,
                    target: targetNamePt,
                  })}
            </h2>
            {!isFinished && (
              <p className="mt-1 flex items-center justify-center gap-1.5 text-xs tabular-nums text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-[#2563eb]" />
                <span>
                  {t('daily.capital.locateHint', {
                    rem: remainingLocateAttempts,
                    max: spec.maxLocateAttempts,
                  })}
                </span>
              </p>
            )}
          </div>

          <div className="flex justify-center rounded-2xl border border-[#2a3852] bg-[#0b1120] p-4 sm:p-6">
            <div className="h-64 w-64 sm:h-72 sm:w-72">
              <SilhouetteSVG
                mode={mode}
                entityId={targetId}
                width={280}
                height={280}
                ariaLabelPt={t('daily.capital.locateMapAria', {
                  capital: spec.capitalNamePt,
                })}
                clickablePoints={pointsWithState}
                onPointClick={
                  isFinished
                    ? undefined
                    : (point) => {
                        if (!state.clickedPointIds.includes(point.id)) {
                          onGuessPoint(point.id);
                        }
                      }
                }
                className="h-full w-full"
              />
            </div>
          </div>

          {isFinished && (
            <div className="mx-auto flex max-w-md flex-wrap items-center justify-center gap-3 text-xs font-bold">
              <span
                className={`rounded-full border px-3 py-1 ${
                  state.nameWon
                    ? 'border-[#22c55e]/50 bg-[#22c55e]/15 text-[#84cc16]'
                    : 'border-[#ef4444]/50 bg-[#ef4444]/15 text-[#ef4444]'
                }`}
              >
                {t('daily.capital.nameBadge', {
                  capital: spec.capitalNamePt,
                  result: state.nameWon
                    ? t('daily.capital.hit')
                    : t('daily.capital.miss'),
                })}
              </span>
              <span
                className={`rounded-full border px-3 py-1 ${
                  state.locateWon
                    ? 'border-[#22c55e]/50 bg-[#22c55e]/15 text-[#84cc16]'
                    : 'border-[#ef4444]/50 bg-[#ef4444]/15 text-[#ef4444]'
                }`}
              >
                {t('daily.capital.locateBadge', {
                  result: state.locateWon
                    ? t('daily.capital.hit')
                    : t('daily.capital.miss'),
                })}
              </span>
            </div>
          )}
        </div>
      )}

      <RoundFooterActions
        status={state.status}
        onGiveUp={onGiveUp}
        onNextRound={onNextRound}
      />
    </div>
  );
};
