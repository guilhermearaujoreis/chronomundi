import React, { useMemo } from 'react';
import {
  getEntitySilhouetteFeature,
  renderFeatureSvgPath,
  type GeoFeature,
} from '../../utils/atlas';
import type { ClickablePoint, GameMode } from '../../types/game';

export interface SilhouetteSVGProps {
  mode?: GameMode;
  entityId?: string;
  feature?: GeoFeature | null;
  width?: number;
  height?: number;
  padding?: number;
  fillColor?: string;
  strokeColor?: string;
  className?: string;
  ariaLabelPt?: string;
  clickablePoints?: ClickablePoint[];
  onPointClick?: (point: ClickablePoint, index: number) => void;
}

export const SilhouetteSVG: React.FC<SilhouetteSVGProps> = ({
  mode = 'modern',
  entityId,
  feature: explicitFeature,
  width = 300,
  height = 300,
  padding = 20,
  fillColor = '#ffffff',
  strokeColor = 'rgba(255,255,255,0.2)',
  className = '',
  ariaLabelPt = 'Silhueta geográfica do território',
  clickablePoints,
  onPointClick,
}) => {
  const resolvedFeature = useMemo(() => {
    if (explicitFeature) return explicitFeature;
    if (!entityId) return null;
    return getEntitySilhouetteFeature(mode, entityId);
  }, [explicitFeature, mode, entityId]);

  const rendered = useMemo(() => {
    if (!resolvedFeature) return null;
    const { pathD, projection } = renderFeatureSvgPath(
      resolvedFeature,
      width,
      height,
      padding
    );

    const projectedPoints = (clickablePoints ?? [])
      .map((point, index) => {
        const [lat, lng] = point.coords;
        const xy = projection([lng, lat]);
        if (!xy || !Number.isFinite(xy[0]) || !Number.isFinite(xy[1])) {
          return null;
        }
        return {
          point,
          index,
          x: xy[0],
          y: xy[1],
        };
      })
      .filter(
        (
          item
        ): item is {
          point: ClickablePoint;
          index: number;
          x: number;
          y: number;
        } => item !== null
      );

    return { pathD, projectedPoints };
  }, [resolvedFeature, width, height, padding, clickablePoints]);

  if (!rendered || !rendered.pathD) {
    return (
      <div
        role="img"
        aria-label="Silhueta indisponível"
        className={`flex items-center justify-center rounded-xl border border-[#2a3852] bg-[#162032]/60 text-xs text-slate-400 ${className}`}
        style={{ width, height }}
      >
        Silhueta indisponível
      </div>
    );
  }

  const getPointColors = (state?: ClickablePoint['state']) => {
    switch (state) {
      case 'correct':
        return {
          fill: '#22c55e',
          stroke: '#ecfccb',
          halo: 'rgba(132, 204, 22, 0.35)',
        };
      case 'wrong':
        return {
          fill: '#ef4444',
          stroke: '#fee2e2',
          halo: 'rgba(239, 68, 68, 0.32)',
        };
      case 'selected':
        return {
          fill: '#2563eb',
          stroke: '#ffffff',
          halo: 'rgba(59, 130, 246, 0.4)',
        };
      default:
        return {
          fill: '#4f5dff',
          stroke: '#e0e7ff',
          halo: 'rgba(79, 93, 255, 0.32)',
        };
    }
  };

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={ariaLabelPt}
      className={`select-none overflow-visible drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)] ${className}`}
    >
      <path
        d={rendered.pathD}
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={0.75}
        strokeLinejoin="round"
        fillRule="evenodd"
      />

      {rendered.projectedPoints.map(({ point, index, x, y }) => {
        const colors = getPointColors(point.state);
        const interactive = Boolean(onPointClick);
        const label =
          point.label ?? `Opção de localização ${index + 1}`;

        return (
          <g
            key={point.id}
            transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)})`}
            role={interactive ? 'button' : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={label}
            onClick={
              interactive
                ? (e) => {
                    e.stopPropagation();
                    onPointClick?.(point, index);
                  }
                : undefined
            }
            onKeyDown={
              interactive
                ? (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onPointClick?.(point, index);
                    }
                  }
                : undefined
            }
            className={
              interactive
                ? 'group cursor-pointer focus:outline-none'
                : undefined
            }
          >
            <g
              className={
                interactive
                  ? 'transition-transform duration-150 group-hover:scale-125 group-focus:scale-125'
                  : undefined
              }
            >
              <circle r={13} fill={colors.halo} />
              {interactive && (
                <circle
                  r={14.5}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  className="opacity-0 transition-opacity duration-150 group-focus-visible:opacity-100"
                />
              )}
              <circle
                r={8.5}
                fill={colors.fill}
                stroke={colors.stroke}
                strokeWidth={2}
              />
            </g>
          </g>
        );
      })}
    </svg>
  );
};
