import React from 'react';
import { BookOpenCheck, Clock, Layers, Sparkles } from 'lucide-react';
import { COUNTRIES, HISTORICAL_TERRITORIES } from '../data';
import { useGameStore } from '../store/useGameStore';

const PRACTICE_SUBJECTS_PT = [
  '🌍 Nome do país / império',
  '🗺️ Mapa & Silhueta',
  '🚩 Bandeira',
  '🗣️ Língua mais falada',
  '⭐ Capital',
  '👫 População',
  '🛡️ Emblema / Brasão',
  '🪙 Moeda',
  '🏙️ Cidade mais populosa',
  '🧭 Países vizinhos / Sucessores',
  '📐 Área territorial',
];

export const PracticePage: React.FC = () => {
  const { knowledgeById } = useGameStore();

  const reviewQueueCount = Object.values(knowledgeById).filter(
    (entry) => entry.needsReview
  ).length;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="rounded-2xl border border-[#f59e0b]/40 bg-[#162032] p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-[#f59e0b]">
              Bem-vindo ao Modo Treino!
            </h1>
            <p className="mt-1.5 text-sm text-slate-300">
              Combine pares entre os 11 assuntos disponíveis, revise fichas de estudo
              e pratique tanto os{' '}
              <strong className="tabular-nums text-white">
                {COUNTRIES.length} países atuais
              </strong>{' '}
              quanto os{' '}
              <strong className="tabular-nums text-white">
                {HISTORICAL_TERRITORIES.length} territórios históricos
              </strong>
              .
            </p>
          </div>
          <BookOpenCheck className="h-8 w-8 shrink-0 text-[#f59e0b]" />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <Layers className="h-4 w-4 text-[#2563eb]" />
              <span>Assuntos Combináveis</span>
            </div>
            <p className="mt-1 tabular-nums text-xl font-extrabold text-white">
              11 assuntos
            </p>
          </div>

          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <Sparkles className="h-4 w-4 text-[#f59e0b]" />
              <span>Prática Personalizada</span>
            </div>
            <p className="mt-1 tabular-nums text-xl font-extrabold text-[#f59e0b]">
              {reviewQueueCount} para revisar
            </p>
          </div>

          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <Clock className="h-4 w-4 text-[#84cc16]" />
              <span>Fichas &amp; Cronômetro</span>
            </div>
            <p className="mt-1 text-sm font-bold text-[#84cc16]">
              Fase 3 — Base 100% pronta
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-6">
        <h2 className="text-base font-bold text-white">
          Os 11 Assuntos Suportados pelo Esquema de Dados
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {PRACTICE_SUBJECTS_PT.map((subject) => (
            <div
              key={subject}
              className="rounded-xl border border-[#2a3852] bg-[#0f172a] px-3.5 py-2.5 text-sm font-medium text-slate-200"
            >
              {subject}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
