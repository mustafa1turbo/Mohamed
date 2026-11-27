import React from 'react';

interface PrecisionCloseButtonProps {
  onClick: () => void;
  label?: string;
  className?: string;
}

export const PrecisionCloseButton: React.FC<PrecisionCloseButtonProps> = ({
  onClick,
  label = 'إغلاق',
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`group relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 ring-1 ring-slate-200/90 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-slate-900 hover:text-white hover:ring-slate-900 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:bg-slate-800/90 dark:text-slate-200 dark:ring-slate-700/80 dark:hover:bg-emerald-600 dark:hover:text-white dark:hover:ring-emerald-500 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-[18px] w-[18px] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-90"
        aria-hidden="true"
      >
        <path
          d="M7 7L17 17M17 7L7 17"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
};
