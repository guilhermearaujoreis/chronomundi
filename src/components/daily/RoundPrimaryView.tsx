import React, { useMemo } from 'react';
import { ArrowRight, CheckCircle2, Flag, XCircle } from 'lucide-react';
import { COUNTRIES, HISTORICAL_TERRITORIES } from '../../data';
import { getEntitySearchTerms } from '../../i18n/localizeEntity';
import {
  formatHistoricalPeriod,
  formatNumber,
  getContinentLabel,
  getHistoricalEraLabel,
} from '../../i18n/messages';
import { useLocale } from '../../i18n/useLocale';
import type { GameMode } from '../../types/game';
import type {
  PrimaryRoundSpec,
  PrimaryRoundState,
} from '../../utils/dailyRoundsEngine';
import { AutocompleteInput } from '../ui/AutocompleteInput';
import { SilhouetteSVG } from '../visuals/SilhouetteSVG';

interface RoundPrimaryViewProps {
  mode: GameMode;
  targetId: string;
  spec: PrimaryRoundSpec;
  state: PrimaryRoundState;
  onGuess: (entityId: string) => void;
  onGiveUp: () => void;
  onNextRound: () => void;
}

export const RoundPrimaryView: React.FC<RoundPrimaryViewProps> = ({
  mode,
  targetId,
  spec,
  state,
  onGuess,
  onGiveUp,
  onNextRound,
}) => {
  const { locale, t } = useLocale();
  const isFinished = state.status !== 'pending';
  const guessedIds = useMemo(
    () => new Set(state.guesses.map((g) => g.entityId)),
    [state.guesses]
  );

  const autocompleteItems = useMemo(() => {
    if (mode === 'modern') {
      return COUNTRIES.filter((c) => !guessedIds.has(c.id)).map((c) => {
        const terms = getEntitySearchTerms(c, locale);
        return {
          id: c.id,
          namePt: terms.name,
          aliases: terms.aliases,
          subtitlePt: getContinentLabel(c.continent, locale),
        };
      });
    }
    return HISTORICAL_TERRITORIES.filter((h) => !guessedIds.has(h.id)).map(
      (h) => {
        const terms = getEntitySearchTerms(h, locale);
        return {
          id: h.id,
          namePt: terms.name,
          aliases: terms.aliases,
          subtitlePt: `${getHistoricalEraLabel(h.era, locale)} (${formatHistoricalPeriod(
            h.startYear,
            h.endYear,
            locale
          )})`,
        };
      }
    );
  }, [mode, guessedIds, locale]);

  const remainingSlots = Math.max(0, spec.maxAttempts - state.guesses.length);

  return (
    <div className="space-y-5">
      <div className="text-center">
        <h2 className="text-lg font-extrabold text-white sm:text-xl">
          {mode === 'modern'
            ? t('daily.primary.promptModern')
            : t('daily.primary.promptHistorical')}
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          {t('daily.primary.subtitlePrefix')}{' '}
          <span className="font-bold tabular-nums text-slate-200">
            {spec.maxAttempts}
          </span>{' '}
          {t('daily.primary.subtitleMiddle')}{' '}
          <span className="font-bold tabular-nums text-slate-200">12</span>{' '}
          {t('daily.primary.subtitleSuffix')}
        </p>
      </div>

      {/* Silhueta */}
      <div className="flex flex-col items-center rounded-2xl border border-[#2a3852] bg-[#0b1120] p-4 sm:p-6">
        <div className="flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
          <SilhouetteSVG
            mode={mode}
            entityId={targetId}
            width={260}
            height={260}
            ariaLabelPt={t('daily.primary.silhouetteAria')}
            className="h-full w-full"
          />
        </div>

        {/* Banner de resultado quando encerrado */}
        {isFinished && (
          <div
            className={`mt-4 flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-bold ${
              state.status === 'won'
                ? 'border-[#22c55e]/60 bg-[#22c55e]/15 text-[#84cc16]'
                : 'border-[#ef4444]/60 bg-[#ef4444]/15 text-[#ef4444]'
            }`}
          >
            {state.status === 'won' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <XCircle className="h-4 w-4 shrink-0" />
            )}
            <span>
              {mode === 'modern'
                ? t('daily.primary.countryLabel')
                : t('daily.primary.territoryLabel')}{' '}
              <strong className="text-white">{spec.targetNamePt}</strong>
            </span>
          </div>
        )}
      </div>

      {/* Campo de palpite */}
      {!isFinished && (
        <div className="mx-auto flex w-full max-w-md flex-col gap-2 sm:flex-row sm:items-center">
          <div className="flex-1">
            <AutocompleteInput
              key={`${mode}-${targetId}-${locale}`}
              items={autocompleteItems}
              clearOnSelect
              placeholderPt={
                mode === 'modern'
                  ? t('daily.primary.placeholderModern')
                  : t('daily.primary.placeholderHistorical')
              }
              ariaLabelPt={t('daily.primary.inputAria')}
              onSelect={(item) => onGuess(item.id)}
            />
          </div>
          <button
            type="button"
            onClick={onGiveUp}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#2a3852] bg-[#0f172a] px-3.5 py-2.5 text-xs font-bold text-slate-300 transition-colors hover:border-[#ef4444]/60 hover:bg-[#ef4444]/10 hover:text-[#ef4444]"
          >
            <Flag className="h-3.5 w-3.5" />
            <span>{t('daily.giveUp')}</span>
          </button>
        </div>
      )}

      {/* Lista de tentativas (até 6) */}
      <div className="mx-auto w-full max-w-md space-y-2">
        {state.guesses.map((guess, idx) => (
          <div
            key={`${guess.entityId}-${idx}`}
            className={`grid grid-cols-12 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold sm:text-sm ${
              guess.isCorrect
                ? 'border-[#22c55e] bg-[#22c55e]/15 text-[#84cc16]'
                : 'border-[#2a3852] bg-[#0f172a] text-slate-100'
            }`}
          >
            <div className="col-span-5 truncate">{guess.namePt}</div>
            <div className="col-span-3 text-center tabular-nums">
              {formatNumber(guess.distanceKm, locale)} {t('common.km')}
            </div>
            <div
              className="col-span-2 text-center"
              title={
                guess.isCorrect
                  ? t('daily.primary.exactHit')
                  : t('daily.primary.directionTitle', {
                      label: guess.arrow.labelPt,
                    })
              }
            >
              {guess.isCorrect ? '🎉' : guess.arrow.arrow}
            </div>
            <div
              className={`col-span-2 text-right tabular-nums ${
                guess.isCorrect ? 'text-[#84cc16]' : 'text-[#f59e0b]'
              }`}
            >
              {guess.proximityPercent}%
            </div>
          </div>
        ))}

        {Array.from({ length: remainingSlots }).map((_, idx) => {
          const attemptNum = state.guesses.length + idx + 1;
          return (
            <div
              key={`empty-${attemptNum}`}
              className="flex h-10 items-center justify-center rounded-xl border border-dashed border-[#2a3852]/80 bg-[#0f172a]/50 text-xs font-semibold tabular-nums text-slate-500"
            >
              {attemptNum === state.guesses.length + 1 && !isFinished
                ? t('daily.primary.attemptOf', {
                    num: attemptNum,
                    max: spec.maxAttempts,
                  })
                : t('daily.primary.slotNum', { num: attemptNum })}
            </div>
          );
        })}
      </div>

      {/* Botão para avançar após encerrar a Rodada 1 */}
      {isFinished && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={onNextRound}
            className="inline-flex items-center gap-2 rounded-xl bg-[#84cc16] px-6 py-3 text-sm font-extrabold text-[#0b1120] shadow-lg transition-colors hover:bg-[#a3e635]"
          >
            <span>{t('daily.primary.continueBonus')}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
