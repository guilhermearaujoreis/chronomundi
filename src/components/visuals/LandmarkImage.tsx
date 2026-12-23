import React, { useEffect, useId, useRef, useState } from 'react';

export interface LandmarkImageProps {
  src: string;
  landmarkNamePt: string;
  entityNamePt?: string;
  descriptionPt?: string;
  fallbackColors?: [string, string];
  className?: string;
}

export const LandmarkImage: React.FC<LandmarkImageProps> = ({
  src,
  landmarkNamePt,
  entityNamePt,
  descriptionPt,
  fallbackColors = ['#1e3a8a', '#f59e0b'],
  className = '',
}) => {
  const skyGradId = useId();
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

  const altText = entityNamePt
    ? `${landmarkNamePt} (${entityNamePt})`
    : landmarkNamePt;

  if (!src || status === 'error') {
    return (
      <div
        role="img"
        aria-label={altText}
        title={descriptionPt || landmarkNamePt}
        className={`relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#2a3852] bg-[#162032] ${className}`}
      >
        <svg
          viewBox="0 0 400 260"
          className="h-full w-full object-cover"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={skyGradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="60%" stopColor="#162032" />
              <stop offset="100%" stopColor={fallbackColors[0]} stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill={`url(#${skyGradId})`} />
          <circle
            cx="312"
            cy="64"
            r="26"
            fill={fallbackColors[1]}
            fillOpacity="0.82"
          />
          <polygon
            points="0,210 95,120 185,185 275,98 400,205 400,260 0,260"
            fill="#1e293b"
          />
          <g fill="#e2e8f0" fillOpacity="0.9">
            <rect x="136" y="138" width="128" height="8" rx="2" />
            <polygon points="132,138 200,104 268,138" />
            <rect x="150" y="146" width="10" height="44" />
            <rect x="180" y="146" width="10" height="44" />
            <rect x="210" y="146" width="10" height="44" />
            <rect x="240" y="146" width="10" height="44" />
            <rect x="128" y="190" width="144" height="10" rx="2" />
          </g>
        </svg>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1120] via-[#0b1120]/85 to-transparent px-3 py-2.5">
          <p className="line-clamp-1 text-xs font-semibold text-slate-100">
            {landmarkNamePt}
          </p>
          {descriptionPt && (
            <p className="line-clamp-1 text-[11px] text-slate-400">
              {descriptionPt}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      title={descriptionPt || landmarkNamePt}
      className={`relative overflow-hidden rounded-xl border border-[#2a3852] bg-[#162032] ${className}`}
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
        alt={altText}
        loading="lazy"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`h-full w-full object-cover transition-opacity duration-200 ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
