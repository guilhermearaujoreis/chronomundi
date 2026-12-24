import React from 'react';
import { Search, X } from 'lucide-react';
import { useLocale } from '../../i18n/useLocale';
import {
  getDimensionLabelPt,
  KNOWLEDGE_DIMENSIONS_ORDER,
  type EntityMasterySummary,
  type KnowledgeMapSortBy,
  type KnowledgeMasteryLevel,
} from '../../utils/knowledgeMapEngine';
import type { GameMode, KnowledgeDimension } from '../../types/game';

export interface KnowledgeEntityListProps {
  mode: GameMode;
  entities: EntityMasterySummary[];
  selectedEntityId: string | null;
  searchQuery: string;
  levelFilter: 'all' | KnowledgeMasteryLevel;
  dimensionFilter: 'all' | KnowledgeDimension;
  sortBy: KnowledgeMapSortBy;
  onSearchChange: (value: string) => void;
  onLevelFilterChange: (value: 'all' | KnowledgeMasteryLevel) => void;
  onDimensionFilterChange: (value: 'all' | KnowledgeDimension) => void;
  onSortChange: (value: KnowledgeMapSortBy) => void;
  onSelectEntity: (entityId: string) => void;
}

export const KnowledgeEntityList: React.FC<KnowledgeEntityListProps> = ({
  mode,
  entities,
  selectedEntityId,
  searchQuery,
  levelFilter,
  dimensionFilter,
  sortBy,
  onSearchChange,
  onLevelFilterChange,
  onDimensionFilterChange,
  onSortChange,
  onSelectEntity,
}) => {
  const { locale, t } = useLocale();

  const countLabel =
    mode === 'historical'
      ? entities.length === 1
        ? t('map.countTerritorySingular')
        : t('map.countTerritoryPlural')
      : entities.length === 1
        ? t('map.countCountrySingular')
        : t('map.countCountryPlural');

  return (
    <section
      aria-label={t('map.listAria')}
      className="flex flex-col rounded-2xl border border-[#2a3852] bg-[#162032] p-4 shadow-xl"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-white">
          {t('map.exploreTitle')}
        </h2>
        <span className="rounded-full border border-[#2a3852] bg-[#0f172a] px-2.5 py-0.5 text-xs font-bold text-slate-300 tabular-nums">
          {entities.length} {countLabel}
        </span>
      </div>

      {/* Campo de Busca */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={
            mode === 'historical'
              ? t('map.searchPlaceholderHistorical')
              : t('map.searchPlaceholderModern')
          }
          aria-label={t('map.searchInputAria')}
          className="w-full rounded-xl border border-[#2a3852] bg-[#0f172a] py-2 pl-9 pr-8 text-sm text-white placeholder-slate-500 focus:border-[#2563eb] focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            aria-label={t('common.clearSearch')}
            onClick={() => onSearchChange('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Filtros: Status, Dimensão e Ordenação */}
      <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <select
          aria-label={t('map.filterStatusAria')}
          value={levelFilter}
          onChange={(e) =>
            onLevelFilterChange(e.target.value as 'all' | KnowledgeMasteryLevel)
          }
          className="rounded-xl border border-[#2a3852] bg-[#0f172a] px-2.5 py-1.5 text-xs font-medium text-slate-200 focus:border-[#2563eb] focus:outline-none"
        >
          <option value="all">{t('map.filterAllStatus')}</option>
          <option value="nao_explorado">{t('map.status.nao_explorado')}</option>
          <option value="revisao_necessaria">
            {t('map.status.revisao_necessaria')}
          </option>
          <option value="em_progresso">{t('map.status.em_progresso')}</option>
          <option value="dominado">{t('map.status.dominado')}</option>
        </select>

        <select
          aria-label={t('map.filterDimAria')}
          value={dimensionFilter}
          onChange={(e) =>
            onDimensionFilterChange(
              e.target.value as 'all' | KnowledgeDimension
            )
          }
          className="rounded-xl border border-[#2a3852] bg-[#0f172a] px-2.5 py-1.5 text-xs font-medium text-slate-200 focus:border-[#2563eb] focus:outline-none"
        >
          <option value="all">{t('map.filterAllDims')}</option>
          {KNOWLEDGE_DIMENSIONS_ORDER.map((dim) => (
            <option key={dim} value={dim}>
              {getDimensionLabelPt(dim, mode, locale)}
            </option>
          ))}
        </select>

        <select
          aria-label={t('map.sortAria')}
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as KnowledgeMapSortBy)}
          className="rounded-xl border border-[#2a3852] bg-[#0f172a] px-2.5 py-1.5 text-xs font-medium text-slate-200 focus:border-[#2563eb] focus:outline-none"
        >
          <option value="name">{t('map.sort.name')}</option>
          <option value="review_first">{t('map.sort.review_first')}</option>
          <option value="mastery_asc">{t('map.sort.mastery_asc')}</option>
          <option value="mastery_desc">{t('map.sort.mastery_desc')}</option>
        </select>
      </div>

      {/* Lista Sincronizada */}
      <div className="mt-3 max-h-[340px] space-y-1.5 overflow-y-auto pr-1">
        {entities.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#2a3852] bg-[#0f172a]/70 p-6 text-center text-xs text-slate-400">
            {t('map.listEmpty')}
          </div>
        ) : (
          entities.map((entity) => {
            const isSelected = entity.id === selectedEntityId;
            return (
              <button
                key={entity.id}
                type="button"
                data-testid={`entity-list-item-${entity.id}`}
                onClick={() => onSelectEntity(entity.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-colors ${
                  isSelected
                    ? 'border-[#7c3aed] bg-[#7c3aed]/20 text-white'
                    : 'border-[#2a3852] bg-[#0f172a] text-slate-200 hover:bg-[#1e293b]'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">
                    {entity.namePt}
                  </p>
                  <p className="truncate text-[11px] text-slate-400">
                    {entity.groupDisplayLabel}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span
                    className={`rounded-md border px-1.5 py-0.5 text-[10px] font-semibold ${entity.levelMeta.badgeBgClass} ${entity.levelMeta.textClass}`}
                  >
                    {entity.levelMeta.shortLabelPt}
                  </span>
                  <span className="w-9 text-right text-xs font-extrabold text-white tabular-nums">
                    {entity.dimensionPercent}%
                  </span>
                </div>
              </button>
            );
          })
        )}
      </div>
    </section>
  );
};
