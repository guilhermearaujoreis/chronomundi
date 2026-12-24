import React, { useMemo, useState } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import { useLocale } from '../../i18n/useLocale';
import {
  getCountryWorldAtlasFeature,
  getHistoricalFeature,
  type GeoFeature,
} from '../../utils/atlas';
import {
  getKnowledgeScaleColor,
  getMasteryLevelMeta,
  KNOWLEDGE_SCALE_HEX,
  MASTERY_LEVEL_META,
  type EntityMasterySummary,
  type KnowledgeMasteryLevel,
} from '../../utils/knowledgeMapEngine';
import type { GameMode, KnowledgeDimension } from '../../types/game';

export interface KnowledgeWorldMapProps {
  mode: GameMode;
  entities: EntityMasterySummary[];
  selectedEntityId: string | null;
  activeDimension: 'all' | KnowledgeDimension;
  onSelectEntity: (entityId: string) => void;
}

type MapColorMode = 'status' | 'scale';

interface MapFeatureEntry {
  entity: EntityMasterySummary;
  pathD: string;
  centroidXY: [number, number] | null;
  isTiny: boolean;
}

const SVG_WIDTH = 960;
const SVG_HEIGHT = 480;

const LEGEND_LEVELS: KnowledgeMasteryLevel[] = [
  'nao_explorado',
  'revisao_necessaria',
  'em_progresso',
  'dominado',
];

export const KnowledgeWorldMap: React.FC<KnowledgeWorldMapProps> = ({
  mode,
  entities,
  selectedEntityId,
  activeDimension,
  onSelectEntity,
}) => {
  const { locale, t } = useLocale();
  const [zoom, setZoom] = useState<number>(1);
  const [colorMode, setColorMode] = useState<MapColorMode>('status');
  const [hoveredEntity, setHoveredEntity] =
    useState<EntityMasterySummary | null>(null);

  const { featureEntries, graticulePath } = useMemo(() => {
    const projection = geoNaturalEarth1().fitExtent(
      [
        [14, 14],
        [SVG_WIDTH - 14, SVG_HEIGHT - 14],
      ],
      { type: 'Sphere' }
    );
    const pathGen = geoPath(projection);
    const graticule = pathGen(geoGraticule10()) ?? '';

    const entries: MapFeatureEntry[] = [];

    for (const entity of entities) {
      const feature: GeoFeature | null =
        mode === 'historical'
          ? getHistoricalFeature(entity.id)
          : getCountryWorldAtlasFeature(entity.id);

      const pathD = feature ? pathGen(feature) ?? '' : '';
      const bounds = feature ? pathGen.bounds(feature) : null;
      const areaPx =
        bounds &&
        Number.isFinite(bounds[0][0]) &&
        Number.isFinite(bounds[1][0])
          ? Math.abs((bounds[1][0] - bounds[0][0]) * (bounds[1][1] - bounds[0][1]))
          : 0;

      const [lat, lng] = entity.centroid;
      const projectedCentroid = projection([lng, lat]);
      const centroidXY: [number, number] | null =
        projectedCentroid &&
        Number.isFinite(projectedCentroid[0]) &&
        Number.isFinite(projectedCentroid[1])
          ? [projectedCentroid[0], projectedCentroid[1]]
          : null;

      entries.push({
        entity,
        pathD,
        centroidXY,
        isTiny: areaPx < 24 || !pathD,
      });
    }

    return { featureEntries: entries, graticulePath: graticule };
  }, [entities, mode]);

  const getFillColor = (entity: EntityMasterySummary): string => {
    if (colorMode === 'scale' || activeDimension !== 'all') {
      if (entity.level === 'revisao_necessaria' && colorMode === 'status') {
        return MASTERY_LEVEL_META.revisao_necessaria.fillHex;
      }
      return getKnowledgeScaleColor(entity.dimensionPercent);
    }
    return entity.levelMeta.fillHex;
  };

  const viewBox = useMemo(() => {
    const w = SVG_WIDTH / zoom;
    const h = SVG_HEIGHT / zoom;
    const x = (SVG_WIDTH - w) / 2;
    const y = (SVG_HEIGHT - h) / 2;
    return `${x} ${y} ${w} ${h}`;
  }, [zoom]);

  return (
    <div className="rounded-2xl border border-[#2a3852] bg-[#162032] p-4 shadow-xl sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-bold text-white sm:text-base">
            {mode === 'historical'
              ? t('map.worldTitleHistorical')
              : t('map.worldTitleModern')}
          </h2>
          <p className="text-xs text-slate-400">
            {t('map.worldSubtitle')}
          </p>
        </div>

        {/* Alternador de coloração: Status vs Escala % */}
        <div
          role="group"
          aria-label={t('map.colorModeAria')}
          className="inline-flex rounded-xl border border-[#2a3852] bg-[#0f172a] p-1 text-xs"
        >
          <button
            type="button"
            onClick={() => setColorMode('status')}
            className={`rounded-lg px-2.5 py-1 font-semibold transition-colors ${
              colorMode === 'status'
                ? 'bg-[#2563eb] text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {t('map.colorByStatus')}
          </button>
          <button
            type="button"
            onClick={() => setColorMode('scale')}
            className={`rounded-lg px-2.5 py-1 font-semibold transition-colors ${
              colorMode === 'scale'
                ? 'bg-[#7c3aed] text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {t('map.colorByScale')}
          </button>
        </div>
      </div>

      {/* Área do Mapa SVG */}
      <div className="relative overflow-hidden rounded-xl border border-[#2a3852] bg-[#0b1120]">
        {/* Controles de Zoom */}
        <div className="absolute right-3 top-3 z-10 flex flex-col gap-1">
          <button
            type="button"
            aria-label={t('map.zoomInAria')}
            onClick={() => setZoom((z) => Math.min(3, Number((z + 0.5).toFixed(1))))}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2a3852] bg-[#162032]/90 text-slate-200 shadow hover:bg-[#1e293b] hover:text-white"
          >
            <Plus className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={t('map.zoomOutAria')}
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2a3852] bg-[#162032]/90 text-slate-200 shadow hover:bg-[#1e293b] hover:text-white"
          >
            <Minus className="h-4 w-4" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              aria-label={t('map.zoomResetAria')}
              onClick={() => setZoom(1)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2a3852] bg-[#162032]/90 text-slate-200 shadow hover:bg-[#1e293b] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Tooltip flutuante */}
        {hoveredEntity && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute left-3 top-3 z-10 max-w-[240px] rounded-xl border border-[#2a3852] bg-[#0f172a]/95 px-3 py-2 text-xs shadow-xl backdrop-blur"
          >
            <p className="font-bold text-white">{hoveredEntity.namePt}</p>
            <p className="text-[11px] text-slate-400">
              {hoveredEntity.groupDisplayLabel}
            </p>
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <span
                className={`rounded-md border px-1.5 py-0.5 text-[10px] font-semibold ${hoveredEntity.levelMeta.badgeBgClass} ${hoveredEntity.levelMeta.textClass}`}
              >
                {hoveredEntity.levelMeta.labelPt}
              </span>
              <span className="font-extrabold text-white tabular-nums">
                {hoveredEntity.dimensionPercent}%
              </span>
            </div>
          </div>
        )}

        <svg
          viewBox={viewBox}
          role="img"
          aria-label={t('map.svgAria')}
          className="h-auto w-full select-none"
        >
          {/* Fundo oceânico e grade cartográfica */}
          <rect x="0" y="0" width={SVG_WIDTH} height={SVG_HEIGHT} fill="#0b1120" />
          <path
            d={graticulePath}
            fill="none"
            stroke="#1e293b"
            strokeWidth={0.6 / zoom}
            strokeOpacity={0.7}
          />

          {/* Polígonos dos territórios */}
          {featureEntries.map(({ entity, pathD }) => {
            if (!pathD) return null;
            const isSelected = entity.id === selectedEntityId;
            const isHovered = hoveredEntity?.id === entity.id;
            const fill = getFillColor(entity);

            return (
              <path
                key={entity.id}
                data-testid={`map-territory-${entity.id}`}
                d={pathD}
                fill={fill}
                fillOpacity={mode === 'historical' ? 0.72 : 0.92}
                stroke={
                  isSelected
                    ? '#ffffff'
                    : isHovered
                      ? '#a78bfa'
                      : entity.levelMeta.strokeHex
                }
                strokeWidth={(isSelected ? 2 : isHovered ? 1.4 : 0.65) / zoom}
                className="cursor-pointer transition-opacity duration-150 hover:opacity-100"
                onMouseEnter={() => setHoveredEntity(entity)}
                onMouseLeave={() =>
                  setHoveredEntity((prev) =>
                    prev?.id === entity.id ? null : prev
                  )
                }
                onClick={() => onSelectEntity(entity.id)}
              >
                <title>
                  {`${entity.namePt} (${entity.groupDisplayLabel}) — ${entity.dimensionPercent}% (${entity.levelMeta.labelPt})`}
                </title>
              </path>
            );
          })}

          {/* Marcadores clicáveis para microestados / territórios pequenos */}
          {featureEntries.map(({ entity, centroidXY, isTiny }) => {
            if (!isTiny || !centroidXY) return null;
            const isSelected = entity.id === selectedEntityId;
            const fill = getFillColor(entity);

            return (
              <circle
                key={`${entity.id}-dot`}
                data-testid={`map-dot-${entity.id}`}
                cx={centroidXY[0]}
                cy={centroidXY[1]}
                r={(isSelected ? 5 : 3.5) / zoom}
                fill={fill}
                stroke={isSelected ? '#ffffff' : entity.levelMeta.strokeHex}
                strokeWidth={(isSelected ? 1.6 : 0.9) / zoom}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredEntity(entity)}
                onMouseLeave={() =>
                  setHoveredEntity((prev) =>
                    prev?.id === entity.id ? null : prev
                  )
                }
                onClick={() => onSelectEntity(entity.id)}
              >
                <title>
                  {`${entity.namePt} (${entity.groupDisplayLabel}) — ${entity.dimensionPercent}% (${entity.levelMeta.labelPt})`}
                </title>
              </circle>
            );
          })}
        </svg>
      </div>

      {/* Legenda de Status + Escala Contínua */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          {LEGEND_LEVELS.map((lvl) => {
            const meta = getMasteryLevelMeta(lvl, locale);
            return (
              <div key={lvl} className="flex items-center gap-1.5 text-xs">
                <span
                  aria-hidden="true"
                  className="inline-block h-3 w-3 rounded-sm border"
                  style={{
                    backgroundColor: meta.fillHex,
                    borderColor: meta.strokeHex,
                  }}
                />
                <span className="text-slate-300">{meta.labelPt}</span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-medium text-slate-400 tabular-nums">
            0%
          </span>
          <div
            aria-label={t('map.scaleAria')}
            className="grid w-36 grid-cols-8 overflow-hidden rounded border border-[#2a3852]"
          >
            {KNOWLEDGE_SCALE_HEX.map((hex) => (
              <div
                key={hex}
                style={{ backgroundColor: hex }}
                className="h-2.5"
              />
            ))}
          </div>
          <span className="text-[11px] font-medium text-slate-400 tabular-nums">
            100%
          </span>
        </div>
      </div>
    </div>
  );
};
