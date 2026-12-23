import React, { useMemo } from 'react';
import { Globe2, History, Target } from 'lucide-react';
import { COUNTRY_BY_ID, HISTORICAL_BY_ID } from '../../data';
import type {
  Continent,
  DailyRecord,
  GameMode,
  HistoricalEra,
} from '../../types/game';

interface StatsBreakdownProps {
  records: DailyRecord[];
  modeFilter: 'all' | GameMode;
}

const CONTINENTS_ORDER: readonly Continent[] = [
  'América do Sul',
  'América do Norte',
  'Europa',
  'África',
  'Ásia',
  'Oceania',
];

const ERAS_ORDER: readonly HistoricalEra[] = [
  'Antiguidade',
  'Idade Média',
  'Era Moderna',
  'Século XIX',
  'Século XX',
];

interface GroupStat {
  label: string;
  played: number;
  won: number;
  winRate: number;
}

export const StatsBreakdown: React.FC<StatsBreakdownProps> = ({
  records,
  modeFilter,
}) => {
  const guessDistribution = useMemo(() => {
    const counts: Record<1 | 2 | 3 | 4 | 5 | 6 | 'fail', number> = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
      6: 0,
      fail: 0,
    };
    for (const rec of records) {
      counts[rec.guessesCount] += 1;
    }
    const maxCount = Math.max(1, ...Object.values(counts));
    const total = records.length;

    const rows: Array<{
      key: 1 | 2 | 3 | 4 | 5 | 6 | 'fail';
      label: string;
      count: number;
      percent: number;
      barWidth: number;
      barClass: string;
    }> = [
      {
        key: 1,
        label: '1ª tent.',
        count: counts[1],
        percent: total > 0 ? Math.round((counts[1] / total) * 100) : 0,
        barWidth: Math.round((counts[1] / maxCount) * 100),
        barClass: 'bg-[#f59e0b]',
      },
      {
        key: 2,
        label: '2ª tent.',
        count: counts[2],
        percent: total > 0 ? Math.round((counts[2] / total) * 100) : 0,
        barWidth: Math.round((counts[2] / maxCount) * 100),
        barClass: 'bg-[#84cc16]',
      },
      {
        key: 3,
        label: '3ª tent.',
        count: counts[3],
        percent: total > 0 ? Math.round((counts[3] / total) * 100) : 0,
        barWidth: Math.round((counts[3] / maxCount) * 100),
        barClass: 'bg-[#22c55e]',
      },
      {
        key: 4,
        label: '4ª tent.',
        count: counts[4],
        percent: total > 0 ? Math.round((counts[4] / total) * 100) : 0,
        barWidth: Math.round((counts[4] / maxCount) * 100),
        barClass: 'bg-[#22c55e]/85',
      },
      {
        key: 5,
        label: '5ª tent.',
        count: counts[5],
        percent: total > 0 ? Math.round((counts[5] / total) * 100) : 0,
        barWidth: Math.round((counts[5] / maxCount) * 100),
        barClass: 'bg-[#2563eb]',
      },
      {
        key: 6,
        label: '6ª tent.',
        count: counts[6],
        percent: total > 0 ? Math.round((counts[6] / total) * 100) : 0,
        barWidth: Math.round((counts[6] / maxCount) * 100),
        barClass: 'bg-[#2563eb]/80',
      },
      {
        key: 'fail',
        label: 'Derrotas',
        count: counts.fail,
        percent: total > 0 ? Math.round((counts.fail / total) * 100) : 0,
        barWidth: Math.round((counts.fail / maxCount) * 100),
        barClass: 'bg-[#ef4444]',
      },
    ];

    return rows;
  }, [records]);

  const continentStats = useMemo<GroupStat[]>(() => {
    const map = new Map<Continent, { played: number; won: number }>();
    for (const c of CONTINENTS_ORDER) {
      map.set(c, { played: 0, won: 0 });
    }
    for (const rec of records) {
      if (rec.mode !== 'modern') continue;
      const country = COUNTRY_BY_ID.get(rec.entityId);
      if (!country) continue;
      const entry = map.get(country.continent);
      if (!entry) continue;
      entry.played += 1;
      if (rec.won) entry.won += 1;
    }
    return CONTINENTS_ORDER.map((c) => {
      const entry = map.get(c) ?? { played: 0, won: 0 };
      return {
        label: c,
        played: entry.played,
        won: entry.won,
        winRate:
          entry.played > 0 ? Math.round((entry.won / entry.played) * 100) : 0,
      };
    });
  }, [records]);

  const eraStats = useMemo<GroupStat[]>(() => {
    const map = new Map<HistoricalEra, { played: number; won: number }>();
    for (const era of ERAS_ORDER) {
      map.set(era, { played: 0, won: 0 });
    }
    for (const rec of records) {
      if (rec.mode !== 'historical') continue;
      const territory = HISTORICAL_BY_ID.get(rec.entityId);
      if (!territory) continue;
      const entry = map.get(territory.era);
      if (!entry) continue;
      entry.played += 1;
      if (rec.won) entry.won += 1;
    }
    return ERAS_ORDER.map((era) => {
      const entry = map.get(era) ?? { played: 0, won: 0 };
      return {
        label: era,
        played: entry.played,
        won: entry.won,
        winRate:
          entry.played > 0 ? Math.round((entry.won / entry.played) * 100) : 0,
      };
    });
  }, [records]);

  const showContinents = modeFilter === 'all' || modeFilter === 'modern';
  const showEras = modeFilter === 'all' || modeFilter === 'historical';

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Distribuição de palpites da Rodada 1 */}
      <section
        aria-label="Distribuição de palpites da Rodada 1"
        className="rounded-2xl border border-[#2a3852] bg-[#162032] p-6 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-white">
            <Target className="h-5 w-5 text-[#84cc16]" />
            <span>Distribuição de Palpites (Rodada 1)</span>
          </h2>
          <span className="tabular-nums text-xs font-semibold text-slate-400">
            {records.length} {records.length === 1 ? 'partida' : 'partidas'}
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          {guessDistribution.map((row) => (
            <div key={String(row.key)} className="flex items-center gap-3">
              <span className="w-16 shrink-0 text-xs font-semibold text-slate-300 tabular-nums">
                {row.label}
              </span>
              <div className="h-6 flex-1 overflow-hidden rounded-lg bg-[#0f172a] p-0.5">
                <div
                  className={`flex h-full items-center rounded-md px-2 text-[11px] font-bold text-white transition-all tabular-nums ${
                    row.count > 0 ? row.barClass : 'bg-transparent'
                  }`}
                  style={{
                    width: row.count > 0 ? `${Math.max(row.barWidth, 10)}%` : '0%',
                  }}
                >
                  {row.count > 0 ? row.count : ''}
                </div>
              </div>
              <span className="w-12 shrink-0 text-right text-xs font-semibold text-slate-400 tabular-nums">
                {row.count > 0 ? `${row.percent}%` : '0%'}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Desempenho por Continente (Moderno) e/ou Era Histórica (Histórico) */}
      <section
        aria-label="Desempenho por continente e era histórica"
        className="space-y-5 rounded-2xl border border-[#2a3852] bg-[#162032] p-6 shadow-xl"
      >
        {showContinents && (
          <div>
            <h2 className="flex items-center gap-2 text-base font-extrabold text-white">
              <Globe2 className="h-5 w-5 text-[#2563eb]" />
              <span>Desempenho por Continente</span>
            </h2>
            <div className="mt-3 space-y-2.5">
              {continentStats.map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">
                      {item.label}
                    </span>
                    <span className="tabular-nums text-slate-400">
                      {item.played > 0
                        ? `${item.won}/${item.played} (${item.winRate}%)`
                        : 'Sem partidas'}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#0f172a]">
                    <div
                      className="h-full rounded-full bg-[#2563eb] transition-all"
                      style={{ width: `${item.played > 0 ? item.winRate : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {showEras && (
          <div className={showContinents ? 'border-t border-[#2a3852] pt-5' : ''}>
            <h2 className="flex items-center gap-2 text-base font-extrabold text-white">
              <History className="h-5 w-5 text-[#f59e0b]" />
              <span>Desempenho por Era Histórica</span>
            </h2>
            <div className="mt-3 space-y-2.5">
              {eraStats.map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">
                      {item.label}
                    </span>
                    <span className="tabular-nums text-slate-400">
                      {item.played > 0
                        ? `${item.won}/${item.played} (${item.winRate}%)`
                        : 'Sem partidas'}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#0f172a]">
                    <div
                      className="h-full rounded-full bg-[#f59e0b] transition-all"
                      style={{ width: `${item.played > 0 ? item.winRate : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
