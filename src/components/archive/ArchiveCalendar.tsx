import React, { useMemo, useState } from 'react';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Lock,
  Sparkles,
} from 'lucide-react';
import { useLocale } from '../../i18n/useLocale';
import type { DailyModeRecords, GameMode, Locale } from '../../types/game';
import { getLocalDateKey } from '../../utils/dailySeed';

interface ArchiveCalendarProps {
  dailyRecords: Record<string, DailyModeRecords>;
  calendarMode: GameMode;
  onChangeCalendarMode?: (mode: GameMode) => void;
  showModeToggle?: boolean;
  onSelectDate: (dateKey: string, mode: GameMode) => void;
}

const WEEKDAYS_PT = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const WEEKDAYS_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function formatMonthTitle(
  year: number,
  monthIndexZero: number,
  locale: Locale
): string {
  const dt = new Date(Date.UTC(year, monthIndexZero, 1));
  const raw = new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'pt-BR', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function buildDateKey(year: number, monthIndexZero: number, day: number): string {
  const y = String(year).padStart(4, '0');
  const m = String(monthIndexZero + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const ArchiveCalendar: React.FC<ArchiveCalendarProps> = ({
  dailyRecords,
  calendarMode,
  onChangeCalendarMode,
  showModeToggle = false,
  onSelectDate,
}) => {
  const { locale, t } = useLocale();
  const weekdays = locale === 'en' ? WEEKDAYS_EN : WEEKDAYS_PT;
  const todayKey = useMemo(() => getLocalDateKey(), []);
  const [todayYear, todayMonth] = useMemo(() => {
    const [y, m] = todayKey.split('-').map(Number);
    return [y, m - 1];
  }, [todayKey]);

  const [viewYear, setViewYear] = useState<number>(todayYear);
  const [viewMonth, setViewMonth] = useState<number>(todayMonth);

  const isCurrentOrFutureMonth =
    viewYear > todayYear ||
    (viewYear === todayYear && viewMonth >= todayMonth);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (isCurrentOrFutureMonth) return;
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const calendarCells = useMemo(() => {
    const firstDayUtc = new Date(Date.UTC(viewYear, viewMonth, 1));
    // Converter domingo=0..sábado=6 para segunda=0..domingo=6
    const startOffset = (firstDayUtc.getUTCDay() + 6) % 7;
    const daysInMonth = new Date(
      Date.UTC(viewYear, viewMonth + 1, 0)
    ).getUTCDate();

    const cells: Array<{
      key: string;
      day: number | null;
      dateKey?: string;
    }> = [];

    for (let i = 0; i < startOffset; i++) {
      cells.push({ key: `empty-start-${i}`, day: null });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = buildDateKey(viewYear, viewMonth, day);
      cells.push({ key: dateKey, day, dateKey });
    }

    return cells;
  }, [viewYear, viewMonth]);

  const monthSummary = useMemo(() => {
    let played = 0;
    let won = 0;
    let strikes = 0;
    for (const cell of calendarCells) {
      if (!cell.dateKey) continue;
      const rec = dailyRecords[cell.dateKey]?.[calendarMode];
      if (!rec) continue;
      played += 1;
      if (rec.won) won += 1;
      if (rec.firstTryStrike) strikes += 1;
    }
    return { played, won, strikes };
  }, [calendarCells, dailyRecords, calendarMode]);

  return (
    <section
      aria-label={t('archive.cal.aria')}
      className="rounded-2xl border border-[#2a3852] bg-[#162032] p-6 shadow-xl"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-white">
            <CalendarDays className="h-5 w-5 text-[#2563eb]" />
            <span>{t('archive.cal.title')}</span>
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            {t('archive.cal.subtitlePrefix')}{' '}
            <strong className="text-slate-200">
              {calendarMode === 'modern'
                ? t('mode.modern')
                : t('mode.historical')}
            </strong>
            .
          </p>
        </div>

        {showModeToggle && onChangeCalendarMode && (
          <div
            role="group"
            aria-label={t('archive.cal.modeAria')}
            className="inline-flex rounded-xl border border-[#2a3852] bg-[#0f172a] p-1"
          >
            <button
              type="button"
              onClick={() => onChangeCalendarMode('modern')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                calendarMode === 'modern'
                  ? 'bg-[#2563eb] text-white'
                  : 'text-slate-300 hover:bg-[#1e293b]'
              }`}
            >
              {t('mode.modern')}
            </button>
            <button
              type="button"
              onClick={() => onChangeCalendarMode('historical')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                calendarMode === 'historical'
                  ? 'bg-[#ea580c] text-white'
                  : 'text-slate-300 hover:bg-[#1e293b]'
              }`}
            >
              {t('archive.cal.histShort')}
            </button>
          </div>
        )}
      </div>

      {/* Cabeçalho de navegação do mês */}
      <div className="mt-5 flex items-center justify-between rounded-xl border border-[#2a3852] bg-[#0f172a] px-3 py-2.5">
        <button
          type="button"
          onClick={handlePrevMonth}
          aria-label={t('archive.cal.prevMonthAria')}
          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:bg-[#1e293b] hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">{t('archive.cal.prev')}</span>
        </button>

        <div className="text-center">
          <p className="text-sm font-extrabold text-white sm:text-base">
            {formatMonthTitle(viewYear, viewMonth, locale)}
          </p>
          <p className="tabular-nums text-[11px] text-slate-400">
            {monthSummary.played}{' '}
            {monthSummary.played === 1
              ? t('archive.cal.playedSingular')
              : t('archive.cal.playedPlural')}{' '}
            · {monthSummary.won}{' '}
            {monthSummary.won === 1
              ? t('archive.cal.victorySingular')
              : t('archive.cal.victoryPlural')}{' '}
            · {monthSummary.strikes} {t('archive.cal.strikesOf1')}
          </p>
        </div>

        <button
          type="button"
          onClick={handleNextMonth}
          disabled={isCurrentOrFutureMonth}
          aria-label={t('archive.cal.nextMonthAria')}
          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:bg-[#1e293b] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
        >
          <span className="hidden sm:inline">{t('archive.cal.next')}</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Dias da semana */}
      <div className="mt-4 grid grid-cols-7 gap-1.5 text-center sm:gap-2">
        {weekdays.map((dayName) => (
          <div
            key={dayName}
            className="py-1 text-[11px] font-bold uppercase tracking-wide text-slate-400"
          >
            {dayName}
          </div>
        ))}

        {calendarCells.map((cell) => {
          if (cell.day === null || !cell.dateKey) {
            return <div key={cell.key} className="h-11 sm:h-12" aria-hidden="true" />;
          }

          const dateKey = cell.dateKey;
          const isFuture = dateKey > todayKey;
          const isToday = dateKey === todayKey;
          const record = dailyRecords[dateKey]?.[calendarMode];

          let statusLabel = t('archive.cal.statusNotPlayed');
          let cellStyle =
            'border-[#2a3852] bg-[#0f172a] text-slate-300 hover:border-[#2563eb] hover:bg-[#1e293b] hover:text-white';

          if (isFuture) {
            statusLabel = t('archive.cal.statusFuture');
            cellStyle =
              'border-[#1e293b] bg-[#0b1120]/60 text-slate-600 cursor-not-allowed';
          } else if (record?.firstTryStrike) {
            statusLabel = t('archive.cal.statusFirstTry');
            cellStyle =
              'border-[#f59e0b]/70 bg-[#f59e0b]/20 text-[#fbbf24] hover:bg-[#f59e0b]/30';
          } else if (record?.won) {
            statusLabel = t('archive.cal.statusWon', {
              count: String(record.guessesCount),
            });
            cellStyle =
              'border-[#22c55e]/60 bg-[#22c55e]/20 text-[#84cc16] hover:bg-[#22c55e]/30';
          } else if (record && !record.won) {
            statusLabel = t('archive.cal.statusLost');
            cellStyle =
              'border-[#ef4444]/60 bg-[#ef4444]/15 text-[#fca5a5] hover:bg-[#ef4444]/25';
          }

          return (
            <button
              key={cell.key}
              type="button"
              disabled={isFuture}
              onClick={() => {
                if (!isFuture) {
                  onSelectDate(dateKey, calendarMode);
                }
              }}
              title={`${dateKey} — ${statusLabel}`}
              aria-label={t('archive.cal.dayAria', {
                date: dateKey,
                status: statusLabel,
              })}
              className={`relative flex h-11 flex-col items-center justify-center rounded-xl border text-xs font-bold transition-colors sm:h-12 ${cellStyle} ${
                isToday ? 'ring-2 ring-[#2563eb] ring-offset-1 ring-offset-[#162032]' : ''
              }`}
            >
              <span className="tabular-nums leading-none">{cell.day}</span>
              {isFuture ? (
                <Lock className="mt-1 h-2.5 w-2.5 opacity-60" />
              ) : record?.firstTryStrike ? (
                <Sparkles className="mt-0.5 h-3 w-3 text-[#f59e0b]" />
              ) : record?.won ? (
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
              ) : record && !record.won ? (
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
              ) : (
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-700" />
              )}
            </button>
          );
        })}
      </div>

      {/* Legenda */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-[#2a3852] pt-4 text-[11px] text-slate-300">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-[#f59e0b]/70 bg-[#f59e0b]/25" />
          {t('archive.cal.legendFirstTry')}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-[#22c55e]/60 bg-[#22c55e]/25" />
          {t('archive.cal.legendCompleted')}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-[#ef4444]/60 bg-[#ef4444]/20" />
          {t('archive.cal.legendLost')}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-[#2a3852] bg-[#0f172a]" />
          {t('archive.cal.legendNotPlayed')}
        </span>
        <span className="inline-flex items-center gap-1.5 text-slate-400">
          <Lock className="h-3 w-3" />
          {t('archive.cal.legendFuture')}
        </span>
      </div>
    </section>
  );
};
