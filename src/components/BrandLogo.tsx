import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        <img
          src={BRAND.logoUrl}
          alt={BRAND.fullTitle}
          className="h-9 w-auto max-w-[140px] object-contain"
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Gentle wave & heart emblem honoring Mehr Madar's card palette */}
      <span
        className={`inline-flex items-center justify-center rounded-xl shrink-0 shadow-xs ${
          compact ? 'w-8 h-8' : 'w-9 h-9'
        } ${
          isLightText
            ? 'bg-white text-[var(--brand-primary)]'
            : 'bg-[var(--brand-primary)] text-white'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          className={compact ? 'w-5 h-5' : 'w-6 h-6'}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 21.5C8.5 17 13 24 18 19.5C22.2 15.8 25.5 19.5 28 18"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M16 16.2C16 16.2 10.5 12.8 10.5 9.2C10.5 7.4 11.9 6 13.6 6C14.7 6 15.5 6.6 16 7.4C16.5 6.6 17.3 6 18.4 6C20.1 6 21.5 7.4 21.5 9.2C21.5 12.8 16 16.2 16 16.2Z"
            fill={isLightText ? 'var(--brand-secondary)' : '#f9d7e3'}
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-[15px]' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.12em] mt-1 whitespace-nowrap ${
              isLightText ? 'text-[#a8dcdf]' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
