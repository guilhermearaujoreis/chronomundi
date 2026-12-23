import React, { useMemo, useState } from 'react';
import { BarChart3, CalendarDays, Flame, Trophy } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import type { DailyRecord } from '../types/game';

type PeriodFilter = '7d' | '30d' | '90d' | 'all';

const PERIOD_FILTERS: Array<{ id: PeriodFilter; labelPt: string; days?: number }> = [
  { id: '7d', labelPt: '7 dias', days: 7 },
  { id: '30d', labelPt: '30 dias', days: 30 },
  { id: '90d', labelPt: '3 meses', days: 90 },
  { id: 'all', labelPt: 'Todo o período' },
];

const WEEKDAYS_PT = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

export const ArchiveStatsPage: React.FC = () => {
  const { streak, dailyRecords } = useGameStore();
  const [period, setPeriod] = useState<PeriodFilter>('all');

  const stats = useMemo(() => {
    const selectedFilter = PERIOD_FILTERS.find((p) => p.id === period);
    const now = Date.now();
    const cutoffMs = selectedFilter?.days
      ? now - selectedFilter.days * 86_400_000
      : 0;

    const allRecords: DailyRecord[] = [];
    for (const dayEntry of Object.values(dailyRecords)) {
      if (dayEntry.modern) allRecords.push(dayEntry.modern);
      if (dayEntry.historical) allRecords.push(dayEntry.historical);
    }

    const filtered = allRecords.filter((rec) => {
      if (!cutoffMs) return true;
      const dt = Date.parse(`${rec.date}T12:00:00Z`);
      return Number.isFinite(dt) && dt >= cutoffMs;
    });

    const totalGames = filtered.length;
    const wins = filtered.filter((r) => r.won).length;
    const winRate = totalGames > 0 ? ((wins / totalGames) * 100).toFixed(1) : '0.0';
    const strikes = filtered.filter((r) => r.firstTryStrike).length;

    const numericGuesses = filtered
      .map((r) => r.guessesCount)
      .filter((g): g is 1 | 2 | 3 | 4 | 5 | 6 => typeof g === 'number');
    const avgGuesses =
      numericGuesses.length > 0
        ? (
            numericGuesses.reduce((acc, g) => acc + g, 0) /
            numericGuesses.length
          ).toFixed(1)
        : '-';

    const bestAvgDistance =
      filtered.length > 0
        ? `${Math.round(
            filtered.reduce((acc, r) => acc + r.bestDistanceKm, 0) /
              filtered.length
          ).toLocaleString('pt-BR')} km`
        : '-';

    const archiveGames = filtered.filter((r) => r.isArchiveReplay).length;

    return {
      totalGames,
      winRate,
      strikes,
      avgGuesses,
      bestAvgDistance,
      archiveGames,
      daysPlayedCount: Object.keys(dailyRecords).length,
    };
  }, [dailyRecords, period]);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BarChart3 className="h-6 w-6 text-[#2563eb]" />
            <h1 className="text-xl font-extrabold text-white">Estatísticas</h1>
          </div>
          <span className="rounded-full border border-[#2a3852] bg-[#0f172a] px-3 py-1 text-xs font-medium text-slate-400">
            Dados sincronizados no dispositivo
          </span>
        </div>

        {/* Filtro de período 100% PT-BR */}
        <div
          role="tablist"
          aria-label="Filtrar período das estatísticas"
          className="mt-5 grid grid-cols-4 gap-1 rounded-xl bg-[#0f172a] p-1"
        >
          {PERIOD_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={period === item.id}
              onClick={() => setPeriod(item.id)}
              className={`rounded-lg px-2 py-2 text-xs font-bold transition-colors sm:text-sm ${
                period === item.id
                  ? 'bg-[#2563eb] text-white shadow'
                  : 'text-slate-300 hover:bg-[#1e293b]'
              }`}
            >
              {item.labelPt}
            </button>
          ))}
        </div>

        {/* Métricas principais com tabular-nums */}
        <div className="mt-6 grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3.5">
            <p className="tabular-nums text-2xl font-extrabold text-white">
              {stats.totalGames}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Partidas
            </p>
          </div>
          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3.5">
            <p className="tabular-nums text-2xl font-extrabold text-[#22c55e]">
              {stats.winRate}%
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Taxa de Vitória
            </p>
          </div>
          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3.5">
            <p className="tabular-nums text-2xl font-extrabold text-[#f59e0b]">
              {stats.strikes}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Acertos de 1ª
            </p>
          </div>
          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3.5">
            <p className="tabular-nums text-2xl font-extrabold text-[#84cc16]">
              {stats.avgGuesses}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Média de Tentativas
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#2a3852] pt-5 text-center sm:grid-cols-4">
          <div>
            <p className="tabular-nums text-xl font-bold text-white">
              {streak.modern.current}
            </p>
            <p className="text-[11px] uppercase text-slate-400">
              Sequência Atual (Moderno)
            </p>
          </div>
          <div>
            <p className="tabular-nums text-xl font-bold text-[#22c55e]">
              {streak.modern.max}
            </p>
            <p className="text-[11px] uppercase text-slate-400">
              Sequência Máx. (Moderno)
            </p>
          </div>
          <div>
            <p className="tabular-nums text-xl font-bold text-[#f59e0b]">
              {streak.historical.current} / {streak.historical.max}
            </p>
            <p className="text-[11px] uppercase text-slate-400">
              Sequência (Histórico)
            </p>
          </div>
          <div>
            <p className="tabular-nums text-xl font-bold text-slate-200">
              {stats.bestAvgDistance}
            </p>
            <p className="text-[11px] uppercase text-slate-400">
              Melhor Média de Distância
            </p>
          </div>
        </div>
      </section>

      {/* Prévia da Semana e Calendário de Arquivo (Fase 3) */}
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#f59e0b]">
              <Flame className="h-5 w-5" />
              <span className="tabular-nums">
                {stats.daysPlayedCount}{' '}
                {stats.daysPlayedCount === 1 ? 'dia jogado' : 'dias jogados'}
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              O calendário completo de Arquivo e o Mapa de Calor anual serão ativados na Fase 3.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 tabular-nums">
            <Trophy className="h-4 w-4 text-[#84cc16]" />
            <span>Jogos de arquivo: {stats.archiveGames}</span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-7 gap-2 text-center">
          {WEEKDAYS_PT.map((day) => (
            <div
              key={day}
              className="rounded-xl border border-[#2a3852] bg-[#0f172a] py-2.5"
            >
              <span className="block text-[11px] font-semibold text-slate-400">
                {day}
              </span>
              <CalendarDays className="mx-auto mt-1.5 h-4 w-4 text-slate-500" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
