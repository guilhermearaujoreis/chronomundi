import React from 'react';
import { useLocale } from '../../i18n/useLocale';
import type { GameMode } from '../../types/game';
import type { SubjectDisplayValue } from '../../utils/practiceEngine';
import { EmblemImage } from '../visuals/EmblemImage';
import { FlagImage } from '../visuals/FlagImage';
import { SilhouetteSVG } from '../visuals/SilhouetteSVG';

export interface PracticeSubjectCardProps {
  entityId: string;
  mode: GameMode;
  display: SubjectDisplayValue;
  fallbackColors?: [string, string];
  size?: 'sm' | 'md' | 'lg';
}

export const PracticeSubjectCard: React.FC<PracticeSubjectCardProps> = ({
  entityId,
  mode,
  display,
  fallbackColors,
  size = 'md',
}) => {
  const { t } = useLocale();
  if (display.kind === 'silhouette') {
    const dim = size === 'lg' ? 160 : size === 'sm' ? 88 : 112;
    return (
      <div className="flex items-center justify-center">
        <SilhouetteSVG
          mode={mode}
          entityId={entityId}
          width={dim}
          height={dim}
          padding={10}
          className={size === 'lg' ? 'h-40 w-40' : size === 'sm' ? 'h-20 w-20' : 'h-24 w-24 sm:h-28 sm:w-28'}
          ariaLabelPt={t('practice.card.silhouetteAria')}
        />
      </div>
    );
  }

  if (display.kind === 'flag') {
    const sizeClass =
      size === 'lg'
        ? 'h-32 w-48'
        : size === 'sm'
          ? 'h-14 w-22'
          : 'h-20 w-32';
    return (
      <FlagImage
        src={display.assetUrl ?? ''}
        altPt={display.text}
        fallbackColors={fallbackColors}
        className={`mx-auto ${sizeClass}`}
      />
    );
  }

  if (display.kind === 'emblem') {
    const sizeClass =
      size === 'lg'
        ? 'h-32 w-32'
        : size === 'sm'
          ? 'h-16 w-16'
          : 'h-24 w-24';
    return (
      <EmblemImage
        src={display.assetUrl ?? ''}
        altPt={display.text}
        fallbackColors={fallbackColors}
        className={`mx-auto ${sizeClass}`}
      />
    );
  }

  return (
    <span
      className={`block text-center font-bold leading-snug text-slate-100 tabular-nums ${
        size === 'lg' ? 'text-xl sm:text-2xl' : 'text-sm sm:text-base'
      }`}
    >
      {display.text}
    </span>
  );
};
