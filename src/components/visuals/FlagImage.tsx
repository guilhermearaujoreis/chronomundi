import React, { useEffect, useRef, useState } from 'react';

export interface FlagImageProps {
  src: string;
  altPt: string;
  fallbackColors?: [string, string];
  initials?: string;
  className?: string;
}

const DARK_MONOCHROME_FLAG_SLUGS = [
  'imperio-hitita',
  'imperio-chola',
  'dinastia-qin',
] as const;

function isDarkMonochromeFlag(src: string): boolean {
  return DARK_MONOCHROME_FLAG_SLUGS.some((slug) =>
    src.includes(`/${slug}.svg`)
  );
}

function getInitials(label: string, explicit?: string): string {
  if (explicit && explicit.trim()) return explicit.trim().slice(0, 3).toUpperCase();
  const words = label
    .replace(/^(Império|República|Reino|Estado|União|Dinastia|Califado|Confederação)\s+(do|da|de|dos|das)?\s*/i, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'CW';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export const FlagImage: React.FC<FlagImageProps> = ({
  src,
  altPt,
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

  const badgeText = getInitials(altPt, initials);
  const darkMonochrome = isDarkMonochromeFlag(src);

  if (!src || status === 'error') {
    return (
      <div
        role="img"
        aria-label={`Bandeira de ${altPt}`}
        className={`relative overflow-hidden rounded-lg border border-[#2a3852] bg-[#162032] ${className}`}
      >
        <svg
          viewBox="0 0 300 200"
          className="h-full w-full object-cover"
          aria-hidden="true"
        >
          <rect x="0" y="0" width="300" height="100" fill={fallbackColors[0]} />
          <rect x="0" y="100" width="300" height="100" fill={fallbackColors[1]} />
          <circle
            cx="150"
            cy="100"
            r="44"
            fill="#0b1120"
            fillOpacity="0.82"
            stroke="#f8fafc"
            strokeWidth="3"
          />
          <text
            x="150"
            y="110"
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="28"
            fontWeight="700"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          >
            {badgeText}
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-[#2a3852] ring-1 ring-white/15 ${
        darkMonochrome ? 'bg-slate-100/95 p-1' : 'bg-[#0f172a]'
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
        alt={`Bandeira de ${altPt}`}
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
