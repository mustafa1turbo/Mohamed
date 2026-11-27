import React from 'react';

export const BenzeneCrestIcon: React.FC<{ className?: string }> = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <polygon
      points="18,3 30.5,10.2 30.5,25.8 18,33 5.5,25.8 5.5,10.2"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <circle cx="18" cy="18" r="6.2" stroke="currentColor" strokeWidth="1.7" />
    <circle cx="18" cy="3" r="1.7" fill="currentColor" />
    <circle cx="30.5" cy="25.8" r="1.7" fill="currentColor" />
    <circle cx="5.5" cy="25.8" r="1.7" fill="currentColor" />
  </svg>
);

export const MolecularBondDivider: React.FC<{ className?: string }> = ({ className = 'h-4 w-16' }) => (
  <svg viewBox="0 0 80 18" fill="none" className={className} aria-hidden="true">
    <circle cx="8" cy="9" r="3.2" stroke="currentColor" strokeWidth="1.6" />
    <line x1="11.5" y1="9" x2="36" y2="9" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="40" cy="9" r="3.8" fill="currentColor" />
    <line x1="44" y1="7.2" x2="68.5" y2="7.2" stroke="currentColor" strokeWidth="1.4" />
    <line x1="44" y1="10.8" x2="68.5" y2="10.8" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="72" cy="9" r="3.2" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

export const LaboratoryFlaskMark: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M9.5 3H14.5M10.5 3V8.2L5.6 16.9C4.9 18.1 5.8 19.6 7.2 19.6H16.8C18.2 19.6 19.1 18.1 18.4 16.9L13.5 8.2V3"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.5 14.5H16.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="10.5" cy="17" r="0.9" fill="currentColor" />
    <circle cx="13.8" cy="16.5" r="0.7" fill="currentColor" />
  </svg>
);
