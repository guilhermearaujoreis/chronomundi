import React, { useState } from 'react';
import { Check, Languages, Lock, Swords, X } from 'lucide-react';
import { useLocale } from '../../i18n/useLocale';
import type { GameMode } from '../../types/game';
import {
  getTriviaLayerLabel,
  TRIVIA_LAYER_ORDER,
  type DualQuestionRoundSpec,
  type DualQuestionRoundState,
  type LanguagesOrRivalsRoundSpec,
  type LanguagesOrRivalsRoundState,
  type MultipleChoiceQuestionSpec,
  type SingleChoiceRoundState,
  type TriviaLayerKey,
  type TriviaRoundSpec,
  type TriviaRoundState,
} from '../../utils/dailyRoundsEngine';
import { normalizeSearchText } from '../../utils/geo';
import { SilhouetteSVG } from '../visuals/SilhouetteSVG';
import { RoundFooterActions } from './RoundFooterActions';

// ---------------- Rodada 6: Trivia (3 camadas) ----------------

interface RoundTriviaViewProps {
  spec: TriviaRoundSpec;
  state: TriviaRoundState;
  onSelectOption: (optionIndex: 0 | 1 | 2 | 3) => void;
  onGiveUp: () => void;
  onNextRound: () => void;
}

export const RoundTriviaView: React.FC<RoundTriviaViewProps> = ({
  spec,
  state,
  onSelectOption,
  onGiveUp,
  onNextRound,
}) => {
  const { locale, t } = useLocale();
  const isFinished = state.status !== 'pending';
  const [reviewLayer, setReviewLayer] = useState<TriviaLayerKey | null>(null);

  const activeLayerIndex = Math.min(2, state.currentLayerIndex);
  const activeLayerKey = TRIVIA_LAYER_ORDER[activeLayerIndex];
  const displayedLayerKey =
    reviewLayer &&
    (isFinished ||
      TRIVIA_LAYER_ORDER.indexOf(reviewLayer) <= state.currentLayerIndex)
      ? reviewLayer
      : activeLayerKey;

  const question = spec.layers[displayedLayerKey];
  const selectedIdx = state.selectedIndices[displayedLayerKey];
  const layerResult = state.layerResults[displayedLayerKey];
  const isLayerAnswered = selectedIdx !== null || isFinished;

  return (
    <div className="space-y-5">
      {/* Abas das 3 camadas */}
      <div className="grid grid-cols-3 gap-2">
        {TRIVIA_LAYER_ORDER.map((key, idx) => {
          const unlocked = idx <= state.currentLayerIndex || isFinished;
          const res = state.layerResults[key];
          const isCurrent = displayedLayerKey === key;

          let tabClass =
            'border-[#2a3852] bg-[#0f172a] text-slate-500 cursor-not-allowed';
          if (isCurrent) {
            tabClass = 'border-white bg-white text-[#0b1120]';
          } else if (res === true) {
            tabClass =
              'border-[#22c55e]/50 bg-[#22c55e]/15 text-[#84cc16] hover:bg-[#22c55e]/25';
          } else if (res === false) {
            tabClass =
              'border-[#ef4444]/50 bg-[#ef4444]/15 text-[#ef4444] hover:bg-[#ef4444]/25';
          } else if (unlocked) {
            tabClass =
              'border-[#2a3852] bg-[#162032] text-slate-200 hover:border-slate-400';
          }

          return (
            <button
              key={key}
              type="button"
              disabled={!unlocked}
              onClick={() =>
                setReviewLayer(key === activeLayerKey && !isFinished ? null : key)
              }
              className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-xs font-extrabold uppercase tracking-wide transition-colors ${tabClass}`}
            >
              <span>{getTriviaLayerLabel(key, locale)}</span>
              {!unlocked && <Lock className="h-3 w-3" />}
              {res === true && <Check className="h-3.5 w-3.5" />}
              {res === false && <X className="h-3.5 w-3.5" />}
            </button>
          );
        })}
      </div>

      <div className="text-center">
        <p className="text-xs font-semibold tabular-nums text-slate-400">
          {t('daily.trivia.scoreLine')}{' '}
          <strong className="text-[#84cc16]">{state.correctCount} / 3</strong>{' '}
          {t('daily.trivia.minToWin')}
        </p>
        <h2 className="mt-2 text-base font-extrabold text-white sm:text-lg">
          {question.questionPt}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {question.optionsPt.map((opt, idx) => {
          const optIdx = idx as 0 | 1 | 2 | 3;
          const isSelected = selectedIdx === optIdx;
          const isCorrectOpt = optIdx === question.correctIndex;

          let btnClass =
            'border-[#2a3852] bg-[#1e3a8a]/75 text-white hover:bg-[#2563eb]';
          if (isLayerAnswered) {
            if (isCorrectOpt) {
              btnClass = 'border-[#22c55e] bg-[#22c55e]/20 text-[#84cc16]';
            } else if (isSelected && !isCorrectOpt) {
              btnClass = 'border-[#ef4444] bg-[#ef4444]/15 text-[#ef4444]';
            } else {
              btnClass =
                'border-[#2a3852] bg-[#0f172a] text-slate-400 opacity-70';
            }
          }

          return (
            <button
              key={`${displayedLayerKey}-${optIdx}`}
              type="button"
              disabled={isLayerAnswered}
              onClick={() => {
                setReviewLayer(null);
                onSelectOption(optIdx);
              }}
              className={`flex min-h-[3.25rem] items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm font-bold transition-colors disabled:cursor-default ${btnClass}`}
            >
              <span>{opt}</span>
              {isLayerAnswered && isCorrectOpt && (
                <Check className="h-4 w-4 shrink-0 text-[#84cc16]" />
              )}
              {isLayerAnswered && isSelected && !isCorrectOpt && (
                <X className="h-4 w-4 shrink-0 text-[#ef4444]" />
              )}
            </button>
          );
        })}
      </div>

      {reviewLayer &&
        !isFinished &&
        reviewLayer !== activeLayerKey &&
        layerResult !== null && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setReviewLayer(null)}
              className="rounded-xl bg-[#2563eb] px-4 py-2 text-xs font-bold text-white hover:bg-blue-500"
            >
              {t('daily.trivia.backToCurrent', {
                layer: getTriviaLayerLabel(activeLayerKey, locale),
              })}
            </button>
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

// ---------------- Rodada 9: Línguas & Frase / Rivais Históricos ----------------

interface RoundLanguagesViewProps {
  mode: GameMode;
  targetId: string;
  spec: LanguagesOrRivalsRoundSpec;
  state: LanguagesOrRivalsRoundState;
  onSelectPrimary: (choice: string) => void;
  onSelectPhraseLanguage: (lang: string) => void;
  onGiveUp: () => void;
  onNextRound: () => void;
}

export const RoundLanguagesView: React.FC<RoundLanguagesViewProps> = ({
  mode,
  targetId,
  spec,
  state,
  onSelectPrimary,
  onSelectPhraseLanguage,
  onGiveUp,
  onNextRound,
}) => {
  const { t } = useLocale();
  const isFinished = state.status !== 'pending';
  const isModern = spec.variant === 'modern-languages';
  const targetNorms = new Set(spec.targetItems.map((t) => normalizeSearchText(t)));
  const selectedNorms = new Set(
    state.selectedPrimaryItems.map((s) => normalizeSearchText(s))
  );

  return (
    <div className="space-y-5">
      {isModern && (
        <div className="grid grid-cols-2 gap-2">
          <div
            className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-extrabold uppercase tracking-wide ${
              state.stage === 'primary' && !isFinished
                ? 'border-white bg-white text-[#0b1120]'
                : state.primaryWon
                  ? 'border-[#22c55e]/50 bg-[#22c55e]/15 text-[#84cc16]'
                  : 'border-[#ef4444]/50 bg-[#ef4444]/15 text-[#ef4444]'
            }`}
          >
            <span>{t('daily.languages.tabPrimary')}</span>
            {state.stage !== 'primary' &&
              (state.primaryWon ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <X className="h-3.5 w-3.5" />
              ))}
          </div>
          <div
            className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-extrabold uppercase tracking-wide ${
              state.stage === 'phrase' && !isFinished
                ? 'border-white bg-white text-[#0b1120]'
                : state.stage === 'done'
                  ? state.phraseWon
                    ? 'border-[#22c55e]/50 bg-[#22c55e]/15 text-[#84cc16]'
                    : 'border-[#ef4444]/50 bg-[#ef4444]/15 text-[#ef4444]'
                  : 'border-[#2a3852] bg-[#0f172a] text-slate-500'
            }`}
          >
            <span>{t('daily.languages.tabPhrase')}</span>
            {state.stage === 'primary' && !isFinished && (
              <Lock className="h-3.5 w-3.5" />
            )}
            {state.stage === 'done' &&
              (state.phraseWon ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <X className="h-3.5 w-3.5" />
              ))}
          </div>
        </div>
      )}

      {state.stage === 'primary' && !isFinished ? (
        <>
          <div className="text-center">
            <h2 className="text-lg font-extrabold text-white sm:text-xl">
              {spec.primaryPromptPt}
            </h2>
            <div className="mt-1.5 flex items-center justify-center gap-4 text-xs font-semibold tabular-nums">
              <span className="text-[#84cc16]">
                {t('daily.languages.foundCount', {
                  found: state.foundPrimaryItems.length,
                  total: spec.targetItems.length,
                })}
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-[#f59e0b]">
                {t('daily.languages.mistakesCount', {
                  mistakes: state.primaryMistakes,
                  max: spec.maxPrimaryMistakes,
                })}
              </span>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative flex h-36 w-36 items-center justify-center rounded-2xl border border-[#2a3852] bg-[#0b1120] p-3">
              <SilhouetteSVG
                mode={mode}
                entityId={targetId}
                width={140}
                height={140}
                ariaLabelPt={t('daily.languages.silhouetteAria')}
                className="h-full w-full opacity-90"
              />
              <span className="absolute rounded-full border border-[#2a3852] bg-[#162032]/90 p-2 text-[#84cc16]">
                {isModern ? (
                  <Languages className="h-5 w-5" />
                ) : (
                  <Swords className="h-5 w-5 text-[#f59e0b]" />
                )}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {spec.optionsPt.map((opt) => {
              const norm = normalizeSearchText(opt);
              const wasSelected = selectedNorms.has(norm);
              const isTarget = targetNorms.has(norm);

              let btnClass =
                'border-[#2a3852] bg-[#1e3a8a]/75 text-white hover:bg-[#2563eb]';
              if (wasSelected && isTarget) {
                btnClass = 'border-[#22c55e] bg-[#22c55e]/20 text-[#84cc16]';
              } else if (wasSelected && !isTarget) {
                btnClass = 'border-[#ef4444] bg-[#ef4444]/15 text-[#ef4444]';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={wasSelected}
                  onClick={() => onSelectPrimary(opt)}
                  className={`flex min-h-[3rem] items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors disabled:cursor-default ${btnClass}`}
                >
                  <span>{opt}</span>
                  {wasSelected && isTarget && (
                    <Check className="h-4 w-4 shrink-0 text-[#84cc16]" />
                  )}
                  {wasSelected && !isTarget && (
                    <X className="h-4 w-4 shrink-0 text-[#ef4444]" />
                  )}
                </button>
              );
            })}
          </div>
        </>
      ) : isModern && spec.samplePhrase ? (
        /* Sub-etapa 2: Identificar idioma da frase */
        <div className="space-y-4">
          <div className="text-center">
            <h2 className="text-lg font-extrabold text-white sm:text-xl">
              {spec.phrasePromptPt}
            </h2>
          </div>

          <div className="mx-auto max-w-md rounded-2xl border border-[#2a3852] bg-[#0b1120] p-4 text-center">
            <p className="text-base font-extrabold text-white">
              &ldquo;{spec.samplePhrase.text}&rdquo;
            </p>
            <p className="mt-1.5 text-xs text-slate-400">
              {t('daily.languages.translationPrefix', {
                translation: spec.samplePhrase.translationPt,
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {(spec.phraseOptionsPt ?? []).map((langOpt) => {
              const isSelected =
                state.selectedPhraseLanguage &&
                normalizeSearchText(state.selectedPhraseLanguage) ===
                  normalizeSearchText(langOpt);
              const isCorrect =
                normalizeSearchText(langOpt) ===
                normalizeSearchText(spec.phraseTargetLanguage ?? '');

              let btnClass =
                'border-[#2a3852] bg-[#1e3a8a]/75 text-white hover:bg-[#2563eb]';
              if (isFinished) {
                if (isCorrect) {
                  btnClass = 'border-[#22c55e] bg-[#22c55e]/20 text-[#84cc16]';
                } else if (isSelected && !isCorrect) {
                  btnClass = 'border-[#ef4444] bg-[#ef4444]/15 text-[#ef4444]';
                } else {
                  btnClass =
                    'border-[#2a3852] bg-[#0f172a] text-slate-400 opacity-70';
                }
              }

              return (
                <button
                  key={langOpt}
                  type="button"
                  disabled={isFinished}
                  onClick={() => onSelectPhraseLanguage(langOpt)}
                  className={`flex min-h-[3rem] items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors disabled:cursor-default ${btnClass}`}
                >
                  <span>{langOpt}</span>
                  {isFinished && isCorrect && (
                    <Check className="h-4 w-4 shrink-0 text-[#84cc16]" />
                  )}
                  {isFinished && isSelected && !isCorrect && (
                    <X className="h-4 w-4 shrink-0 text-[#ef4444]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Resumo quando Histórico já encerrou */
        <div className="space-y-3 text-center">
          <h2 className="text-lg font-extrabold text-white">
            {spec.primaryPromptPt}
          </h2>
          <p className="text-xs text-slate-300">
            {t('daily.languages.expectedAnswers')}{' '}
            <strong className="text-[#84cc16]">
              {spec.targetItems.join(', ')}
            </strong>
          </p>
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

// ---------------- Rodadas 10, 12 e 13: Múltipla Escolha Única ----------------

interface RoundSingleChoiceViewProps {
  spec: MultipleChoiceQuestionSpec;
  state: SingleChoiceRoundState;
  onSelectOption: (optionIndex: 0 | 1 | 2 | 3) => void;
  onGiveUp: () => void;
  onNextRound: () => void;
}

export const RoundSingleChoiceView: React.FC<RoundSingleChoiceViewProps> = ({
  spec,
  state,
  onSelectOption,
  onGiveUp,
  onNextRound,
}) => {
  const { t } = useLocale();
  const isFinished = state.status !== 'pending';

  return (
    <div className="space-y-5">
      <div className="text-center">
        <h2 className="text-lg font-extrabold text-white sm:text-xl">
          {spec.promptPt}
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          {t('daily.choice.pickOne')}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {spec.optionsPt.map((opt, idx) => {
          const optIdx = idx as 0 | 1 | 2 | 3;
          const isSelected = state.selectedIndex === optIdx;
          const isCorrect = optIdx === spec.correctIndex;

          let btnClass =
            'border-[#2a3852] bg-[#1e3a8a]/75 text-white hover:bg-[#2563eb]';
          if (isFinished) {
            if (isCorrect) {
              btnClass = 'border-[#22c55e] bg-[#22c55e]/20 text-[#84cc16]';
            } else if (isSelected && !isCorrect) {
              btnClass = 'border-[#ef4444] bg-[#ef4444]/15 text-[#ef4444]';
            } else {
              btnClass =
                'border-[#2a3852] bg-[#0f172a] text-slate-400 opacity-70';
            }
          }

          return (
            <button
              key={`${opt}-${optIdx}`}
              type="button"
              disabled={isFinished}
              onClick={() => onSelectOption(optIdx)}
              className={`flex min-h-[3.5rem] items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm font-bold tabular-nums transition-colors disabled:cursor-default ${btnClass}`}
            >
              <span>{opt}</span>
              {isFinished && isCorrect && (
                <Check className="h-4 w-4 shrink-0 text-[#84cc16]" />
              )}
              {isFinished && isSelected && !isCorrect && (
                <X className="h-4 w-4 shrink-0 text-[#ef4444]" />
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

// ---------------- Rodada 11: Duas Etapas (População/Período & Moeda) ----------------

interface RoundDualChoiceViewProps {
  spec: DualQuestionRoundSpec;
  state: DualQuestionRoundState;
  onSelectPart1: (optionIndex: 0 | 1 | 2 | 3) => void;
  onSelectPart2: (optionIndex: 0 | 1 | 2 | 3) => void;
  onGiveUp: () => void;
  onNextRound: () => void;
}

export const RoundDualChoiceView: React.FC<RoundDualChoiceViewProps> = ({
  spec,
  state,
  onSelectPart1,
  onSelectPart2,
  onGiveUp,
  onNextRound,
}) => {
  const isFinished = state.status !== 'pending';
  const showingPart1 = state.stage === 'part1' && !isFinished;
  const activeQuestion = showingPart1 ? spec.part1 : spec.part2;
  const selectedIdx = showingPart1
    ? state.part1SelectedIndex
    : state.part2SelectedIndex;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-2">
        <div
          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-extrabold uppercase tracking-wide ${
            showingPart1
              ? 'border-white bg-white text-[#0b1120]'
              : state.part1Won
                ? 'border-[#22c55e]/50 bg-[#22c55e]/15 text-[#84cc16]'
                : 'border-[#ef4444]/50 bg-[#ef4444]/15 text-[#ef4444]'
          }`}
        >
          <span>1. {spec.part1LabelPt}</span>
          {!showingPart1 &&
            (state.part1Won ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <X className="h-3.5 w-3.5" />
            ))}
        </div>

        <div
          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-extrabold uppercase tracking-wide ${
            state.stage === 'part2' && !isFinished
              ? 'border-white bg-white text-[#0b1120]'
              : state.stage === 'done'
                ? state.part2Won
                  ? 'border-[#22c55e]/50 bg-[#22c55e]/15 text-[#84cc16]'
                  : 'border-[#ef4444]/50 bg-[#ef4444]/15 text-[#ef4444]'
                : 'border-[#2a3852] bg-[#0f172a] text-slate-500'
          }`}
        >
          <span>2. {spec.part2LabelPt}</span>
          {showingPart1 && <Lock className="h-3.5 w-3.5" />}
          {state.stage === 'done' &&
            (state.part2Won ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <X className="h-3.5 w-3.5" />
            ))}
        </div>
      </div>

      <div className="text-center">
        <h2 className="text-lg font-extrabold text-white sm:text-xl">
          {activeQuestion.promptPt}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {activeQuestion.optionsPt.map((opt, idx) => {
          const optIdx = idx as 0 | 1 | 2 | 3;
          const isSelected = selectedIdx === optIdx;
          const isCorrect = optIdx === activeQuestion.correctIndex;

          let btnClass =
            'border-[#2a3852] bg-[#1e3a8a]/75 text-white hover:bg-[#2563eb]';
          if (isFinished) {
            if (isCorrect) {
              btnClass = 'border-[#22c55e] bg-[#22c55e]/20 text-[#84cc16]';
            } else if (isSelected && !isCorrect) {
              btnClass = 'border-[#ef4444] bg-[#ef4444]/15 text-[#ef4444]';
            } else {
              btnClass =
                'border-[#2a3852] bg-[#0f172a] text-slate-400 opacity-70';
            }
          }

          return (
            <button
              key={`${opt}-${optIdx}`}
              type="button"
              disabled={isFinished}
              onClick={() =>
                showingPart1 ? onSelectPart1(optIdx) : onSelectPart2(optIdx)
              }
              className={`flex min-h-[3.5rem] items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm font-bold tabular-nums transition-colors disabled:cursor-default ${btnClass}`}
            >
              <span>{opt}</span>
              {isFinished && isCorrect && (
                <Check className="h-4 w-4 shrink-0 text-[#84cc16]" />
              )}
              {isFinished && isSelected && !isCorrect && (
                <X className="h-4 w-4 shrink-0 text-[#ef4444]" />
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
