import React from 'react';

interface ThemeMorphToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export const ThemeMorphToggle: React.FC<ThemeMorphToggleProps> = ({ isDark, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'}
      title={isDark ? 'الوضع الفاتح' : 'الوضع الداكن'}
      className="group inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300/90 bg-white px-3 text-xs font-semibold text-slate-800 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-emerald-700/50 hover:bg-slate-50 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-slate-700/90 dark:bg-[#151F28] dark:text-slate-100 dark:hover:border-emerald-500/50 dark:hover:bg-[#1B2834] whitespace-nowrap shrink-0"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        {isDark ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-[18px] w-[18px] text-amber-400 transition-transform duration-200 group-hover:rotate-45"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
            <path
              d="M12 2.5V5M12 19V21.5M4.93 4.93L6.7 6.7M17.3 17.3L19.07 19.07M2.5 12H5M19 12H21.5M4.93 19.07L6.7 17.3M17.3 6.7L19.07 4.93"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-[18px] w-[18px] text-emerald-700 transition-transform duration-200 group-hover:-rotate-12"
            aria-hidden="true"
          >
            <path
              d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span className="hidden sm:inline">{isDark ? 'الوضع الفاتح' : 'الوضع الداكن'}</span>
    </button>
  );
};
