import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Calendar,
  Crown,
  Globe2,
  Layers,
  Sparkles,
} from 'lucide-react';
import { COUNTRIES, HISTORICAL_TERRITORIES } from '../data';
import { SilhouetteSVG } from '../components/visuals/SilhouetteSVG';
import { AutocompleteInput } from '../components/ui/AutocompleteInput';
import {
  calculateProximityPercent,
  formatHistoricalPeriodPt,
  getCardinalArrow,
  haversineDistanceKm,
} from '../utils/geo';
import type { GameMode } from '../types/game';

const DAILY_ROUNDS_PREVIEW_PT = [
  '1. País / Território',
  '2. Vizinhos / Sucessores',
  '3. Capital (Nome & Localizar)',
  '4. Orientação',
  '5. Bandeira',
  '6. Trivia (Fatos, Geral, História)',
  '7. Marco Histórico / Natural',
  '8. Emblema / Brasão',
  '9. Línguas & Frase',
  '10. PIB / Governo',
  '11. População & Moeda',
  '12. Cidades Populosas',
  '13. Tamanho Territorial',
  '14. Resumo Final',
];

export const DailyChallengePage: React.FC = () => {
  const [mode, setMode] = useState<GameMode>('modern');
  const [lastGuessId, setLastGuessId] = useState<string | null>(null);

  const todayStr = useMemo(
    () =>
      new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }).format(new Date()),
    []
  );

  // Amostra determinística de demonstração da silhueta e autocomplete da Fase 1
  const targetModern = useMemo(
    () => COUNTRIES.find((c) => c.id === 'BRA') ?? COUNTRIES[0],
    []
  );
  const targetHistorical = useMemo(
    () =>
      HISTORICAL_TERRITORIES.find((h) => h.id === 'imperio-romano') ??
      HISTORICAL_TERRITORIES[0],
    []
  );

  const activeTarget = mode === 'modern' ? targetModern : targetHistorical;

  const autocompleteItems = useMemo(() => {
    if (mode === 'modern') {
      return COUNTRIES.map((c) => ({
        id: c.id,
        namePt: c.namePt,
        aliases: c.aliases,
        subtitlePt: c.continent,
        centroid: c.centroid,
      }));
    }
    return HISTORICAL_TERRITORIES.map((h) => ({
      id: h.id,
      namePt: h.namePt,
      aliases: h.aliases,
      subtitlePt: `${h.era} (${formatHistoricalPeriodPt(h.startYear, h.endYear)})`,
      centroid: h.centroid,
    }));
  }, [mode]);

  const guessFeedback = useMemo(() => {
    if (!lastGuessId) return null;
    const guessed = autocompleteItems.find((item) => item.id === lastGuessId);
    if (!guessed) return null;
    const distKm = haversineDistanceKm(guessed.centroid, activeTarget.centroid);
    const arrow = getCardinalArrow(guessed.centroid, activeTarget.centroid);
    const proximity = calculateProximityPercent(distKm);
    const isCorrect = guessed.id === activeTarget.id;
    return { guessed, distKm, arrow, proximity, isCorrect };
  }, [lastGuessId, autocompleteItems, activeTarget]);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Cabeçalho e Seletor de Modo */}
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-5 shadow-xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#2a3852] bg-[#0f172a] px-3 py-1 text-xs font-medium text-slate-300">
              <Calendar className="h-3.5 w-3.5 text-[#84cc16]" />
              <span className="tabular-nums">{todayStr}</span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold text-white">
              Desafio Diário ChronoWorldle
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Base fundacional validada com{' '}
              <strong className="tabular-nums text-[#84cc16]">
                {COUNTRIES.length} países soberanos
              </strong>{' '}
              e{' '}
              <strong className="tabular-nums text-[#f59e0b]">
                {HISTORICAL_TERRITORIES.length} territórios históricos
              </strong>
              .
            </p>
          </div>

          {/* Alternador Moderno vs Histórico */}
          <div
            role="tablist"
            aria-label="Modo de jogo"
            className="inline-flex rounded-xl border border-[#2a3852] bg-[#0f172a] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'modern'}
              onClick={() => {
                setMode('modern');
                setLastGuessId(null);
              }}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                mode === 'modern'
                  ? 'bg-[#2563eb] text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Globe2 className="h-3.5 w-3.5" />
              <span>Mundo Atual</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'historical'}
              onClick={() => {
                setMode('historical');
                setLastGuessId(null);
              }}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                mode === 'historical'
                  ? 'bg-[#ea580c] text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Crown className="h-3.5 w-3.5" />
              <span>Modo Histórico</span>
            </button>
          </div>
        </div>

        {/* Prévia Interativa da Silhueta e Autocomplete da Fase 1 */}
        <div className="mt-6 flex flex-col items-center rounded-2xl border border-[#2a3852] bg-[#0b1120] p-6">
          <span className="rounded-full border border-[#2a3852] bg-[#162032] px-3 py-1 text-xs font-semibold text-slate-300">
            Prévia Interativa da Fase 1 — Silhueta &amp; Cálculo Geodésico
          </span>

          <div className="my-4 flex h-64 w-64 items-center justify-center">
            <SilhouetteSVG
              mode={mode}
              entityId={activeTarget.id}
              width={260}
              height={260}
              ariaLabelPt="Silhueta geográfica para demonstração"
              className="h-full w-full"
            />
          </div>

          <div className="w-full max-w-md">
            <AutocompleteInput
              key={mode}
              items={autocompleteItems}
              clearOnSelect
              placeholderPt={
                mode === 'modern'
                  ? 'Teste o autocomplete sem acentos (ex.: indonesia, brasil)...'
                  : 'Teste o autocomplete histórico (ex.: imperio romano, urss)...'
              }
              ariaLabelPt="Palpite de território"
              onSelect={(item) => setLastGuessId(item.id)}
            />
          </div>

          {guessFeedback && (
            <div className="mt-4 grid w-full max-w-md grid-cols-12 items-center gap-1.5 text-center text-sm font-bold">
              <div className="col-span-5 truncate rounded-full border border-[#2a3852] bg-[#162032] px-3 py-1.5 text-slate-100">
                {guessFeedback.guessed.namePt}
              </div>
              <div className="col-span-3 rounded-full border border-[#2a3852] bg-[#162032] px-2 py-1.5 tabular-nums text-slate-100">
                {guessFeedback.distKm.toLocaleString('pt-BR')} km
              </div>
              <div
                title={
                  guessFeedback.isCorrect
                    ? 'Território exato!'
                    : `Direção: ${guessFeedback.arrow.labelPt}`
                }
                className="col-span-2 rounded-full border border-[#2a3852] bg-[#162032] px-2 py-1.5"
              >
                {guessFeedback.isCorrect ? '🎉' : guessFeedback.arrow.arrow}
              </div>
              <div
                className={`col-span-2 rounded-full border px-2 py-1.5 tabular-nums ${
                  guessFeedback.isCorrect
                    ? 'border-[#22c55e] bg-[#22c55e]/20 text-[#84cc16]'
                    : 'border-[#2a3852] bg-[#162032] text-[#f59e0b]'
                }`}
              >
                {guessFeedback.proximity}%
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Roteiro das 14 Rodadas (Fase 2) */}
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-[#2563eb]" />
            <h2 className="text-base font-bold text-white">
              Arquitetura Pronta para as 14 Rodadas (Fase 2)
            </h2>
          </div>
          <Link
            to="/diagnostico"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e3a8a] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2563eb]"
          >
            <Activity className="h-3.5 w-3.5" />
            <span>Inspecionar /diagnostico</span>
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {DAILY_ROUNDS_PREVIEW_PT.map((roundLabel) => (
            <div
              key={roundLabel}
              className="flex items-center gap-2 rounded-xl border border-[#2a3852]/80 bg-[#0f172a] px-3 py-2 text-xs font-medium text-slate-300"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#84cc16]" />
              <span>{roundLabel}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
