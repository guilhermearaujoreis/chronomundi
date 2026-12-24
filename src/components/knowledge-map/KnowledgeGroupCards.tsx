import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, Crown, Globe2 } from 'lucide-react';
import { useLocale } from '../../i18n/useLocale';
import type { KnowledgeGroupSummary } from '../../utils/knowledgeMapEngine';
import type { GameMode, PracticeRegionFilter } from '../../types/game';

export interface KnowledgeGroupCardsProps {
  mode: GameMode;
  groups: KnowledgeGroupSummary[];
  activeRegionOrEra: PracticeRegionFilter;
  onSelectRegionOrEra: (value: PracticeRegionFilter) => void;
}

export const KnowledgeGroupCards: React.FC<KnowledgeGroupCardsProps> = ({
  mode,
  groups,
  activeRegionOrEra,
  onSelectRegionOrEra,
}) => {
  const { t } = useLocale();
  const isHistorical = mode === 'historical';

  return (
    <section
      aria-label={
        isHistorical
          ? t('map.groups.titleHistorical')
          : t('map.groups.titleModern')
      }
      className="rounded-2xl border border-[#2a3852] bg-[#162032] p-4 shadow-xl sm:p-5"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {isHistorical ? (
            <Crown className="h-5 w-5 text-[#f59e0b]" />
          ) : (
            <Globe2 className="h-5 w-5 text-[#a78bfa]" />
          )}
          <h2 className="text-base font-bold text-white">
            {isHistorical
              ? t('map.groups.titleHistorical')
              : t('map.groups.titleModern')}
          </h2>
        </div>

        {activeRegionOrEra !== 'all' && (
          <button
            type="button"
            onClick={() => onSelectRegionOrEra('all')}
            className="rounded-lg border border-[#2a3852] bg-[#0f172a] px-2.5 py-1 text-xs font-semibold text-slate-300 hover:bg-[#1e293b] hover:text-white"
          >
            {isHistorical
              ? t('map.groups.showAllEras')
              : t('map.groups.showAllContinents')}
          </button>
        )}
      </div>

      <div
        className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${
          isHistorical ? 'lg:grid-cols-5' : 'lg:grid-cols-3'
        }`}
      >
        {groups.map((group) => {
          const isSelected = activeRegionOrEra === group.groupKey;
          const accentColor = isHistorical ? '#f59e0b' : '#7c3aed';
          const radius = 26;
          const circumference = 2 * Math.PI * radius;
          const dashOffset =
            circumference - (group.avgMasteryPercent / 100) * circumference;

          return (
            <div
              key={group.groupKey}
              className={`flex flex-col justify-between rounded-xl border p-3.5 transition-colors ${
                isSelected
                  ? 'border-[#7c3aed] bg-[#1e293b] shadow-lg shadow-purple-950/30'
                  : 'border-[#2a3852] bg-[#0f172a] hover:border-[#3b4f73]'
              }`}
            >
              <button
                type="button"
                onClick={() =>
                  onSelectRegionOrEra(isSelected ? 'all' : group.groupKey)
                }
                className="flex w-full items-center gap-3 text-left focus:outline-none"
              >
                {/* Anel de Domínio */}
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                  <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
                    <circle
                      cx="32"
                      cy="32"
                      r={radius}
                      fill="#162032"
                      stroke="#2a3852"
                      strokeWidth="5.5"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r={radius}
                      fill="none"
                      stroke={accentColor}
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                    />
                  </svg>
                  <span
                    className={`absolute tabular-nums text-xs font-extrabold ${
                      isHistorical ? 'text-[#f59e0b]' : 'text-[#a78bfa]'
                    }`}
                  >
                    {group.avgMasteryPercent}%
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-white">
                    {group.groupDisplayLabel}
                  </p>
                  <p className="mt-0.5 tabular-nums text-xs text-slate-400">
                    {t('map.groups.masteredCount', {
                      mastered: group.masteredCount,
                      total: group.totalCount,
                    })}
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px] tabular-nums">
                    <span className="text-emerald-300">
                      {t('map.groups.exploredCount', {
                        count: group.exploredCount,
                      })}
                    </span>
                    {group.needsReviewCount > 0 && (
                      <span className="text-amber-300">
                        {t('map.groups.toReviewCount', {
                          count: group.needsReviewCount,
                        })}
                      </span>
                    )}
                  </div>
                </div>
              </button>

              {/* Barra de Progresso + Atalho Direto para /treino */}
              <div className="mt-3 space-y-2">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1e293b]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${group.avgMasteryPercent}%`,
                      backgroundColor: accentColor,
                    }}
                  />
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <Link
                    to={group.practiceUrl}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#1e3a8a]/70 px-2.5 py-1 text-[11px] font-semibold text-blue-100 transition-colors hover:bg-[#2563eb]"
                  >
                    <BookOpenCheck className="h-3.5 w-3.5" />
                    <span>{t('map.groups.trainRegion')}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>

                  {group.needsReviewCount > 0 && (
                    <Link
                      to={group.reviewPracticeUrl}
                      className="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-950/60 px-2 py-1 text-[11px] font-semibold text-amber-200 transition-colors hover:bg-amber-900/70"
                    >
                      <span>{t('map.groups.review')}</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
