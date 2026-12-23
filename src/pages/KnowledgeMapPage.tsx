import React, { useMemo } from 'react';
import { Crown, Map as MapIcon } from 'lucide-react';
import { COUNTRIES, HISTORICAL_TERRITORIES } from '../data';
import {
  calculateEntityMasteryPercent,
  useGameStore,
} from '../store/useGameStore';
import type { Continent, HistoricalEra } from '../types/game';

const CONTINENTS_ORDER: Continent[] = [
  'América do Norte',
  'América do Sul',
  'Europa',
  'África',
  'Ásia',
  'Oceania',
];

const ERAS_ORDER: HistoricalEra[] = [
  'Antiguidade',
  'Idade Média',
  'Era Moderna',
  'Século XIX',
  'Século XX',
];

export const KnowledgeMapPage: React.FC = () => {
  const { knowledgeById } = useGameStore();

  const continentSummaries = useMemo(() => {
    return CONTINENTS_ORDER.map((continent) => {
      const list = COUNTRIES.filter((c) => c.continent === continent);
      const totalScore = list.reduce(
        (acc, c) => acc + calculateEntityMasteryPercent(knowledgeById[c.id]),
        0
      );
      const avgPercent =
        list.length > 0 ? Math.round(totalScore / list.length) : 0;
      return {
        continent,
        count: list.length,
        avgPercent,
      };
    });
  }, [knowledgeById]);

  const eraSummaries = useMemo(() => {
    return ERAS_ORDER.map((era) => {
      const list = HISTORICAL_TERRITORIES.filter((h) => h.era === era);
      const totalScore = list.reduce(
        (acc, h) => acc + calculateEntityMasteryPercent(knowledgeById[h.id]),
        0
      );
      const avgPercent =
        list.length > 0 ? Math.round(totalScore / list.length) : 0;
      return {
        era,
        count: list.length,
        avgPercent,
      };
    });
  }, [knowledgeById]);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-6 shadow-xl">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7c3aed]/20 text-[#a78bfa]">
              <MapIcon className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-white">
                Mapa de Conhecimento
              </h1>
              <p className="text-xs text-slate-400">
                Domínio calculado em 6 dimensões: silhueta, bandeira, emblema, capital, vizinhos e fatos
              </p>
            </div>
          </div>
          <span className="rounded-full border border-[#7c3aed]/40 bg-[#7c3aed]/15 px-3 py-1 text-xs font-semibold text-purple-200">
            Mapa Leaflet interativo na Fase 4
          </span>
        </div>

        {/* Anéis de Domínio por Continente (fiel a refs04-mapa-conhecimento.png) */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {continentSummaries.map(({ continent, count, avgPercent }) => {
            const radius = 38;
            const circumference = 2 * Math.PI * radius;
            const dashOffset =
              circumference - (avgPercent / 100) * circumference;

            return (
              <div
                key={continent}
                className="flex flex-col items-center rounded-2xl border border-[#2a3852] bg-[#0f172a] p-4 text-center"
              >
                <div className="relative flex h-24 w-24 items-center justify-center">
                  <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96">
                    <circle
                      cx="48"
                      cy="48"
                      r={radius}
                      fill="#162032"
                      stroke="#2a3852"
                      strokeWidth="7"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r={radius}
                      fill="none"
                      stroke="#7c3aed"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                    />
                  </svg>
                  <span className="absolute tabular-nums text-lg font-extrabold text-[#a78bfa]">
                    {avgPercent}%
                  </span>
                </div>
                <p className="mt-2 text-sm font-bold text-white">{continent}</p>
                <p className="tabular-nums text-xs text-slate-400">
                  {count} países
                </p>
              </div>
            );
          })}
        </div>

        {/* Escala de Conhecimento % (0% a 100%) */}
        <div className="mt-6 rounded-xl border border-[#2a3852] bg-[#0f172a] p-4">
          <p className="text-center text-xs font-semibold text-slate-300">
            Conhecimento %
          </p>
          <div className="mx-auto mt-2 grid max-w-md grid-cols-8 overflow-hidden rounded-lg border border-[#2a3852]">
            {[
              '#1e293b',
              '#243b35',
              '#2d5238',
              '#386b38',
              '#488535',
              '#5da02e',
              '#70b822',
              '#84cc16',
            ].map((color) => (
              <div
                key={color}
                style={{ backgroundColor: color }}
                className="h-4"
              />
            ))}
          </div>
          <div className="mx-auto mt-1 flex max-w-md justify-between text-xs font-medium text-slate-400 tabular-nums">
            <span>0%</span>
            <span>100%</span>
          </div>
        </div>
      </section>

      {/* Domínio por Era Histórica */}
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-6">
        <div className="flex items-center gap-2">
          <Crown className="h-5 w-5 text-[#f59e0b]" />
          <h2 className="text-base font-bold text-white">
            Domínio por Era Histórica (
            <span className="tabular-nums">{HISTORICAL_TERRITORIES.length}</span>{' '}
            entidades)
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-5">
          {eraSummaries.map(({ era, count, avgPercent }) => (
            <div
              key={era}
              className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3.5 text-center"
            >
              <p className="text-xs font-bold text-slate-200">{era}</p>
              <p className="mt-1 tabular-nums text-xl font-extrabold text-[#f59e0b]">
                {avgPercent}%
              </p>
              <p className="tabular-nums text-[11px] text-slate-400">
                {count} territórios
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
