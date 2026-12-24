import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  BookOpenCheck,
  Layers,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import { COUNTRY_BY_ID, HISTORICAL_BY_ID } from '../../data';
import { getLocalizedEntity } from '../../i18n/localizeEntity';
import { getRegionOrEraLabel } from '../../i18n/messages';
import { useLocale } from '../../i18n/useLocale';
import {
  buildPracticeDeepLink,
  getDimensionLabelPt,
  type EntityInspectionData,
} from '../../utils/knowledgeMapEngine';
import { EmblemImage } from '../visuals/EmblemImage';
import { FlagImage } from '../visuals/FlagImage';
import { SilhouetteSVG } from '../visuals/SilhouetteSVG';

export interface EntityInspectionPanelProps {
  inspection: EntityInspectionData | null;
  onClose: () => void;
}

export const EntityInspectionPanel: React.FC<EntityInspectionPanelProps> = ({
  inspection,
  onClose,
}) => {
  const { locale, t } = useLocale();

  if (!inspection) {
    return (
      <aside
        aria-label={t('map.inspect.emptyAria')}
        className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#2a3852] bg-[#162032]/70 p-6 text-center"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7c3aed]/15 text-[#a78bfa]">
          <MapPin className="h-6 w-6" />
        </div>
        <h3 className="mt-3 text-sm font-bold text-white">
          {t('map.inspect.emptyTitle')}
        </h3>
        <p className="mt-1 max-w-xs text-xs text-slate-400">
          {t('map.inspect.emptyDesc')}
        </p>
      </aside>
    );
  }

  const rawEntity =
    inspection.mode === 'historical'
      ? HISTORICAL_BY_ID.get(inspection.id)
      : COUNTRY_BY_ID.get(inspection.id);
  const localizedEntity = rawEntity
    ? getLocalizedEntity(rawEntity, inspection.mode, locale)
    : undefined;

  const flagSrc =
    inspection.mode === 'historical'
      ? HISTORICAL_BY_ID.get(inspection.id)?.flagPath ?? ''
      : COUNTRY_BY_ID.get(inspection.id)?.flagUrl ?? '';

  const emblemSrc =
    inspection.mode === 'historical'
      ? HISTORICAL_BY_ID.get(inspection.id)?.emblemPath ?? ''
      : COUNTRY_BY_ID.get(inspection.id)?.emblemUrl ?? '';

  const fallbackColors = rawEntity?.fallbackColors ?? ['#1e3a8a', '#f59e0b'];
  const emblemDescription = localizedEntity?.emblemDescription;

  const flashcardsWeakestUrl = buildPracticeDeepLink({
    mode: inspection.mode,
    region: inspection.regionOrEra,
    personalized: true,
    tab: 'flashcards',
    focusDimension: inspection.weakestDimension,
  });

  const weakestLabel = getDimensionLabelPt(
    inspection.weakestDimension,
    inspection.mode,
    locale
  );
  const regionDisplay = getRegionOrEraLabel(
    inspection.regionOrEra,
    inspection.mode,
    locale
  );

  return (
    <aside
      aria-label={t('map.inspect.detailsAria', { name: inspection.namePt })}
      data-testid="entity-inspection-panel"
      className="rounded-2xl border border-[#2a3852] bg-[#162032] p-5 shadow-xl"
    >
      {/* Cabeçalho da entidade */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-extrabold text-white">
              {inspection.namePt}
            </h3>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${inspection.levelMeta.badgeBgClass} ${inspection.levelMeta.textClass}`}
            >
              {inspection.levelMeta.labelPt}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-400">
            {inspection.subtitlePt}
          </p>
        </div>

        <button
          type="button"
          aria-label={t('map.inspect.closeAria')}
          onClick={onClose}
          className="rounded-lg border border-[#2a3852] bg-[#0f172a] p-1.5 text-slate-400 hover:bg-[#1e293b] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Resumo de Domínio Geral */}
      <div className="mt-4 flex items-center justify-between rounded-xl border border-[#2a3852] bg-[#0f172a] px-4 py-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            {t('map.inspect.overallMastery')}
          </p>
          <p className="text-2xl font-extrabold text-white tabular-nums">
            {inspection.masteryPercent}%
          </p>
        </div>

        {inspection.needsReview && (
          <div className="flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-950/60 px-2.5 py-1.5 text-xs font-semibold text-amber-200">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
            <span>{t('map.inspect.reviewPriority')}</span>
          </div>
        )}
      </div>

      {/* Visuais: Silhueta, Bandeira e Emblema */}
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#2a3852] bg-[#0f172a] p-2">
          <SilhouetteSVG
            mode={inspection.mode}
            entityId={inspection.id}
            width={92}
            height={76}
            padding={8}
            fillColor="#e2e8f0"
          />
          <span className="mt-1 text-[10px] font-semibold text-slate-400">
            {t('map.inspect.silhouette')}
          </span>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-[#2a3852] bg-[#0f172a] p-2">
          <FlagImage
            src={flagSrc}
            altPt={inspection.namePt}
            fallbackColors={fallbackColors}
            className="h-[76px] w-full"
          />
          <span className="mt-1 text-[10px] font-semibold text-slate-400">
            {t('map.inspect.flag')}
          </span>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-[#2a3852] bg-[#0f172a] p-2">
          <EmblemImage
            src={emblemSrc}
            altPt={inspection.namePt}
            descriptionPt={emblemDescription}
            fallbackColors={fallbackColors}
            className="h-[76px] w-full"
          />
          <span className="mt-1 text-[10px] font-semibold text-slate-400">
            {t('map.inspect.emblem')}
          </span>
        </div>
      </div>

      {/* 6 Dimensões de Conhecimento */}
      <div className="mt-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wide text-slate-300">
            {t('map.inspect.sixDimensions')}
          </h4>
          <span className="text-[11px] text-amber-300">
            {t('map.inspect.suggestedFocus', { label: weakestLabel })}
          </span>
        </div>

        <div className="space-y-2">
          {inspection.dimensions.map((dim) => (
            <div key={dim.dimension} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-200">
                  {dim.labelPt}
                </span>
                <span className="font-bold text-white tabular-nums">
                  {dim.score}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#0f172a]">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${dim.score}%`,
                    backgroundColor:
                      dim.score >= 75
                        ? '#22c55e'
                        : dim.score > 0
                          ? '#2563eb'
                          : '#334155',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Botões de ação direta para /treino */}
      <div className="mt-5 flex flex-col gap-2">
        <Link
          to={inspection.practiceWeakestUrl}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#1d4ed8]"
        >
          <Sparkles className="h-4 w-4" />
          <span>{t('map.inspect.reviewPairs', { label: weakestLabel })}</span>
        </Link>

        <div className="grid grid-cols-2 gap-2">
          <Link
            to={flashcardsWeakestUrl}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-[#7c3aed]/50 bg-[#7c3aed]/20 px-3 py-2 text-xs font-semibold text-purple-200 transition-colors hover:bg-[#7c3aed]/35"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{t('map.inspect.flashcardsReview')}</span>
          </Link>

          <Link
            to={inspection.practiceRegionUrl}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-[#2a3852] bg-[#0f172a] px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-[#1e293b]"
          >
            <BookOpenCheck className="h-3.5 w-3.5" />
            <span>{t('map.inspect.trainRegion', { region: regionDisplay })}</span>
          </Link>
        </div>
      </div>
    </aside>
  );
};
