export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  secondarySoft: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  fullTitle: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  brandCardUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'mehr-madar',
  persianName: 'مهر مادر',
  fullTitle: 'فروشگاه سیسمونی مهر مادر',
  latinName: 'Mehr Madar',
  domainTitle: 'عرضه سیسمونی نوزاد، سرویس کالسکه ایرانی و خارجی و لوازم بهداشتی',
  slogan: 'آرامش، لطافت و ایمنی برای شروع زندگی',
  description:
    'فروشگاه سیسمونی مهر مادر با تمرکز بر کیفیت، راحتی و ایمنی نوزادان، مجموعه‌ای متنوع از سرویس کالسکه ایرانی و خارجی، کریر و صندلی خودرو، لوازم بهداشتی و مراقبتی و ملزومات کامل سیسمونی را برای والدین گرامی گردآوری کرده است.',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه؛ مشخصات، قیمت‌ها، برندها و وضعیت موجودی کالاها نمونه هستند و برای اطلاع دقیق پیش از سفارش استعلام شوند.',
  brandCardUrl: `${import.meta.env.BASE_URL}assets/aistudio/photo_5873036339408736936_y_06562d3e.jpg`,
  palette: {
    primary: '#0e8d95',
    primaryHover: '#0a737a',
    primarySoft: 'rgba(14, 141, 149, 0.11)',
    secondary: '#d96b90',
    secondarySoft: 'rgba(217, 107, 144, 0.12)',
    background: '#f4fafb',
    surface: '#ffffff',
    surfaceAlt: '#e8f4f6',
    text: '#132a2e',
    muted: '#527076',
    border: '#d5e7ea',
    dark: '#0e3d42',
    darkElevated: '#145057',
  },
  searchKeywords: [
    'سرویس کالسکه',
    'کریر و صندلی خودرو',
    'ست بهداشتی نوزاد',
    'شیشه شیر ضدنفخ',
    'سرویس خواب نوزاد',
    'سرهمی نخی',
    'وان حمام کودک',
    'کیف سیسمونی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-secondary-soft', palette.secondarySoft);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
