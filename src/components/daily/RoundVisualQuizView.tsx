import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { COUNTRY_BY_ID, HISTORICAL_BY_ID } from '../../data';
import { getLocalizedEntity } from '../../i18n/localizeEntity';
import { useLocale } from '../../i18n/useLocale';
import type { GameMode } from '../../types/game';
import type {
  VisualEntityQuizSpec,
  VisualEntityQuizState,
} from '../../utils/dailyRoundsEngine';
import { EmblemImage } from '../visuals/EmblemImage';
import { FlagImage } from '../visuals/FlagImage';
import { LandmarkImage } from '../visuals/LandmarkImage';
import { RoundFooterActions } from './RoundFooterActions';

type VisualQuizKind = 'bandeira' | 'marco' | 'emblema';

interface RoundVisualQuizViewProps {
  kind: VisualQuizKind;
  mode: GameMode;
  spec: VisualEntityQuizSpec;
  state: VisualEntityQuizState;
  onSelectEntity: (entityId: string) => void;
  onGiveUp: () => void;
  onNextRound: () => void;
}

export const RoundVisualQuizView: React.FC<RoundVisualQuizViewProps> = ({
  kind,
  mode,
  spec,
  state,
  onSelectEntity,
  onGiveUp,
  onNextRound,
}) => {
  const { locale, t } = useLocale();
  const isFinished = state.status !== 'pending';
  const remainingAttempts = Math.max(
    0,
    spec.maxAttempts - state.guessedEntityIds.length
  );

  return (
    <div className="space-y-5">
      <div className="text-center">
        <h2 className="text-lg font-extrabold text-white sm:text-xl">
          {spec.promptPt}
        </h2>
        <p className="mt-1 text-xs tabular-nums text-slate-400">
          {t('daily.neighbors.attemptsRemaining', {
            rem: remainingAttempts,
            max: spec.maxAttempts,
          })}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {spec.optionEntityIds.map((entityId) => {
          const rawEntity =
            mode === 'modern'
              ? COUNTRY_BY_ID.get(entityId)
              : HISTORICAL_BY_ID.get(entityId);
          if (!rawEntity) return null;
          const entity = getLocalizedEntity(rawEntity, mode, locale);

          const wasGuessed = state.guessedEntityIds.includes(entityId);
          const isCorrect = entityId === spec.correctEntityId;
          const revealName = isFinished || wasGuessed;

          let borderClass =
            'border-[#2a3852] bg-[#0f172a] hover:border-[#2563eb] hover:bg-[#1e293b]';
          if (wasGuessed && isCorrect) {
            borderClass = 'border-[#22c55e] bg-[#22c55e]/15 ring-2 ring-[#22c55e]/30';
          } else if (wasGuessed && !isCorrect) {
            borderClass = 'border-[#ef4444] bg-[#ef4444]/15 opacity-75';
          } else if (isFinished && isCorrect) {
            borderClass = 'border-[#22c55e] bg-[#22c55e]/10';
          }

          const flagSrc =
            'flagUrl' in entity ? entity.flagUrl : entity.flagPath;
          const emblemSrc =
            'emblemUrl' in entity ? entity.emblemUrl : entity.emblemPath;

          return (
            <button
              key={entityId}
              type="button"
              disabled={isFinished || wasGuessed}
              aria-label={
                revealName
                  ? entity.namePt
                  : kind === 'marco'
                    ? entity.landmark.namePt
                    : t('daily.visual.optionAria', { kind })
              }
              onClick={() => onSelectEntity(entityId)}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border p-2.5 text-left transition-all disabled:cursor-default ${borderClass}`}
            >
              {kind === 'bandeira' && (
                <FlagImage
                  src={flagSrc}
                  altPt={revealName ? entity.namePt : t('daily.visual.mysteryFlag')}
                  fallbackColors={entity.fallbackColors}
                  initials={'iso2' in entity ? entity.iso2 : undefined}
                  className="h-32 w-full sm:h-36"
                />
              )}

              {kind === 'emblema' && (
                <EmblemImage
                  src={emblemSrc}
                  altPt={revealName ? entity.namePt : t('daily.visual.mysteryEmblem')}
                  descriptionPt={
                    revealName ? entity.emblemDescription : undefined
                  }
                  fallbackColors={entity.fallbackColors}
                  initials={'iso2' in entity ? entity.iso2 : undefined}
                  className="h-36 w-full sm:h-40"
                />
              )}

              {kind === 'marco' && (
                <LandmarkImage
                  src={entity.landmark.imageUrl}
                  landmarkNamePt={entity.landmark.namePt}
                  entityNamePt={revealName ? entity.namePt : undefined}
                  descriptionPt={entity.landmark.descriptionPt}
                  fallbackColors={entity.fallbackColors}
                  className="h-40 w-full sm:h-44"
                />
              )}

              {/* Legenda pós-palpite ou nome do marco */}
              {(revealName || kind === 'marco') && (
                <div className="mt-2 flex items-center justify-between gap-2 px-1">
                  <div className="min-w-0 flex-1">
                    {kind === 'marco' && (
                      <p className="truncate text-xs font-bold text-slate-100">
                        {entity.landmark.namePt}
                      </p>
                    )}
                    {revealName && (
                      <p
                        className={`truncate text-xs font-bold ${
                          isCorrect ? 'text-[#84cc16]' : 'text-slate-300'
                        }`}
                      >
                        {entity.namePt}
                      </p>
                    )}
                  </div>
                  {wasGuessed && isCorrect && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#84cc16]" />
                  )}
                  {wasGuessed && !isCorrect && (
                    <XCircle className="h-4 w-4 shrink-0 text-[#ef4444]" />
                  )}
                </div>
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
};
