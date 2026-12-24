import React, { useEffect, useRef, useState } from 'react';

export interface EmblemImageProps {
  src: string;
  altPt: string;
  descriptionPt?: string;
  fallbackColors?: [string, string];
  initials?: string;
  className?: string;
}

const DARK_MONOCHROME_EMBLEM_SLUGS = [
  'imperio-mauria',
  'reino-de-axum',
  'califado-abassida',
  'imperio-hitita',
  'dinastia-ming',
  'dinastia-qin',
  'imperio-chola',
  'imperio-ashanti',
  'imperio-marata',
  'sultanato-de-deli',
  'reino-de-ayutthaya',
] as const;

function isDarkMonochromeEmblem(src: string): boolean {
  return DARK_MONOCHROME_EMBLEM_SLUGS.some((slug) =>
    src.includes(`/${slug}.svg`)
  );
}

function getEmblemInitials(label: string, explicit?: string): string {
  if (explicit && explicit.trim()) return explicit.trim().slice(0, 3).toUpperCase();
  const clean = label
    .replace(/^(Império|República|Reino|Estado|União|Dinastia|Califado)\s+(do|da|de|dos|das)?\s*/i, '')
    .trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'CW';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export const EmblemImage: React.FC<EmblemImageProps> = ({
  src,
  altPt,
  descriptionPt,
  fallbackColors = ['#1e3a8a', '#f59e0b'],
  initials,
  className = '',
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [prevSrc, setPrevSrc] = useState(src);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(
    src ? 'loading' : 'error'
  );

  if (src !== prevSrc) {
    setPrevSrc(src);
    setStatus(src ? 'loading' : 'error');
  }

  useEffect(() => {
    if (!src) return;
    if (status === 'loading' && imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setStatus('loaded');
    }
  }, [src, status]);

  const monogram = getEmblemInitials(altPt, initials);
  const darkMonochrome = isDarkMonochromeEmblem(src);

  if (!src || status === 'error') {
    return (
      <div
        role="img"
        aria-label={`Emblema nacional de ${altPt}`}
        title={descriptionPt || `Emblema heráldico de ${altPt}`}
        className={`relative flex items-center justify-center overflow-hidden rounded-xl border border-[#2a3852] bg-[#162032] p-2 ${className}`}
      >
        <svg
          viewBox="0 0 200 220"
          className="h-full w-full max-h-full object-contain"
          aria-hidden="true"
        >
          <path
            d="M100 14 L172 38 L172 110 C172 158 140 190 100 206 C60 190 28 158 28 110 L28 38 Z"
            fill={fallbackColors[0]}
            stroke="#f59e0b"
            strokeWidth="5"
          />
          <path
            d="M100 22 L162 43 L162 108 C162 150 135 178 100 193 L100 22 Z"
            fill={fallbackColors[1]}
            fillOpacity="0.45"
          />
          <circle
            cx="100"
            cy="104"
            r="38"
            fill="#0b1120"
            fillOpacity="0.82"
            stroke="#f59e0b"
            strokeWidth="2.5"
          />
          <text
            x="100"
            y="114"
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="26"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          >
            {monogram}
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      title={descriptionPt}
      className={`relative flex items-center justify-center overflow-hidden rounded-xl border border-[#2a3852] ${
        darkMonochrome ? 'bg-slate-100/95 p-1.5' : 'bg-[#162032] p-2'
      } ${className}`}
    >
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-[#1e293b]"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={`Emblema nacional de ${altPt}`}
        loading="lazy"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`h-full w-full object-contain transition-opacity duration-200 ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
