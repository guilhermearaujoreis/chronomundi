import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Lock,
  Minus,
  X,
} from 'lucide-react';
import { useLocale } from '../../i18n/useLocale';
import type { DailyRoundId, RoundStatus } from '../../types/game';
import {
  DAILY_ROUND_ORDER,
  getRoundLabel,
  isRoundUnlocked,
  type DailyGameSession,
} from '../../utils/dailyRoundsEngine';

interface RoundNavigatorProps {
  session: DailyGameSession;
  onSelectRound: (roundId: DailyRoundId) => void;
  onPrevRound: () => void;
  onNextRound: () => void;
}

const ROUND_ICONS: Record<DailyRoundId, string> = {
  pais: '🌍',
  vizinhos: '🧭',
  capital: '⭐',
  orientacao: '📐',
  bandeira: '🚩',
  trivia: '🧠',
  marco: '🏛️',
  emblema: '🛡️',
  linguas: '🗣️',
  economia: '💰',
  populacao: '👥',
  cidades: '🏙️',
  tamanho: '📏',
  resumo: '📋',
};

function getRoundStatus(
  session: DailyGameSession,
  roundId: DailyRoundId
): RoundStatus | 'summary' {
  if (roundId === 'resumo') return 'summary';
  return session.rounds[roundId].status;
}

function StatusBadge({
  status,
  unlocked,
  t,
}: {
  status: RoundStatus | 'summary';
  unlocked: boolean;
  t: ReturnType<typeof useLocale>['t'];
}) {
  if (!unlocked) {
    return (
      <Lock
        className="h-3.5 w-3.5 text-slate-500"
        aria-label={t('daily.roundStatus.locked')}
      />
    );
  }
  if (status === 'won') {
    return (
      <span
        aria-label={t('daily.roundStatus.won')}
        className="flex h-5 w-5 items-center justify-center rounded-full bg-[#22c55e]/20 text-[#84cc16]"
      >
        <Check className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (status === 'lost') {
    return (
      <span
        aria-label={t('daily.roundStatus.lost')}
        className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ef4444]/20 text-[#ef4444]"
      >
        <X className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (status === 'skipped') {
    return (
      <span
        aria-label={t('daily.roundStatus.skipped')}
        className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-700/60 text-slate-400"
      >
        <Minus className="h-3 w-3" />
      </span>
    );
  }
  return null;
}

function getPillColorClass(
  isActive: boolean,
  unlocked: boolean,
  status: RoundStatus | 'summary'
): string {
  if (isActive) {
    return 'border-white bg-[#2563eb] text-white shadow-sm';
  }
  if (!unlocked) {
    return 'border-[#2a3852]/60 bg-[#0f172a] text-slate-600 cursor-not-allowed';
  }
  if (status === 'won') {
    return 'border-[#22c55e]/50 bg-[#22c55e]/15 text-[#84cc16] hover:bg-[#22c55e]/25';
  }
  if (status === 'lost') {
    return 'border-[#ef4444]/50 bg-[#ef4444]/15 text-[#ef4444] hover:bg-[#ef4444]/25';
  }
  if (status === 'skipped') {
    return 'border-[#2a3852] bg-[#1e293b] text-slate-400 hover:text-slate-200';
  }
  return 'border-[#2a3852] bg-[#162032] text-slate-300 hover:border-slate-500 hover:text-white';
}

export const RoundNavigator: React.FC<RoundNavigatorProps> = ({
  session,
  onSelectRound,
  onPrevRound,
  onNextRound,
}) => {
  const { locale, t } = useLocale();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentIdx = DAILY_ROUND_ORDER.indexOf(session.currentRoundId);
  const hasPrev =
    currentIdx > 0 &&
    isRoundUnlocked(session, DAILY_ROUND_ORDER[currentIdx - 1]);
  const hasNext =
    currentIdx < DAILY_ROUND_ORDER.length - 1 &&
    isRoundUnlocked(session, DAILY_ROUND_ORDER[currentIdx + 1]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const currentLabel = getRoundLabel(
    session.currentRoundId,
    session.mode,
    locale
  );
  const currentStatus = getRoundStatus(session, session.currentRoundId);

  return (
    <div className="space-y-3">
      {/* Controles principais: < [Dropdown da Rodada] > */}
      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={onPrevRound}
          disabled={!hasPrev}
          aria-label={t('daily.prevRoundAria')}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2a3852] bg-[#0f172a] text-slate-200 transition-colors hover:bg-[#1e293b] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div ref={dropdownRef} className="relative flex-1 max-w-xs sm:max-w-sm">
          <button
            type="button"
            onClick={() => setDropdownOpen((o) => !o)}
            aria-expanded={dropdownOpen}
            aria-haspopup="listbox"
            className="flex h-10 w-full items-center justify-between gap-2 rounded-xl border border-[#2a3852] bg-[#0f172a] px-3.5 text-sm font-bold text-white transition-colors hover:border-slate-500"
          >
            <span className="flex items-center gap-2 truncate">
              <span aria-hidden="true">{ROUND_ICONS[session.currentRoundId]}</span>
              <span className="truncate">{currentLabel}</span>
            </span>
            <span className="flex items-center gap-1.5 shrink-0">
              <StatusBadge status={currentStatus} unlocked t={t} />
              <ChevronDown
                className={`h-4 w-4 text-slate-400 transition-transform ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </span>
          </button>

          {dropdownOpen && (
            <ul
              role="listbox"
              aria-label={t('daily.selectRoundAria')}
              className="absolute left-0 right-0 z-40 mt-1.5 max-h-80 overflow-y-auto rounded-xl border border-[#2a3852] bg-[#162032] p-1.5 shadow-2xl"
            >
              {DAILY_ROUND_ORDER.map((id) => {
                const unlocked = isRoundUnlocked(session, id);
                const status = getRoundStatus(session, id);
                const isActive = id === session.currentRoundId;
                return (
                  <li key={id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      disabled={!unlocked}
                      onClick={() => {
                        onSelectRound(id);
                        setDropdownOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#2563eb] text-white'
                          : unlocked
                            ? 'text-slate-200 hover:bg-[#1e293b]'
                            : 'cursor-not-allowed text-slate-500'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span aria-hidden="true">{ROUND_ICONS[id]}</span>
                        <span className="truncate">
                          {getRoundLabel(id, session.mode, locale)}
                        </span>
                      </span>
                      <StatusBadge status={status} unlocked={unlocked} t={t} />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <button
          type="button"
          onClick={onNextRound}
          disabled={!hasNext}
          aria-label={t('daily.nextRoundAria')}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2a3852] bg-[#0f172a] text-slate-200 transition-colors hover:bg-[#1e293b] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Barra de progresso das 14 rodadas */}
      <div
        aria-label={t('daily.roundsProgressAria')}
        className="grid grid-cols-7 gap-1.5 sm:grid-cols-[repeat(14,minmax(0,1fr))]"
      >
        {DAILY_ROUND_ORDER.map((id, idx) => {
          const unlocked = isRoundUnlocked(session, id);
          const status = getRoundStatus(session, id);
          const isActive = id === session.currentRoundId;
          const label = getRoundLabel(id, session.mode, locale);
          return (
            <button
              key={id}
              type="button"
              disabled={!unlocked}
              title={label}
              aria-label={label}
              onClick={() => onSelectRound(id)}
              className={`flex h-7 items-center justify-center rounded-lg border text-[11px] font-bold tabular-nums transition-colors ${getPillColorClass(
                isActive,
                unlocked,
                status
              )}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
};
