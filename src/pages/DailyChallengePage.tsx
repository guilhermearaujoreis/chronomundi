import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Archive,
  Calendar,
  Crown,
  Globe2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useLocale } from '../i18n/useLocale';
import { formatNumber } from '../i18n/messages';
import type {
  CardinalDirection,
  DailyRoundId,
  Difficulty,
  GameMode,
  Locale,
} from '../types/game';
import {
  getLocalDateKey,
  isValidDateKey,
} from '../utils/dailySeed';
import {
  DAILY_ROUND_ORDER,
  advanceToNextRound,
  calculateDailySessionXp,
  getOrCreateDailySession,
  giveUpRound,
  goToRound,
  isRoundUnlocked,
  localizeDailySession,
  submitCapitalLocateGuess,
  submitCapitalNameGuess,
  submitCurrencyGuess,
  submitEconomyOrGovGuess,
  submitEmblemGuess,
  submitFlagGuess,
  submitLandmarkGuess,
  submitLanguageOrRivalChoice,
  submitNeighborGuess,
  submitOrientationGuess,
  submitPhraseLanguageGuess,
  submitPopulationOrPeriodGuess,
  submitPopulousCityGuess,
  submitPrimaryEntityGuess,
  submitTerritorySizeGuess,
  submitTriviaGuess,
  syncDailySessionToStore,
  type DailyGameSession,
  type RoundActionResult,
} from '../utils/dailyRoundsEngine';
import { RoundNavigator } from '../components/daily/RoundNavigator';
import { RoundPrimaryView } from '../components/daily/RoundPrimaryView';
import { RoundNeighborsView } from '../components/daily/RoundNeighborsView';
import { RoundCapitalView } from '../components/daily/RoundCapitalView';
import { RoundOrientationView } from '../components/daily/RoundOrientationView';
import { RoundVisualQuizView } from '../components/daily/RoundVisualQuizView';
import {
  RoundDualChoiceView,
  RoundLanguagesView,
  RoundSingleChoiceView,
  RoundTriviaView,
} from '../components/daily/RoundTriviaAndChoiceViews';
import { RoundSummaryView } from '../components/daily/RoundSummaryView';

const DIFFICULTY_CLASSES: Record<Difficulty, string> = {
  facil: 'border-[#22c55e]/40 bg-[#22c55e]/15 text-[#84cc16]',
  medio: 'border-[#f59e0b]/40 bg-[#f59e0b]/15 text-[#f59e0b]',
  dificil: 'border-[#ef4444]/40 bg-[#ef4444]/15 text-[#ef4444]',
};

function formatDateKeyLocalized(dateKey: string, locale: Locale): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

export const DailyChallengePage: React.FC = () => {
  const { locale, t } = useLocale();
  const [searchParams, setSearchParams] = useSearchParams();
  const todayKey = useMemo(() => getLocalDateKey(), []);

  const modeParam = searchParams.get('mode');
  const activeMode: GameMode =
    modeParam === 'historical' ? 'historical' : 'modern';

  const rawDateParam = searchParams.get('date');
  const hasInvalidDateParam = Boolean(
    rawDateParam && (!isValidDateKey(rawDateParam) || rawDateParam > todayKey)
  );
  const activeDate =
    rawDateParam && isValidDateKey(rawDateParam) && rawDateParam <= todayKey
      ? rawDateParam
      : todayKey;
  const isArchiveReplay = activeDate !== todayKey;

  const [session, setSession] = useState<DailyGameSession>(() =>
    getOrCreateDailySession(activeDate, activeMode, {
      isArchiveReplay,
      locale,
    })
  );
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  useEffect(() => {
    if (session.date !== activeDate || session.mode !== activeMode) {
      setSession(
        getOrCreateDailySession(activeDate, activeMode, {
          isArchiveReplay,
          locale,
        })
      );
      setFeedbackMsg(null);
    }
  }, [activeDate, activeMode, isArchiveReplay, locale, session.date, session.mode]);

  useEffect(() => {
    setSession((prev) => localizeDailySession(prev, locale));
  }, [locale]);

  const applyAction = (result: RoundActionResult) => {
    if (!result.accepted) {
      setFeedbackMsg(result.reasonPt ?? t('daily.actionError'));
      return;
    }
    setFeedbackMsg(null);
    const synced = syncDailySessionToStore(result.session);
    setSession(synced.session);
  };

  const handleModeChange = (nextMode: GameMode) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('mode', nextMode);
    if (isArchiveReplay) {
      nextParams.set('date', activeDate);
    } else {
      nextParams.delete('date');
    }
    setSearchParams(nextParams);
  };

  const handleReturnToToday = () => {
    const nextParams = new URLSearchParams();
    if (activeMode === 'historical') {
      nextParams.set('mode', 'historical');
    }
    setSearchParams(nextParams);
  };

  const handleSelectRound = (roundId: DailyRoundId) => {
    applyAction(goToRound(session, roundId));
  };

  const handlePrevRound = () => {
    const idx = DAILY_ROUND_ORDER.indexOf(session.currentRoundId);
    if (idx <= 0) return;
    const prevId = DAILY_ROUND_ORDER[idx - 1];
    if (isRoundUnlocked(session, prevId)) {
      applyAction(goToRound(session, prevId));
    }
  };

  const handleNextRound = () => {
    applyAction(advanceToNextRound(session));
  };

  const sessionXp = calculateDailySessionXp(session);
  const diffClassName = DIFFICULTY_CLASSES[session.difficulty];
  const diffLabel = t(`difficulty.${session.difficulty}`);

  const renderActiveRound = () => {
    switch (session.currentRoundId) {
      case 'pais':
        return (
          <RoundPrimaryView
            mode={session.mode}
            targetId={session.targetId}
            spec={session.specs.pais}
            state={session.rounds.pais}
            onGuess={(entityId) =>
              applyAction(
                submitPrimaryEntityGuess(session, entityId, undefined, locale)
              )
            }
            onGiveUp={() => applyAction(giveUpRound(session, 'pais'))}
            onNextRound={handleNextRound}
          />
        );

      case 'vizinhos':
        return (
          <RoundNeighborsView
            mode={session.mode}
            targetId={session.targetId}
            spec={session.specs.vizinhos}
            state={session.rounds.vizinhos}
            onGuessCountry={(countryId) =>
              applyAction(submitNeighborGuess(session, countryId))
            }
            onGiveUp={() => applyAction(giveUpRound(session, 'vizinhos'))}
            onNextRound={handleNextRound}
          />
        );

      case 'capital':
        return (
          <RoundCapitalView
            mode={session.mode}
            targetId={session.targetId}
            targetNamePt={session.specs.pais.targetNamePt}
            spec={session.specs.capital}
            state={session.rounds.capital}
            onGuessName={(name) =>
              applyAction(submitCapitalNameGuess(session, name))
            }
            onGuessPoint={(pointId) =>
              applyAction(submitCapitalLocateGuess(session, pointId))
            }
            onGiveUp={() => applyAction(giveUpRound(session, 'capital'))}
            onNextRound={handleNextRound}
          />
        );

      case 'orientacao':
        return (
          <RoundOrientationView
            mode={session.mode}
            targetId={session.targetId}
            spec={session.specs.orientacao}
            state={session.rounds.orientacao}
            onGuessDirection={(dir: CardinalDirection) =>
              applyAction(submitOrientationGuess(session, dir))
            }
            onGiveUp={() => applyAction(giveUpRound(session, 'orientacao'))}
            onNextRound={handleNextRound}
          />
        );

      case 'bandeira':
        return (
          <RoundVisualQuizView
            kind="bandeira"
            mode={session.mode}
            spec={session.specs.bandeira}
            state={session.rounds.bandeira}
            onSelectEntity={(entityId) =>
              applyAction(submitFlagGuess(session, entityId))
            }
            onGiveUp={() => applyAction(giveUpRound(session, 'bandeira'))}
            onNextRound={handleNextRound}
          />
        );

      case 'trivia':
        return (
          <RoundTriviaView
            spec={session.specs.trivia}
            state={session.rounds.trivia}
            onSelectOption={(optIdx) =>
              applyAction(submitTriviaGuess(session, optIdx))
            }
            onGiveUp={() => applyAction(giveUpRound(session, 'trivia'))}
            onNextRound={handleNextRound}
          />
        );

      case 'marco':
        return (
          <RoundVisualQuizView
            kind="marco"
            mode={session.mode}
            spec={session.specs.marco}
            state={session.rounds.marco}
            onSelectEntity={(entityId) =>
              applyAction(submitLandmarkGuess(session, entityId))
            }
            onGiveUp={() => applyAction(giveUpRound(session, 'marco'))}
            onNextRound={handleNextRound}
          />
        );

      case 'emblema':
        return (
          <RoundVisualQuizView
            kind="emblema"
            mode={session.mode}
            spec={session.specs.emblema}
            state={session.rounds.emblema}
            onSelectEntity={(entityId) =>
              applyAction(submitEmblemGuess(session, entityId))
            }
            onGiveUp={() => applyAction(giveUpRound(session, 'emblema'))}
            onNextRound={handleNextRound}
          />
        );

      case 'linguas':
        return (
          <RoundLanguagesView
            mode={session.mode}
            targetId={session.targetId}
            spec={session.specs.linguas}
            state={session.rounds.linguas}
            onSelectPrimary={(choice) =>
              applyAction(submitLanguageOrRivalChoice(session, choice))
            }
            onSelectPhraseLanguage={(lang) =>
              applyAction(submitPhraseLanguageGuess(session, lang))
            }
            onGiveUp={() => applyAction(giveUpRound(session, 'linguas'))}
            onNextRound={handleNextRound}
          />
        );

      case 'economia':
        return (
          <RoundSingleChoiceView
            spec={session.specs.economia}
            state={session.rounds.economia}
            onSelectOption={(optIdx) =>
              applyAction(submitEconomyOrGovGuess(session, optIdx))
            }
            onGiveUp={() => applyAction(giveUpRound(session, 'economia'))}
            onNextRound={handleNextRound}
          />
        );

      case 'populacao':
        return (
          <RoundDualChoiceView
            spec={session.specs.populacao}
            state={session.rounds.populacao}
            onSelectPart1={(optIdx) =>
              applyAction(submitPopulationOrPeriodGuess(session, optIdx))
            }
            onSelectPart2={(optIdx) =>
              applyAction(submitCurrencyGuess(session, optIdx))
            }
            onGiveUp={() => applyAction(giveUpRound(session, 'populacao'))}
            onNextRound={handleNextRound}
          />
        );

      case 'cidades':
        return (
          <RoundSingleChoiceView
            spec={session.specs.cidades}
            state={session.rounds.cidades}
            onSelectOption={(optIdx) =>
              applyAction(submitPopulousCityGuess(session, optIdx))
            }
            onGiveUp={() => applyAction(giveUpRound(session, 'cidades'))}
            onNextRound={handleNextRound}
          />
        );

      case 'tamanho':
        return (
          <RoundSingleChoiceView
            spec={session.specs.tamanho}
            state={session.rounds.tamanho}
            onSelectOption={(optIdx) =>
              applyAction(submitTerritorySizeGuess(session, optIdx))
            }
            onGiveUp={() => applyAction(giveUpRound(session, 'tamanho'))}
            onNextRound={handleNextRound}
          />
        );

      case 'resumo':
        return (
          <RoundSummaryView
            session={session}
            onJumpToRound={handleSelectRound}
            onSwitchMode={handleModeChange}
          />
        );
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Cabeçalho do Desafio Diário */}
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-4 shadow-xl sm:p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2a3852] bg-[#0f172a] px-3 py-1 text-xs font-medium text-slate-300">
                <Calendar className="h-3.5 w-3.5 text-[#84cc16]" />
                <span className="tabular-nums">
                  {formatDateKeyLocalized(activeDate, locale)}
                </span>
              </span>

              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${diffClassName}`}
              >
                {diffLabel}
              </span>

              <span className="inline-flex items-center gap-1 rounded-full border border-[#2a3852] bg-[#0f172a] px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#84cc16]">
                <Sparkles className="h-3 w-3 text-[#f59e0b]" />
                <span>
                  +{formatNumber(sessionXp, locale)} {t('common.xp')}
                </span>
              </span>
            </div>

            <h1 className="mt-2 text-xl font-extrabold text-white sm:text-2xl">
              {t('daily.titlePrefix')}{' '}
              <span
                className={
                  activeMode === 'modern' ? 'text-[#84cc16]' : 'text-[#f59e0b]'
                }
              >
                {activeMode === 'modern'
                  ? t('mode.modern')
                  : t('mode.historical')}
              </span>
            </h1>
          </div>

          {/* Alternador Moderno vs Histórico */}
          <div
            role="tablist"
            aria-label={t('daily.modeTabsAria')}
            className="inline-flex self-start rounded-xl border border-[#2a3852] bg-[#0f172a] p-1 sm:self-center"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'modern'}
              onClick={() => handleModeChange('modern')}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                activeMode === 'modern'
                  ? 'bg-[#2563eb] text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Globe2 className="h-3.5 w-3.5" />
              <span>{t('mode.modern')}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'historical'}
              onClick={() => handleModeChange('historical')}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                activeMode === 'historical'
                  ? 'bg-[#ea580c] text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Crown className="h-3.5 w-3.5" />
              <span>{t('mode.historical')}</span>
            </button>
          </div>
        </div>

        {/* Selo do Modo Arquivo */}
        {isArchiveReplay && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#f59e0b]/40 bg-[#f59e0b]/10 px-3.5 py-2 text-xs">
            <div className="flex items-center gap-2 font-semibold text-[#f59e0b]">
              <Archive className="h-4 w-4 shrink-0" />
              <span>{t('daily.archiveBanner', { date: activeDate })}</span>
            </div>
            <button
              type="button"
              onClick={handleReturnToToday}
              className="inline-flex items-center gap-1 rounded-lg bg-[#f59e0b] px-2.5 py-1 text-[11px] font-extrabold text-[#0b1120] hover:bg-amber-400"
            >
              <RotateCcw className="h-3 w-3" />
              <span>{t('daily.returnToday')}</span>
            </button>
          </div>
        )}

        {hasInvalidDateParam && (
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#ef4444]/40 bg-[#ef4444]/10 px-3.5 py-2 text-xs font-semibold text-[#ef4444]">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{t('daily.invalidDateBanner')}</span>
          </div>
        )}

        {/* Navegador das 14 Rodadas */}
        <div className="mt-4 border-t border-[#2a3852] pt-4">
          <RoundNavigator
            session={session}
            onSelectRound={handleSelectRound}
            onPrevRound={handlePrevRound}
            onNextRound={handleNextRound}
          />
        </div>
      </section>

      {/* Mensagem de validação de ação */}
      {feedbackMsg && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-[#f59e0b]/50 bg-[#f59e0b]/10 px-4 py-2.5 text-xs font-bold text-[#f59e0b]"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* Área Jogável da Rodada Atual */}
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-4 shadow-xl sm:p-6">
        {renderActiveRound()}
      </section>
    </div>
  );
};
