import React, { useState } from 'react';
import { LESSON_COVERS } from '../assets/lessonCovers';
import { CoverKey } from '../utils/curriculum';

interface LessonThumbnailProps {
  coverKey: CoverKey;
  title: string;
  orderLabel: string;
  formula: string;
  className?: string;
}

export const LessonThumbnail: React.FC<LessonThumbnailProps> = ({
  coverKey,
  title,
  orderLabel,
  formula,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const src = LESSON_COVERS[coverKey];

  return (
    <div
      className={`relative overflow-hidden bg-slate-900 ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 p-4 text-center">
          <svg
            viewBox="0 0 64 64"
            fill="none"
            className="mb-2 h-10 w-10 text-emerald-400/80"
            aria-hidden="true"
          >
            <polygon
              points="32,6 54,19 54,45 32,58 10,45 10,19"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
          </svg>
          <span dir="ltr" className="font-mono-chem text-xs text-emerald-200/90">
            {formula}
          </span>
        </div>
      )}

      {/* Measured contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10"
      />

      {/* Quiet bottom overlay with tabular index & formula */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white">
        <span className="font-mono-chem text-xs font-semibold tracking-wider text-emerald-300 tabular-nums">
          #{orderLabel}
        </span>
        <span
          dir="ltr"
          className="font-mono-chem max-w-[78%] truncate text-[11px] font-medium text-slate-100/95"
        >
          {formula}
        </span>
      </div>
    </div>
  );
};
