export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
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
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'ghasre-arayesh',
  persianName: 'فروشگاه قصر آرایش',
  latinName: 'Ghasre Arayesh',
  domainTitle: 'لوازم آرایشی، عطر و ادکلن و مراقبت فردی',
  slogan: 'تنوع زیبایی و عطرهای خاص در یک قاب',
  description:
    'پیش‌نمایش فروشگاه اینترنتی قصر آرایش برای نمایش انواع لوازم آرایشی، عطر و ادکلن زنانه و مردانه، محصولات مراقبت از پوست و پک‌های هدیه با تمرکز بر تنوع، زیبایی و تجربه خرید شفاف.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، موجودی و شرایط نمایش داده‌شده نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/47310370_213685802892491_7750667827396214784_n_e3247817.jpg`,
  palette: {
    primary: '#c81e68',
    primaryHover: '#a51553',
    primarySoft: 'rgba(200, 30, 104, 0.1)',
    secondary: '#1e3a5f',
    background: '#fcf9fa',
    surface: '#ffffff',
    surfaceAlt: '#f5eef2',
    text: '#1c151a',
    muted: '#6b5b65',
    border: '#eadee4',
    dark: '#231924',
    darkElevated: '#312333',
  },
  searchKeywords: [
    'ادوپرفیوم زنانه',
    'ادکلن مردانه',
    'رژ لب مخملی',
    'پالت سایه',
    'سرم پوست',
    'ست براش آرایشی',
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
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
