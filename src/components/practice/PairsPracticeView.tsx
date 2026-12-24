import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flame,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { COUNTRY_BY_ID, HISTORICAL_BY_ID } from '../../data';
import { getLocalizedEntity } from '../../i18n/localizeEntity';
import { useLocale } from '../../i18n/useLocale';
import type { EntityKnowledge, PracticeSubjectId } from '../../types/game';
import {
  buildPairsKnowledgeUpdates,
  calculateComboMultiplier,
  getEntitySubjectDisplay,
  getSubjectLabel,
  submitPairSelection,
  type PairsSession,
} from '../../utils/practiceEngine';
import { PracticeSubjectCard } from './PracticeSubjectCard';

export interface PairsPracticeViewProps {
  initialSession: PairsSession;
  timerEnabled: boolean;
  knowledgeById: Record<string, EntityKnowledge>;
  onRecordOutcome: (
    xpEarned: number,
    updates: Array<{
      entityId: string;
      updates: Partial<Omit<EntityKnowledge, 'updatedAt'>>;
    }>
  ) => void;
  onRestartSession: () => void;
  onExitToConfig: () => void;
}

export const PairsPracticeView: React.FC<PairsPracticeViewProps> = ({
  initialSession,
  timerEnabled,
  knowledgeById,
  onRecordOutcome,
  onRestartSession,
  onExitToConfig,
}) => {
  const { locale, t } = useLocale();
  const [session, setSession] = useState<PairsSession>(initialSession);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [wrongFeedback, setWrongFeedback] = useState<{
    leftId: string;
    rightId: string;
  } | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);

  const hasRecordedRef = useRef(false);
  const wrongTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setSession(initialSession);
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setWrongFeedback(null);
    setElapsedSec(0);
    hasRecordedRef.current = false;
  }, [initialSession]);

  useEffect(() => {
    if (!timerEnabled || session.completed) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerEnabled, session.completed]);

  useEffect(() => {
    if (session.completed && !hasRecordedRef.current) {
      hasRecordedRef.current = true;
      const updates = buildPairsKnowledgeUpdates(session, knowledgeById);
      onRecordOutcome(session.xpEarned, updates);
    }
  }, [session, knowledgeById, onRecordOutcome]);

  useEffect(() => {
    return () => {
      if (wrongTimeoutRef.current !== null) {
        window.clearTimeout(wrongTimeoutRef.current);
      }
    };
  }, []);

  const currentBatch = session.batches[session.currentBatchIndex];
  const multiplier = calculateComboMultiplier(session.combo);

  const getLocalizedSubjectLabel = (id: PracticeSubjectId): string =>
    getSubjectLabel(id, session.config.mode, locale);

  const getFallbackColors = (entityId: string): [string, string] | undefined => {
    if (session.config.mode === 'modern') {
      return COUNTRY_BY_ID.get(entityId)?.fallbackColors;
    }
    return HISTORICAL_BY_ID.get(entityId)?.fallbackColors;
  };

  const getEntityName = (entityId: string): string => {
    const raw =
      session.config.mode === 'modern'
        ? COUNTRY_BY_ID.get(entityId)
        : HISTORICAL_BY_ID.get(entityId);
    if (!raw) return entityId;
    return getLocalizedEntity(raw, session.config.mode, locale).namePt;
  };

  const getLocalizedItemDisplay = (
    entityId: string,
    subject: PracticeSubjectId,
    fallbackDisplay: (typeof currentBatch.leftItems)[number]['display']
  ) => {
    const raw =
      session.config.mode === 'modern'
        ? COUNTRY_BY_ID.get(entityId)
        : HISTORICAL_BY_ID.get(entityId);
    if (!raw) return fallbackDisplay;
    return (
      getEntitySubjectDisplay(raw, session.config.mode, subject, locale) ??
      fallbackDisplay
    );
  };

  const attemptPair = (leftId: string, rightId: string) => {
    if (wrongTimeoutRef.current !== null) {
      window.clearTimeout(wrongTimeoutRef.current);
      wrongTimeoutRef.current = null;
    }
    const result = submitPairSelection(session, leftId, rightId);
    setSession(result.session);
    setSelectedLeftId(null);
    setSelectedRightId(null);

    if (result.matched) {
      setWrongFeedback(null);
    } else {
      setWrongFeedback({ leftId, rightId });
      wrongTimeoutRef.current = window.setTimeout(() => {
        setWrongFeedback(null);
      }, 650);
    }
  };

  const handleSelectLeft = (itemId: string) => {
    if (session.completed) return;
    setWrongFeedback(null);
    if (selectedRightId) {
      attemptPair(itemId, selectedRightId);
      return;
    }
    setSelectedLeftId((prev) => (prev === itemId ? null : itemId));
  };

  const handleSelectRight = (itemId: string) => {
    if (session.completed) return;
    setWrongFeedback(null);
    if (selectedLeftId) {
      attemptPair(selectedLeftId, itemId);
      return;
    }
    setSelectedRightId((prev) => (prev === itemId ? null : itemId));
  };

  const errorEntityNames = useMemo(
    () => session.errorEntityIds.map(getEntityName),
    [session.errorEntityIds, session.config.mode, locale]
  );

  if (session.completed) {
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <section className="rounded-2xl border border-[#84cc16]/40 bg-[#162032] p-6 text-center shadow-xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#84cc16]/15 text-[#84cc16]">
            <Trophy className="h-8 w-8" />
          </div>
          <h2 className="mt-3 text-2xl font-extrabold text-white">
            {t('practice.pairs.doneTitle')}
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            {t('practice.pairs.doneDesc')}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3">
              <p className="text-xs font-semibold text-slate-400">
                {t('practice.pairs.xpEarned')}
              </p>
              <p className="mt-1 tabular-nums text-xl font-extrabold text-[#f59e0b]">
                +{session.xpEarned} {t('common.xp')}
              </p>
            </div>
            <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3">
              <p className="text-xs font-semibold text-slate-400">
                {t('practice.pairs.accuracy')}
              </p>
              <p className="mt-1 tabular-nums text-xl font-extrabold text-[#84cc16]">
                {session.accuracyPercent}%
              </p>
            </div>
            <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3">
              <p className="text-xs font-semibold text-slate-400">
                {t('practice.pairs.maxCombo')}
              </p>
              <p className="mt-1 tabular-nums text-xl font-extrabold text-white">
                {session.maxCombo}x
              </p>
            </div>
            <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3">
              <p className="text-xs font-semibold text-slate-400">
                {timerEnabled
                  ? t('practice.pairs.time')
                  : t('practice.pairs.pairsLabel')}
              </p>
              <p className="mt-1 tabular-nums text-xl font-extrabold text-[#60a5fa]">
                {timerEnabled
                  ? `${elapsedSec}s`
                  : `${session.correctCount}/${session.totalPairs}`}
              </p>
            </div>
          </div>

          {errorEntityNames.length > 0 && (
            <div className="mt-5 rounded-xl border border-[#f59e0b]/40 bg-[#0f172a] p-4 text-left">
              <p className="text-xs font-bold uppercase tracking-wider text-[#f59e0b]">
                {t('practice.pairs.markedForReview')}
              </p>
              <p className="mt-1.5 text-sm text-slate-300">
                {errorEntityNames.join(', ')}
              </p>
            </div>
          )}

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onRestartSession}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1d4ed8]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{t('practice.pairs.newSession')}</span>
            </button>
            <button
              type="button"
              onClick={onExitToConfig}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#2a3852] bg-[#0f172a] px-5 py-3 text-sm font-bold text-slate-200 transition hover:bg-[#1e293b]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t('practice.pairs.reconfigureLong')}</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      {/* Barra de Status da Sessão */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#2a3852] bg-[#162032] px-4 py-3 shadow-md">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onExitToConfig}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#2a3852] bg-[#0f172a] px-3 py-1.5 text-xs font-bold text-slate-300 transition hover:bg-[#1e293b] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t('practice.pairs.reconfigureShort')}</span>
          </button>

          <span className="rounded-lg border border-[#f59e0b]/40 bg-[#f59e0b]/15 px-2.5 py-1 tabular-nums text-xs font-extrabold text-[#f59e0b]">
            +{session.xpEarned} {t('common.xp')}
          </span>

          <span className="rounded-lg border border-[#2563eb]/40 bg-[#2563eb]/15 px-2.5 py-1 tabular-nums text-xs font-bold text-[#93c5fd]">
            {t('practice.pairs.pairsCount', {
              correct: session.correctCount,
              total: session.totalPairs,
            })}
          </span>

          <span className="rounded-lg border border-[#2a3852] bg-[#0f172a] px-2.5 py-1 tabular-nums text-xs font-bold text-slate-300">
            {t('practice.pairs.batchCount', {
              current: session.currentBatchIndex + 1,
              total: session.batches.length,
            })}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1 rounded-lg border border-[#84cc16]/40 bg-[#84cc16]/10 px-2.5 py-1 tabular-nums text-xs font-bold text-[#84cc16]">
            <Flame className="h-3.5 w-3.5" />
            {t('practice.pairs.comboLabel', {
              combo: session.combo,
              mult: multiplier.toFixed(2).replace('.00', ''),
            })}
          </span>

          <span className="inline-flex items-center gap-1 rounded-lg border border-[#2a3852] bg-[#0f172a] px-2.5 py-1 tabular-nums text-xs font-bold text-slate-200">
            <Sparkles className="h-3.5 w-3.5 text-[#7c3aed]" />
            {t('practice.pairs.accuracyPill', {
              accuracy: session.accuracyPercent,
            })}
          </span>

          {timerEnabled && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-[#2a3852] bg-[#0f172a] px-2.5 py-1 tabular-nums text-xs font-bold text-slate-200">
              <Clock className="h-3.5 w-3.5 text-[#60a5fa]" />
              {elapsedSec}s
            </span>
          )}
        </div>
      </div>

      {/* Instrução / Feedback */}
      <div className="flex items-center justify-between px-1">
        <p className="text-sm font-semibold text-slate-300">
          {t('practice.pairs.instruction')}
        </p>
        {wrongFeedback && (
          <span
            role="status"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ef4444]"
          >
            <XCircle className="h-4 w-4" />
            {t('practice.pairs.wrongFeedback')}
          </span>
        )}
      </div>

      {/* Colunas Interativas */}
      {currentBatch && (
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {/* Coluna Esquerda (Assunto 1) */}
          <div className="space-y-3" aria-label={t('practice.pairs.col1Aria')}>
            <h2 className="text-center text-xs font-bold uppercase tracking-wider text-slate-400">
              {getLocalizedSubjectLabel(session.config.subject1)}
            </h2>
            {currentBatch.leftItems.map((item) => {
              const isMatched = currentBatch.matchedEntityIds.includes(
                item.entityId
              );
              const isSelected = selectedLeftId === item.itemId;
              const isWrong = wrongFeedback?.leftId === item.itemId;

              return (
                <button
                  key={item.itemId}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectLeft(item.itemId)}
                  aria-pressed={isSelected}
                  data-testid={`pair-left-${item.entityId}`}
                  className={`relative flex min-h-[112px] w-full items-center justify-center rounded-2xl border p-3 transition sm:min-h-[128px] sm:p-4 ${
                    isMatched
                      ? 'cursor-default border-[#22c55e]/60 bg-[#22c55e]/15 opacity-75'
                      : isWrong
                        ? 'border-[#ef4444] bg-[#ef4444]/15 ring-2 ring-[#ef4444]/50'
                        : isSelected
                          ? 'border-[#2563eb] bg-[#1e3a8a]/40 ring-2 ring-[#2563eb]'
                          : 'border-[#2a3852] bg-[#0f172a] hover:border-slate-400 hover:bg-[#162032]'
                  }`}
                >
                  <PracticeSubjectCard
                    entityId={item.entityId}
                    mode={session.config.mode}
                    display={getLocalizedItemDisplay(
                      item.entityId,
                      session.config.subject1,
                      item.display
                    )}
                    fallbackColors={getFallbackColors(item.entityId)}
                  />
                  {isMatched && (
                    <CheckCircle2
                      aria-hidden="true"
                      className="absolute right-2.5 top-2.5 h-4 w-4 text-[#22c55e]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Coluna Direita (Assunto 2) */}
          <div className="space-y-3" aria-label={t('practice.pairs.col2Aria')}>
            <h2 className="text-center text-xs font-bold uppercase tracking-wider text-slate-400">
              {getLocalizedSubjectLabel(session.config.subject2)}
            </h2>
            {currentBatch.rightItems.map((item) => {
              const isMatched = currentBatch.matchedEntityIds.includes(
                item.entityId
              );
              const isSelected = selectedRightId === item.itemId;
              const isWrong = wrongFeedback?.rightId === item.itemId;

              return (
                <button
                  key={item.itemId}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectRight(item.itemId)}
                  aria-pressed={isSelected}
                  data-testid={`pair-right-${item.entityId}`}
                  className={`relative flex min-h-[112px] w-full items-center justify-center rounded-2xl border p-3 transition sm:min-h-[128px] sm:p-4 ${
                    isMatched
                      ? 'cursor-default border-[#22c55e]/60 bg-[#22c55e]/15 opacity-75'
                      : isWrong
                        ? 'border-[#ef4444] bg-[#ef4444]/15 ring-2 ring-[#ef4444]/50'
                        : isSelected
                          ? 'border-[#2563eb] bg-[#1e3a8a]/40 ring-2 ring-[#2563eb]'
                          : 'border-[#2a3852] bg-[#0f172a] hover:border-slate-400 hover:bg-[#162032]'
                  }`}
                >
                  <PracticeSubjectCard
                    entityId={item.entityId}
                    mode={session.config.mode}
                    display={getLocalizedItemDisplay(
                      item.entityId,
                      session.config.subject2,
                      item.display
                    )}
                    fallbackColors={getFallbackColors(item.entityId)}
                  />
                  {isMatched && (
                    <CheckCircle2
                      aria-hidden="true"
                      className="absolute right-2.5 top-2.5 h-4 w-4 text-[#22c55e]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
