import React from 'react';
import { Search, X } from 'lucide-react';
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
  return (
    <section
      aria-label="Busca e lista de territórios"
      className="flex flex-col rounded-2xl border border-[#2a3852] bg-[#162032] p-4 shadow-xl"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-white">
          Explorar Territórios
        </h2>
        <span className="rounded-full border border-[#2a3852] bg-[#0f172a] px-2.5 py-0.5 text-xs font-bold text-slate-300 tabular-nums">
          {entities.length}{' '}
          {mode === 'historical'
            ? entities.length === 1
              ? 'território'
              : 'territórios'
            : entities.length === 1
              ? 'país'
              : 'países'}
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
              ? 'Buscar território histórico...'
              : 'Buscar país por nome...'
          }
          aria-label="Buscar território no mapa"
          className="w-full rounded-xl border border-[#2a3852] bg-[#0f172a] py-2 pl-9 pr-8 text-sm text-white placeholder-slate-500 focus:border-[#2563eb] focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            aria-label="Limpar busca"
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
          aria-label="Filtrar por status de domínio"
          value={levelFilter}
          onChange={(e) =>
            onLevelFilterChange(e.target.value as 'all' | KnowledgeMasteryLevel)
          }
          className="rounded-xl border border-[#2a3852] bg-[#0f172a] px-2.5 py-1.5 text-xs font-medium text-slate-200 focus:border-[#2563eb] focus:outline-none"
        >
          <option value="all">Todos os status</option>
          <option value="nao_explorado">Não explorado</option>
          <option value="revisao_necessaria">Revisão necessária</option>
          <option value="em_progresso">Em progresso</option>
          <option value="dominado">Dominado</option>
        </select>

        <select
          aria-label="Filtrar por dimensão"
          value={dimensionFilter}
          onChange={(e) =>
            onDimensionFilterChange(
              e.target.value as 'all' | KnowledgeDimension
            )
          }
          className="rounded-xl border border-[#2a3852] bg-[#0f172a] px-2.5 py-1.5 text-xs font-medium text-slate-200 focus:border-[#2563eb] focus:outline-none"
        >
          <option value="all">Todas as dimensões</option>
          {KNOWLEDGE_DIMENSIONS_ORDER.map((dim) => (
            <option key={dim} value={dim}>
              {getDimensionLabelPt(dim, mode)}
            </option>
          ))}
        </select>

        <select
          aria-label="Ordenar territórios"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as KnowledgeMapSortBy)}
          className="rounded-xl border border-[#2a3852] bg-[#0f172a] px-2.5 py-1.5 text-xs font-medium text-slate-200 focus:border-[#2563eb] focus:outline-none"
        >
          <option value="name">Nome (A–Z)</option>
          <option value="review_first">Revisão primeiro</option>
          <option value="mastery_asc">Menor domínio</option>
          <option value="mastery_desc">Maior domínio</option>
        </select>
      </div>

      {/* Lista Sincronizada */}
      <div className="mt-3 max-h-[340px] space-y-1.5 overflow-y-auto pr-1">
        {entities.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#2a3852] bg-[#0f172a]/70 p-6 text-center text-xs text-slate-400">
            Nenhum território encontrado com os filtros selecionados.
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
                    {entity.groupLabel}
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
