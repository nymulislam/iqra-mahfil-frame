'use client';

import React from 'react';

type FlagSize = 'sm' | 'md';

const SIZE_CLASS: Record<FlagSize, string> = {
  sm: 'w-5 h-3.5 rounded-[3px]',
  md: 'w-8 h-[22px] rounded-[5px]',
};

function renderFlagSvg(code: string): React.ReactNode | null {
  switch (code) {
    case 'BD':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#006A4E" />
          <circle cx="12.5" cy="10" r="6" fill="#F42A41" />
        </svg>
      );
    case 'SA':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#006C35" />
          <path
            d="M7 6.5h14M8.5 9.2h11M10 11.8h8"
            stroke="#fff"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.92"
          />
          <path
            d="M7.5 14.5h11.5l1.5-1.1"
            stroke="#fff"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case 'US':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#fff" />
          {[0, 3.08, 6.16, 9.24, 12.32, 15.4, 18.48].map((y, idx) => (
            <rect key={idx} y={y} width="28" height="1.54" fill="#B22234" />
          ))}
          <rect width="12.5" height="10.8" fill="#3C3B6E" />
          <g fill="#fff">
            <circle cx="2.6" cy="2.3" r="0.65" />
            <circle cx="6.2" cy="2.3" r="0.65" />
            <circle cx="9.8" cy="2.3" r="0.65" />
            <circle cx="4.4" cy="4.4" r="0.65" />
            <circle cx="8" cy="4.4" r="0.65" />
            <circle cx="2.6" cy="6.5" r="0.65" />
            <circle cx="6.2" cy="6.5" r="0.65" />
            <circle cx="9.8" cy="6.5" r="0.65" />
            <circle cx="4.4" cy="8.6" r="0.65" />
            <circle cx="8" cy="8.6" r="0.65" />
          </g>
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#012169" />
          <path d="M0 0l28 20M28 0L0 20" stroke="#fff" strokeWidth="3.6" />
          <path d="M0 0l28 20M28 0L0 20" stroke="#C8102E" strokeWidth="1.6" />
          <path d="M14 0v20M0 10h28" stroke="#fff" strokeWidth="5.4" />
          <path d="M14 0v20M0 10h28" stroke="#C8102E" strokeWidth="3.2" />
        </svg>
      );
    case 'AE':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="6.67" fill="#00732F" />
          <rect y="6.67" width="28" height="6.67" fill="#fff" />
          <rect y="13.34" width="28" height="6.66" fill="#000" />
          <rect width="7.2" height="20" fill="#FF0000" />
        </svg>
      );
    case 'MY':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#fff" />
          {[0, 2.86, 5.72, 8.58, 11.44, 14.3, 17.16].map((y, idx) => (
            <rect key={idx} y={y} width="28" height="1.43" fill="#CC0001" />
          ))}
          <rect width="13.5" height="11.44" fill="#010066" />
          <circle cx="5.4" cy="5.7" r="3" fill="#FFCC00" />
          <circle cx="6.5" cy="5.7" r="2.4" fill="#010066" />
          <circle cx="9.2" cy="5.7" r="1.4" fill="#FFCC00" />
        </svg>
      );
    case 'SG':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="10" fill="#EF3340" />
          <rect y="10" width="28" height="10" fill="#fff" />
          <circle cx="6.2" cy="5" r="3" fill="#fff" />
          <circle cx="7.3" cy="5" r="2.5" fill="#EF3340" />
          <circle cx="8.6" cy="3.6" r="0.55" fill="#fff" />
          <circle cx="9.8" cy="4.7" r="0.55" fill="#fff" />
          <circle cx="9.3" cy="6.2" r="0.55" fill="#fff" />
          <circle cx="7.8" cy="6.2" r="0.55" fill="#fff" />
          <circle cx="7.5" cy="4.7" r="0.55" fill="#fff" />
        </svg>
      );
    case 'QA':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#8D1B3D" />
          <polygon points="0,0 8,0 10.5,1.25 8,2.5 10.5,3.75 8,5 10.5,6.25 8,7.5 10.5,8.75 8,10 10.5,11.25 8,12.5 10.5,13.75 8,15 10.5,16.25 8,17.5 10.5,18.75 8,20 0,20" fill="#fff" />
        </svg>
      );
    case 'KW':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="6.67" fill="#007A3D" />
          <rect y="6.67" width="28" height="6.67" fill="#fff" />
          <rect y="13.34" width="28" height="6.66" fill="#CE1126" />
          <polygon points="0,0 7.5,6.67 7.5,13.34 0,20" fill="#000" />
        </svg>
      );
    case 'OM':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="6.67" fill="#fff" />
          <rect y="6.67" width="28" height="6.67" fill="#DB161B" />
          <rect y="13.34" width="28" height="6.66" fill="#008000" />
          <rect width="7.5" height="20" fill="#DB161B" />
          <circle cx="3.75" cy="4.2" r="1.4" fill="none" stroke="#fff" strokeWidth="0.9" />
        </svg>
      );
    case 'BH':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#CE1126" />
          <polygon points="0,0 7.5,0 10.2,2 7.5,4 10.2,6 7.5,8 10.2,10 7.5,12 10.2,14 7.5,16 10.2,18 7.5,20 0,20" fill="#fff" />
        </svg>
      );
    case 'IN':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="6.67" fill="#FF9933" />
          <rect y="6.67" width="28" height="6.67" fill="#fff" />
          <rect y="13.34" width="28" height="6.66" fill="#138808" />
          <circle cx="14" cy="10" r="2.2" fill="none" stroke="#000080" strokeWidth="0.9" />
          <circle cx="14" cy="10" r="0.6" fill="#000080" />
        </svg>
      );
    case 'PK':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#01411C" />
          <rect width="7" height="20" fill="#fff" />
          <circle cx="17.5" cy="10" r="4.3" fill="#fff" />
          <circle cx="19" cy="8.9" r="3.6" fill="#01411C" />
          <circle cx="19.6" cy="7.6" r="1" fill="#fff" />
        </svg>
      );
    case 'ID':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="10" fill="#CE1126" />
          <rect y="10" width="28" height="10" fill="#fff" />
        </svg>
      );
    case 'IT':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="9.34" height="20" fill="#009246" />
          <rect x="9.33" width="9.34" height="20" fill="#fff" />
          <rect x="18.66" width="9.34" height="20" fill="#CE2B37" />
        </svg>
      );
    case 'FR':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="9.34" height="20" fill="#002395" />
          <rect x="9.33" width="9.34" height="20" fill="#fff" />
          <rect x="18.66" width="9.34" height="20" fill="#ED2939" />
        </svg>
      );
    case 'IE':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="9.34" height="20" fill="#169B62" />
          <rect x="9.33" width="9.34" height="20" fill="#fff" />
          <rect x="18.66" width="9.34" height="20" fill="#FF883E" />
        </svg>
      );
    case 'DE':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="6.67" fill="#000" />
          <rect y="6.67" width="28" height="6.67" fill="#DD0000" />
          <rect y="13.34" width="28" height="6.66" fill="#FFCE00" />
        </svg>
      );
    case 'NL':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="6.67" fill="#AE1C28" />
          <rect y="6.67" width="28" height="6.67" fill="#fff" />
          <rect y="13.34" width="28" height="6.66" fill="#21468B" />
        </svg>
      );
    case 'CA':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#fff" />
          <rect width="7" height="20" fill="#FF0000" />
          <rect x="21" width="7" height="20" fill="#FF0000" />
          <path
            d="M14 4.2l1.1 2.7 2.2-.7-.7 2.3 2 .9-1.1 1.6.4 1.3-3.1-.3v2.8h-1.6V12l-3.1.3.4-1.3-1.1-1.6 2-.9-.7-2.3 2.2.7z"
            fill="#FF0000"
          />
        </svg>
      );
    case 'AU':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#00008B" />
          <path d="M0 0l13 9M13 0L0 9" stroke="#fff" strokeWidth="1.6" />
          <path d="M6.5 0v9M0 4.5h13" stroke="#fff" strokeWidth="2.4" />
          <path d="M6.5 0v9M0 4.5h13" stroke="#FF0000" strokeWidth="1.3" />
          <circle cx="6.5" cy="14.2" r="1.4" fill="#fff" />
          <circle cx="21" cy="5.5" r="0.9" fill="#fff" />
          <circle cx="23.5" cy="9.2" r="0.85" fill="#fff" />
          <circle cx="19" cy="10.2" r="0.85" fill="#fff" />
          <circle cx="21" cy="14.8" r="1" fill="#fff" />
        </svg>
      );
    case 'JP':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#fff" />
          <circle cx="14" cy="10" r="5" fill="#BC002D" />
        </svg>
      );
    case 'KR':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#fff" />
          <path d="M14 5.5a4.5 4.5 0 0 1 0 9a2.25 2.25 0 0 1 0-4.5a2.25 2.25 0 0 0 0-4.5z" fill="#CD2E3A" />
          <path d="M14 14.5a4.5 4.5 0 0 1 0-9a2.25 2.25 0 0 0 0 4.5a2.25 2.25 0 0 1 0 4.5z" fill="#0047A0" />
          <path d="M5 5.5l2.5-2M20.5 3.5l2.5 2M5 14.5l2.5 2M20.5 16.5l2.5-2" stroke="#111" strokeWidth="1.5" />
        </svg>
      );
    case 'EG':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="6.67" fill="#CE1126" />
          <rect y="6.67" width="28" height="6.67" fill="#fff" />
          <rect y="13.34" width="28" height="6.66" fill="#000" />
          <path d="M12.6 8.3h2.8l-.6 3.4h-1.6z" fill="#C09300" />
        </svg>
      );
    case 'TR':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#E30A17" />
          <circle cx="11.2" cy="10" r="4.3" fill="#fff" />
          <circle cx="12.6" cy="10" r="3.4" fill="#E30A17" />
          <circle cx="16.4" cy="10" r="1.2" fill="#fff" />
        </svg>
      );
    case 'MV':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#D21034" />
          <rect x="4.5" y="4" width="19" height="12" fill="#007E3A" />
          <circle cx="14.7" cy="10" r="3.4" fill="#fff" />
          <circle cx="15.8" cy="10" r="2.8" fill="#007E3A" />
        </svg>
      );
    case 'ES':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="5" fill="#AA151B" />
          <rect y="5" width="28" height="10" fill="#F1BF00" />
          <rect y="15" width="28" height="5" fill="#AA151B" />
          <rect x="7" y="7.5" width="2.4" height="5" rx="0.8" fill="#AA151B" />
        </svg>
      );
    case 'CH':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#FF0000" />
          <rect x="12.2" y="4.5" width="3.6" height="11" fill="#fff" />
          <rect x="8.5" y="8.2" width="11" height="3.6" fill="#fff" />
        </svg>
      );
    case 'SE':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#006AA7" />
          <rect x="8.2" width="3.6" height="20" fill="#FECC00" />
          <rect y="8.2" width="28" height="3.6" fill="#FECC00" />
        </svg>
      );
    case 'NO':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#BA0C2F" />
          <rect x="7.5" width="5" height="20" fill="#fff" />
          <rect y="7.5" width="28" height="5" fill="#fff" />
          <rect x="8.6" width="2.8" height="20" fill="#00205B" />
          <rect y="8.6" width="28" height="2.8" fill="#00205B" />
        </svg>
      );
    case 'PT':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="10.5" height="20" fill="#006600" />
          <rect x="10.5" width="17.5" height="20" fill="#FF0000" />
          <circle cx="10.5" cy="10" r="3.4" fill="#FF0" />
          <circle cx="10.5" cy="10" r="2.1" fill="#fff" />
        </svg>
      );
    case 'BN':
      return (
        <svg viewBox="0 0 28 20" className="w-full h-full block" aria-hidden="true">
          <rect width="28" height="20" fill="#F7E017" />
          <polygon points="0,3 28,14 28,17 0,6" fill="#fff" />
          <polygon points="0,6 28,17 28,20 0,9" fill="#000" />
          <circle cx="14" cy="10" r="2.6" fill="#CF1126" />
        </svg>
      );
    default:
      return null;
  }
}

export function CountryFlag({
  code,
  label,
  size = 'md',
  className = '',
}: {
  code: string;
  label?: string;
  size?: FlagSize;
  className?: string;
}) {
  const normalized = code.toUpperCase();
  const known = /^[A-Z]{2}$/.test(normalized) && normalized !== 'ZZ';
  const svg = known ? renderFlagSvg(normalized) : null;

  return (
    <span
      title={label}
      aria-hidden="true"
      className={`inline-flex items-center justify-center overflow-hidden shrink-0 ring-1 ring-slate-900/10 shadow-2xs ${SIZE_CLASS[size]} ${className}`}
      style={!svg ? { backgroundColor: '#e0f2fe', color: '#0369a1' } : undefined}
    >
      {svg ? (
        svg
      ) : known ? (
        <span className="font-bold tracking-tight text-[8.5px] leading-none">{normalized}</span>
      ) : (
        <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 text-sky-600" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="10" cy="10" r="7.5" />
          <ellipse cx="10" cy="10" rx="3.4" ry="7.5" />
          <path d="M2.8 10h14.4" />
        </svg>
      )}
    </span>
  );
}
