import React, { useMemo } from 'react';
import { CheckCircle2, Compass, XCircle } from 'lucide-react';
import { COUNTRIES, COUNTRY_BY_ID } from '../../data';
import type { GameMode } from '../../types/game';
import type {
  NeighborsRoundSpec,
  NeighborsRoundState,
} from '../../utils/dailyRoundsEngine';
import { AutocompleteInput } from '../ui/AutocompleteInput';
import { FlagImage } from '../visuals/FlagImage';
import { SilhouetteSVG } from '../visuals/SilhouetteSVG';
import { RoundFooterActions } from './RoundFooterActions';

interface RoundNeighborsViewProps {
  mode: GameMode;
  targetId: string;
  spec: NeighborsRoundSpec;
  state: NeighborsRoundState;
  onGuessCountry: (countryId: string) => void;
  onGiveUp: () => void;
  onNextRound: () => void;
}

export const RoundNeighborsView: React.FC<RoundNeighborsViewProps> = ({
  mode,
  targetId,
  spec,
  state,
  onGuessCountry,
  onGiveUp,
  onNextRound,
}) => {
  const isFinished = state.status !== 'pending';
  const remainingAttempts = Math.max(0, spec.maxAttempts - state.attemptsUsed);

  const guessedSet = useMemo(
    () => new Set(state.guessedCountryIds),
    [state.guessedCountryIds]
  );
  const foundSet = useMemo(
    () => new Set(state.foundCountryIds),
    [state.foundCountryIds]
  );

  const autocompleteItems = useMemo(
    () =>
      COUNTRIES.filter(
        (c) =>
          !guessedSet.has(c.id) && !(mode === 'modern' && c.id === targetId)
      ).map((c) => ({
        id: c.id,
        namePt: c.namePt,
        aliases: c.aliases,
        subtitlePt: c.continent,
      })),
    [guessedSet, mode, targetId]
  );

  const wrongGuesses = useMemo(
    () =>
      state.guessedCountryIds
        .filter((id) => !spec.targetCountryIds.includes(id))
        .map((id) => COUNTRY_BY_ID.get(id))
        .filter((c): c is NonNullable<typeof c> => Boolean(c)),
    [state.guessedCountryIds, spec.targetCountryIds]
  );

  // Sub-modo insular (país sem vizinhos terrestres/próximos)
  if (spec.variant === 'island-nearest') {
    return (
      <div className="space-y-5">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2a3852] bg-[#0f172a] px-3 py-1 text-xs font-semibold text-[#f59e0b]">
            <Compass className="h-3.5 w-3.5" />
            <span>Território Insular</span>
          </span>
          <h2 className="mt-2 text-lg font-extrabold text-white sm:text-xl">
            {spec.promptPt}
          </h2>
          <p className="mt-1 text-xs tabular-nums text-slate-400">
            Tentativas restantes: {remainingAttempts} de {spec.maxAttempts}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {spec.optionCountryIds.map((countryId) => {
            const country = COUNTRY_BY_ID.get(countryId);
            if (!country) return null;
            const isTarget = spec.targetCountryIds.includes(countryId);
            const wasGuessed = guessedSet.has(countryId);

            let cardClass =
              'border-[#2a3852] bg-[#0f172a] hover:border-[#2563eb] hover:bg-[#1e293b]';
            if (wasGuessed && isTarget) {
              cardClass = 'border-[#22c55e] bg-[#22c55e]/15';
            } else if (wasGuessed && !isTarget) {
              cardClass = 'border-[#ef4444] bg-[#ef4444]/15 opacity-75';
            } else if (isFinished && isTarget) {
              cardClass = 'border-[#22c55e]/70 bg-[#22c55e]/10';
            }

            return (
              <button
                key={countryId}
                type="button"
                disabled={isFinished || wasGuessed}
                onClick={() => onGuessCountry(countryId)}
                className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-colors disabled:cursor-default ${cardClass}`}
              >
                <FlagImage
                  src={country.flagUrl}
                  altPt={country.namePt}
                  fallbackColors={country.fallbackColors}
                  initials={country.iso2}
                  className="h-12 w-18 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-white">
                    {country.namePt}
                  </p>
                  <p className="truncate text-xs text-slate-400">
                    {country.continent}
                  </p>
                </div>
                {wasGuessed && isTarget && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#84cc16]" />
                )}
                {wasGuessed && !isTarget && (
                  <XCircle className="h-5 w-5 shrink-0 text-[#ef4444]" />
                )}
              </button>
            );
          })}
        </div>

        <RoundFooterActions
          status={state.status}
          onGiveUp={onGiveUp}
          onNextRound={onNextRound}
        />
      </div>
    );
  }

  // Modo padrão: múltiplos vizinhos (moderno) ou países sucessores (histórico)
  const slotPrefix =
    spec.variant === 'historical-successors' ? 'Sucessor' : 'Vizinho';
  const unfoundTargets = isFinished
    ? spec.targetCountryIds.filter((id) => !foundSet.has(id))
    : [];
  const displaySlots = [
    ...state.foundCountryIds.map((id) => ({ id, found: true })),
    ...unfoundTargets.map((id) => ({ id, found: false })),
  ];
  const emptyCount = Math.max(
    0,
    spec.targetCountryIds.length - displaySlots.length
  );

  return (
    <div className="space-y-5">
      <div className="text-center">
        <h2 className="text-lg font-extrabold text-white sm:text-xl">
          {spec.promptPt}
        </h2>
        <div className="mt-2 flex items-center justify-center gap-4 text-xs font-semibold tabular-nums">
          <span className="text-[#84cc16]">
            {state.foundCountryIds.length} / {spec.targetCountryIds.length}{' '}
            encontrados
          </span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-300">
            Tentativas restantes: {remainingAttempts}
          </span>
        </div>
      </div>

      {/* Silhueta de apoio */}
      <div className="flex justify-center">
        <div className="flex h-36 w-36 items-center justify-center rounded-2xl border border-[#2a3852] bg-[#0b1120] p-3">
          <SilhouetteSVG
            mode={mode}
            entityId={targetId}
            width={140}
            height={140}
            ariaLabelPt="Silhueta do território alvo"
            className="h-full w-full"
          />
        </div>
      </div>

      {!isFinished && (
        <div className="mx-auto w-full max-w-md">
          <AutocompleteInput
            items={autocompleteItems}
            clearOnSelect
            placeholderPt="Digite o nome de um país..."
            ariaLabelPt="Palpite de país vizinho ou sucessor"
            onSelect={(item) => onGuessCountry(item.id)}
          />
        </div>
      )}

      {/* Grade de alvos */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {displaySlots.map(({ id, found }) => {
          const country = COUNTRY_BY_ID.get(id);
          if (!country) return null;
          return (
            <div
              key={id}
              className={`flex items-center gap-3 rounded-xl border p-2.5 ${
                found
                  ? 'border-[#22c55e]/60 bg-[#22c55e]/15'
                  : 'border-[#f59e0b]/50 bg-[#f59e0b]/10'
              }`}
            >
              <FlagImage
                src={country.flagUrl}
                altPt={country.namePt}
                fallbackColors={country.fallbackColors}
                initials={country.iso2}
                className="h-9 w-14 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-white">
                  {country.namePt}
                </p>
                <p className="text-[11px] text-slate-300">
                  {found ? 'Encontrado' : 'Não encontrado'}
                </p>
              </div>
            </div>
          );
        })}

        {Array.from({ length: emptyCount }).map((_, idx) => (
          <div
            key={`empty-slot-${idx}`}
            className="flex h-14 items-center justify-between rounded-xl border border-[#2a3852] bg-[#0f172a] px-3.5 text-xs font-semibold text-slate-500"
          >
            <span className="tabular-nums">
              {slotPrefix} {displaySlots.length + idx + 1}
            </span>
            <span>?</span>
          </div>
        ))}
      </div>

      {/* Palpites incorretos */}
      {wrongGuesses.length > 0 && (
        <div className="rounded-xl border border-[#2a3852] bg-[#0f172a]/70 p-3">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-400">
            Palpites incorretos
          </p>
          <div className="flex flex-wrap gap-1.5">
            {wrongGuesses.map((c) => (
              <span
                key={c.id}
                className="inline-flex items-center gap-1 rounded-full border border-[#ef4444]/40 bg-[#ef4444]/10 px-2.5 py-1 text-xs font-semibold text-[#ef4444]"
              >
                <XCircle className="h-3 w-3" />
                <span>{c.namePt}</span>
              </span>
            ))}
          </div>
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
