import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Award,
  BarChart3,
  Compass,
  Flame,
  Globe2,
  History,
  Play,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { COUNTRY_BY_ID, HISTORICAL_BY_ID } from '../data';
import { useGameStore } from '../store/useGameStore';
import type { DailyRecord, GameMode } from '../types/game';
import { ArchiveCalendar } from '../components/archive/ArchiveCalendar';
import { StatsBreakdown } from '../components/archive/StatsBreakdown';

type PeriodFilter = '7d' | '30d' | '90d' | 'all';
type ModeFilter = 'all' | GameMode;

const PERIOD_FILTERS: Array<{ id: PeriodFilter; labelPt: string; days?: number }> = [
  { id: '7d', labelPt: '7 dias', days: 7 },
  { id: '30d', labelPt: '30 dias', days: 30 },
  { id: '90d', labelPt: '3 meses', days: 90 },
  { id: 'all', labelPt: 'Todo o período' },
];

const MODE_FILTERS: Array<{ id: ModeFilter; labelPt: string }> = [
  { id: 'all', labelPt: 'Todos os modos' },
  { id: 'modern', labelPt: 'Mundo Atual' },
  { id: 'historical', labelPt: 'Modo Histórico' },
];

function formatDatePt(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

function getEntityDisplayName(record: DailyRecord): string {
  if (record.mode === 'modern') {
    return COUNTRY_BY_ID.get(record.entityId)?.namePt ?? record.entityId;
  }
  return HISTORICAL_BY_ID.get(record.entityId)?.namePt ?? record.entityId;
}

export const ArchiveStatsPage: React.FC = () => {
  const navigate = useNavigate();
  const { streak, dailyRecords, levelInfo } = useGameStore();
  const [period, setPeriod] = useState<PeriodFilter>('all');
  const [modeFilter, setModeFilter] = useState<ModeFilter>('all');
  const [calendarFallbackMode, setCalendarFallbackMode] =
    useState<GameMode>('modern');

  const activeCalendarMode: GameMode =
    modeFilter === 'all' ? calendarFallbackMode : modeFilter;

  const filteredRecords = useMemo(() => {
    const selectedFilter = PERIOD_FILTERS.find((p) => p.id === period);
    const now = Date.now();
    const cutoffMs = selectedFilter?.days
      ? now - selectedFilter.days * 86_400_000
      : 0;

    const allRecords: DailyRecord[] = [];
    for (const dayEntry of Object.values(dailyRecords)) {
      if (dayEntry.modern && (modeFilter === 'all' || modeFilter === 'modern')) {
        allRecords.push(dayEntry.modern);
      }
      if (
        dayEntry.historical &&
        (modeFilter === 'all' || modeFilter === 'historical')
      ) {
        allRecords.push(dayEntry.historical);
      }
    }

    return allRecords
      .filter((rec) => {
        if (!cutoffMs) return true;
        const dt = Date.parse(`${rec.date}T12:00:00Z`);
        return Number.isFinite(dt) && dt >= cutoffMs;
      })
      .sort((a, b) => {
        if (a.date !== b.date) return b.date.localeCompare(a.date);
        return b.playedAt.localeCompare(a.playedAt);
      });
  }, [dailyRecords, modeFilter, period]);

  const stats = useMemo(() => {
    const totalGames = filteredRecords.length;
    const wins = filteredRecords.filter((r) => r.won).length;
    const winRate =
      totalGames > 0 ? ((wins / totalGames) * 100).toFixed(1) : '0.0';
    const strikes = filteredRecords.filter((r) => r.firstTryStrike).length;

    const numericGuesses = filteredRecords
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
      filteredRecords.length > 0
        ? `${Math.round(
            filteredRecords.reduce((acc, r) => acc + r.bestDistanceKm, 0) /
              filteredRecords.length
          ).toLocaleString('pt-BR')} km`
        : '-';

    const archiveGames = filteredRecords.filter((r) => r.isArchiveReplay).length;

    return {
      totalGames,
      wins,
      winRate,
      strikes,
      avgGuesses,
      bestAvgDistance,
      archiveGames,
      daysPlayedCount: Object.keys(dailyRecords).length,
    };
  }, [dailyRecords, filteredRecords]);

  const handleSelectCalendarDate = (dateKey: string, mode: GameMode) => {
    navigate(`/?date=${dateKey}&mode=${mode}`);
  };

  const recentGames = filteredRecords.slice(0, 10);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Visão Consolidada de XP e Nível */}
      <section
        aria-label="Progresso de XP e nível do jogador"
        className="rounded-2xl border border-[#2a3852] bg-[#162032] p-6 shadow-xl"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#f59e0b]/40 bg-[#f59e0b]/15 text-[#f59e0b]">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#f59e0b]/20 px-2.5 py-0.5 text-xs font-extrabold text-[#f59e0b] tabular-nums">
                  Nível {levelInfo.level}
                </span>
                <h2 className="text-base font-extrabold text-white sm:text-lg">
                  {levelInfo.titlePt}
                </h2>
              </div>
              <p className="mt-0.5 text-xs text-slate-400">
                Progresso consolidado entre Mundo Atual, Modo Histórico e Arquivo
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="tabular-nums text-xl font-extrabold text-[#f59e0b]">
              {levelInfo.totalXp.toLocaleString('pt-BR')} XP
            </p>
            <p className="tabular-nums text-xs text-slate-400">
              {levelInfo.currentLevelXp.toLocaleString('pt-BR')} /{' '}
              {levelInfo.nextLevelXp.toLocaleString('pt-BR')} XP para o próximo nível
            </p>
          </div>
        </div>

        <div className="mt-4">
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#0f172a]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#f59e0b] to-[#84cc16] transition-all"
              style={{ width: `${levelInfo.progressPercent}%` }}
            />
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-400 tabular-nums">
            <span>Progresso do nível atual</span>
            <span>{levelInfo.progressPercent}%</span>
          </div>
        </div>
      </section>

      {/* Painel Principal de Estatísticas */}
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-6 shadow-xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <BarChart3 className="h-6 w-6 text-[#2563eb]" />
            <h1 className="text-xl font-extrabold text-white">
              Arquivo & Estatísticas
            </h1>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#2a3852] bg-[#0f172a] px-3 py-1 text-xs font-medium text-slate-400 tabular-nums">
            <Flame className="h-3.5 w-3.5 text-[#f59e0b]" />
            {stats.daysPlayedCount}{' '}
            {stats.daysPlayedCount === 1 ? 'dia jogado' : 'dias jogados'}
          </span>
        </div>

        {/* Alternância de Modo */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div
            role="tablist"
            aria-label="Filtrar modo das estatísticas"
            className="grid grid-cols-3 gap-1 rounded-xl bg-[#0f172a] p-1"
          >
            {MODE_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={modeFilter === item.id}
                onClick={() => setModeFilter(item.id)}
                className={`rounded-lg px-2 py-2 text-xs font-bold transition-colors ${
                  modeFilter === item.id
                    ? item.id === 'historical'
                      ? 'bg-[#ea580c] text-white shadow'
                      : 'bg-[#2563eb] text-white shadow'
                    : 'text-slate-300 hover:bg-[#1e293b]'
                }`}
              >
                {item.labelPt}
              </button>
            ))}
          </div>

          {/* Filtro de período 100% PT-BR */}
          <div
            role="tablist"
            aria-label="Filtrar período das estatísticas"
            className="grid grid-cols-4 gap-1 rounded-xl bg-[#0f172a] p-1"
          >
            {PERIOD_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={period === item.id}
                onClick={() => setPeriod(item.id)}
                className={`rounded-lg px-2 py-2 text-xs font-bold transition-colors ${
                  period === item.id
                    ? 'bg-[#1e3a8a] text-white shadow'
                    : 'text-slate-300 hover:bg-[#1e293b]'
                }`}
              >
                {item.labelPt}
              </button>
            ))}
          </div>
        </div>

        {/* Métricas principais com tabular-nums */}
        <div className="mt-6 grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3.5">
            <p className="tabular-nums text-2xl font-extrabold text-white">
              {stats.totalGames}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Partidas ({stats.wins} vit.)
            </p>
          </div>
          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3.5">
            <p className="tabular-nums text-2xl font-extrabold text-[#22c55e]">
              {stats.winRate}%
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Taxa de Acerto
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

        {/* Sequências e distância */}
        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#2a3852] pt-5 text-center sm:grid-cols-4">
          {modeFilter !== 'historical' && (
            <>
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
                  Recorde (Moderno)
                </p>
              </div>
            </>
          )}

          {modeFilter !== 'modern' && (
            <>
              <div>
                <p className="tabular-nums text-xl font-bold text-[#f59e0b]">
                  {streak.historical.current}
                </p>
                <p className="text-[11px] uppercase text-slate-400">
                  Sequência Atual (Histórico)
                </p>
              </div>
              <div>
                <p className="tabular-nums text-xl font-bold text-[#fbbf24]">
                  {streak.historical.max}
                </p>
                <p className="text-[11px] uppercase text-slate-400">
                  Recorde (Histórico)
                </p>
              </div>
            </>
          )}

          {modeFilter !== 'all' && (
            <>
              <div>
                <p className="tabular-nums text-xl font-bold text-slate-200">
                  {stats.bestAvgDistance}
                </p>
                <p className="text-[11px] uppercase text-slate-400">
                  Média de Distância
                </p>
              </div>
              <div>
                <p className="tabular-nums text-xl font-bold text-[#84cc16]">
                  {stats.archiveGames}
                </p>
                <p className="text-[11px] uppercase text-slate-400">
                  Jogos de Arquivo
                </p>
              </div>
            </>
          )}
        </div>

        {modeFilter === 'all' && (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-6 border-t border-[#2a3852]/60 pt-3 text-xs text-slate-400 tabular-nums">
            <span>
              Média de distância:{' '}
              <strong className="text-slate-200">{stats.bestAvgDistance}</strong>
            </span>
            <span>
              Jogos de arquivo:{' '}
              <strong className="text-[#84cc16]">{stats.archiveGames}</strong>
            </span>
          </div>
        )}
      </section>

      {/* Distribuição de palpites + Desempenho por Continente / Era */}
      <StatsBreakdown records={filteredRecords} modeFilter={modeFilter} />

      {/* Calendário / Heatmap mensal do Arquivo */}
      <ArchiveCalendar
        dailyRecords={dailyRecords}
        calendarMode={activeCalendarMode}
        onChangeCalendarMode={setCalendarFallbackMode}
        showModeToggle={modeFilter === 'all'}
        onSelectDate={handleSelectCalendarDate}
      />

      {/* Últimos desafios concluídos */}
      <section
        aria-label="Últimos desafios concluídos"
        className="rounded-2xl border border-[#2a3852] bg-[#162032] p-6 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-white">
            <Trophy className="h-5 w-5 text-[#f59e0b]" />
            <span>Últimos Desafios Concluídos</span>
          </h2>
          {recentGames.length > 0 && (
            <span className="tabular-nums text-xs font-semibold text-slate-400">
              Exibindo {recentGames.length} de {filteredRecords.length}
            </span>
          )}
        </div>

        {recentGames.length === 0 ? (
          <div className="mt-5 rounded-xl border border-dashed border-[#2a3852] bg-[#0f172a] p-8 text-center">
            <Compass className="mx-auto h-8 w-8 text-[#2563eb]" />
            <p className="mt-3 text-sm font-bold text-white">
              Nenhum desafio concluído neste filtro ainda
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Complete o Desafio Diário de hoje ou escolha uma data passada no
              calendário acima para começar seu histórico.
            </p>
            <Link
              to="/"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#2563eb] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1e3a8a]"
            >
              <Play className="h-3.5 w-3.5" />
              Jogar Desafio Diário
            </Link>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-[#2a3852] overflow-hidden rounded-xl border border-[#2a3852] bg-[#0f172a]">
            {recentGames.map((rec) => {
              const entityName = getEntityDisplayName(rec);
              const isModern = rec.mode === 'modern';
              return (
                <li
                  key={`${rec.date}-${rec.mode}`}
                  className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                        isModern
                          ? 'border-[#2563eb]/40 bg-[#2563eb]/15 text-[#60a5fa]'
                          : 'border-[#f59e0b]/40 bg-[#f59e0b]/15 text-[#f59e0b]'
                      }`}
                    >
                      {isModern ? (
                        <Globe2 className="h-4 w-4" />
                      ) : (
                        <History className="h-4 w-4" />
                      )}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-white">
                          {entityName}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            isModern
                              ? 'bg-[#2563eb]/20 text-[#93c5fd]'
                              : 'bg-[#ea580c]/20 text-[#fdba74]'
                          }`}
                        >
                          {isModern ? 'Mundo Atual' : 'Modo Histórico'}
                        </span>
                        {rec.isArchiveReplay && (
                          <span className="rounded-full border border-[#2a3852] px-2 py-0.5 text-[10px] font-semibold text-slate-400">
                            Arquivo
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 tabular-nums text-xs text-slate-400">
                        {formatDatePt(rec.date)} · Melhor distância:{' '}
                        {rec.bestDistanceKm.toLocaleString('pt-BR')} km
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <div className="text-left sm:text-right">
                      <p
                        className={`tabular-nums text-xs font-extrabold ${
                          rec.firstTryStrike
                            ? 'text-[#f59e0b]'
                            : rec.won
                              ? 'text-[#84cc16]'
                              : 'text-[#ef4444]'
                        }`}
                      >
                        {rec.firstTryStrike ? (
                          <span className="inline-flex items-center gap-1">
                            <Sparkles className="h-3.5 w-3.5" />
                            1ª tentativa
                          </span>
                        ) : rec.won ? (
                          `Acertou em ${String(rec.guessesCount)}/6`
                        ) : (
                          'Não acertou'
                        )}
                      </p>
                      <p className="tabular-nums text-[11px] font-semibold text-slate-400">
                        +{rec.xpEarned.toLocaleString('pt-BR')} XP
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleSelectCalendarDate(rec.date, rec.mode)
                      }
                      className="rounded-lg border border-[#2a3852] bg-[#162032] px-3 py-1.5 text-xs font-bold text-slate-200 transition-colors hover:border-[#2563eb] hover:bg-[#1e293b] hover:text-white"
                    >
                      Abrir
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
};
