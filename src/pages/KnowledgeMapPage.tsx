import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  BookOpenCheck,
  Crown,
  Globe2,
  Map as MapIcon,
  Sparkles,
} from 'lucide-react';
import { EntityInspectionPanel } from '../components/knowledge-map/EntityInspectionPanel';
import { KnowledgeEntityList } from '../components/knowledge-map/KnowledgeEntityList';
import { KnowledgeGroupCards } from '../components/knowledge-map/KnowledgeGroupCards';
import { KnowledgeWorldMap } from '../components/knowledge-map/KnowledgeWorldMap';
import { getHistoricalEraLabel } from '../i18n/messages';
import { useLocale } from '../i18n/useLocale';
import { useGameStore } from '../store/useGameStore';
import type {
  GameMode,
  HistoricalEra,
  KnowledgeDimension,
  PracticeRegionFilter,
} from '../types/game';
import {
  buildEntityInspectionData,
  computeContinentSummaries,
  computeHistoricalEraSummaries,
  computeModeOverallSummary,
  getFilteredKnowledgeEntities,
  HISTORICAL_ERAS_ORDER,
  type KnowledgeMapSortBy,
  type KnowledgeMasteryLevel,
} from '../utils/knowledgeMapEngine';

export const KnowledgeMapPage: React.FC = () => {
  const { locale, t } = useLocale();
  const { knowledgeById } = useGameStore();

  const [mode, setMode] = useState<GameMode>('modern');
  const [regionOrEra, setRegionOrEra] = useState<PracticeRegionFilter>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | KnowledgeMasteryLevel>('all');
  const [dimensionFilter, setDimensionFilter] = useState<'all' | KnowledgeDimension>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<KnowledgeMapSortBy>('name');
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);

  const handleModeChange = (nextMode: GameMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setRegionOrEra('all');
    setSearchQuery('');
    setSelectedEntityId(null);
  };

  const overallSummary = useMemo(
    () => computeModeOverallSummary(mode, knowledgeById),
    [mode, knowledgeById]
  );

  const groupSummaries = useMemo(
    () =>
      mode === 'historical'
        ? computeHistoricalEraSummaries(knowledgeById, locale)
        : computeContinentSummaries(knowledgeById, locale),
    [mode, knowledgeById, locale]
  );

  const filteredEntities = useMemo(
    () =>
      getFilteredKnowledgeEntities(
        {
          mode,
          regionOrEra,
          level: levelFilter,
          dimension: dimensionFilter,
          searchQuery,
          sortBy,
        },
        knowledgeById,
        locale
      ),
    [
      mode,
      regionOrEra,
      levelFilter,
      dimensionFilter,
      searchQuery,
      sortBy,
      knowledgeById,
      locale,
    ]
  );

  const selectedInspection = useMemo(() => {
    if (!selectedEntityId) return null;
    return buildEntityInspectionData(
      selectedEntityId,
      mode,
      knowledgeById,
      locale
    );
  }, [selectedEntityId, mode, knowledgeById, locale]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Cabeçalho, Alternância de Modo e Resumo Global */}
      <section className="rounded-2xl border border-[#2a3852] bg-[#162032] p-5 shadow-xl sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7c3aed]/20 text-[#a78bfa]">
              <MapIcon className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-white sm:text-2xl">
                {t('map.title')}
              </h1>
              <p className="text-xs text-slate-400">
                {t('map.subtitle')}
              </p>
            </div>
          </div>

          {/* Alternador Mundo Atual / Modo Histórico */}
          <div
            role="tablist"
            aria-label={t('map.modeTabsAria')}
            className="inline-flex self-start rounded-xl border border-[#2a3852] bg-[#0f172a] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'modern'}
              onClick={() => handleModeChange('modern')}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                mode === 'modern'
                  ? 'bg-[#2563eb] text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Globe2 className="h-4 w-4" />
              <span>{t('map.modernCount')}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'historical'}
              onClick={() => handleModeChange('historical')}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                mode === 'historical'
                  ? 'bg-[#f59e0b] text-slate-950 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Crown className="h-4 w-4" />
              <span>{t('map.historicalCount')}</span>
            </button>
          </div>
        </div>

        {/* Seletor de Era Histórica quando no Modo Histórico */}
        {mode === 'historical' && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#2a3852] pt-4">
            <label
              htmlFor="era-selector"
              className="text-xs font-semibold text-slate-300"
            >
              {t('map.eraLabel')}
            </label>
            <select
              id="era-selector"
              aria-label={t('map.eraSelectAria')}
              value={regionOrEra}
              onChange={(e) =>
                setRegionOrEra(e.target.value as 'all' | HistoricalEra)
              }
              className="rounded-xl border border-[#2a3852] bg-[#0f172a] px-3 py-1.5 text-xs font-semibold text-white focus:border-[#f59e0b] focus:outline-none"
            >
              <option value="all">{t('map.allErasCount')}</option>
              {HISTORICAL_ERAS_ORDER.map((era) => (
                <option key={era} value={era}>
                  {getHistoricalEraLabel(era, locale)}
                </option>
              ))}
            </select>
            <span className="text-[11px] text-slate-400">
              {t('map.eraTip')}
            </span>
          </div>
        )}

        {/* Métricas Globais + Ação Rápida de Revisão */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3">
            <p className="text-[11px] font-semibold text-slate-400">
              {t('map.avgMastery')}
            </p>
            <p
              data-testid="overall-avg-mastery"
              className="mt-1 text-xl font-extrabold text-[#a78bfa] tabular-nums"
            >
              {overallSummary.avgMasteryPercent}%
            </p>
          </div>

          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3">
            <p className="text-[11px] font-semibold text-slate-400">
              {t('map.mastered')}
            </p>
            <p className="mt-1 text-xl font-extrabold text-[#84cc16] tabular-nums">
              {overallSummary.masteredCount}
              <span className="text-xs font-medium text-slate-500">
                /{overallSummary.totalCount}
              </span>
            </p>
          </div>

          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3">
            <p className="text-[11px] font-semibold text-slate-400">
              {t('map.inProgress')}
            </p>
            <p className="mt-1 text-xl font-extrabold text-blue-400 tabular-nums">
              {overallSummary.inProgressCount}
            </p>
          </div>

          <div className="rounded-xl border border-[#2a3852] bg-[#0f172a] p-3">
            <p className="text-[11px] font-semibold text-slate-400">
              {t('map.needsReview')}
            </p>
            <p
              data-testid="overall-needs-review"
              className="mt-1 flex items-center gap-1.5 text-xl font-extrabold text-[#f59e0b] tabular-nums"
            >
              {overallSummary.needsReviewCount}
              {overallSummary.needsReviewCount > 0 && (
                <AlertTriangle className="h-4 w-4 text-[#f59e0b]" />
              )}
            </p>
          </div>

          <div className="col-span-2 flex flex-col justify-center gap-2 sm:col-span-1">
            {overallSummary.needsReviewCount > 0 ? (
              <Link
                to={overallSummary.reviewAllUrl}
                data-testid="quick-review-link"
                className="flex h-full items-center justify-center gap-1.5 rounded-xl bg-[#f59e0b] px-3 py-2.5 text-center text-xs font-extrabold text-slate-950 shadow transition-colors hover:bg-[#fbbf24]"
              >
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>{t('map.reviewPendingBtn')}</span>
              </Link>
            ) : (
              <Link
                to={overallSummary.practiceAllUrl}
                data-testid="quick-practice-link"
                className="flex h-full items-center justify-center gap-1.5 rounded-xl bg-[#2563eb] px-3 py-2.5 text-center text-xs font-extrabold text-white shadow transition-colors hover:bg-[#1d4ed8]"
              >
                <BookOpenCheck className="h-4 w-4 shrink-0" />
                <span>{t('map.trainAllBtn')}</span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Mapa Interativo (Choropleth) */}
      <KnowledgeWorldMap
        mode={mode}
        entities={filteredEntities}
        selectedEntityId={selectedEntityId}
        activeDimension={dimensionFilter}
        onSelectEntity={setSelectedEntityId}
      />

      {/* Busca + Lista Sincronizada e Painel de Inspeção */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <KnowledgeEntityList
            mode={mode}
            entities={filteredEntities}
            selectedEntityId={selectedEntityId}
            searchQuery={searchQuery}
            levelFilter={levelFilter}
            dimensionFilter={dimensionFilter}
            sortBy={sortBy}
            onSearchChange={setSearchQuery}
            onLevelFilterChange={setLevelFilter}
            onDimensionFilterChange={setDimensionFilter}
            onSortChange={setSortBy}
            onSelectEntity={setSelectedEntityId}
          />
        </div>

        <div className="lg:col-span-5">
          <EntityInspectionPanel
            inspection={selectedInspection}
            onClose={() => setSelectedEntityId(null)}
          />
        </div>
      </div>

      {/* Cards de Progresso por Continente ou Era Histórica */}
      <KnowledgeGroupCards
        mode={mode}
        groups={groupSummaries}
        activeRegionOrEra={regionOrEra}
        onSelectRegionOrEra={setRegionOrEra}
      />
    </div>
  );
};
