import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'droplets'
  | 'palette'
  | 'heart'
  | 'wand'
  | 'gift'
  | 'sun'
  | 'gem';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-women-perfume',
    title: 'عطر زنانه',
    icon: 'gem',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ادوپرفیوم رز اکلا با نت‌های گلی',
        caption: 'ترکیب رز دمشقی، شکوفه پرتقال و مشک سفید در حجم‌های ۳۰، ۵۰ و ۱۰۰ میلی‌لیتر.',
        accentLabel: 'رایحه زنانه',
        targetProductId: 'ghasre-perfume-rose-eclat',
        gradientClass: 'from-[#2b1929] via-[#5c163a] to-[#231924]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب حجم متناسب با نیاز روزانه',
        caption: 'امکان مقایسه سریع نسخه‌های ۵۰ و ۱۰۰ میلی‌لیتر در صفحه جزئیات کالا.',
        accentLabel: 'تنوع حجم',
        targetProductId: 'ghasre-perfume-rose-eclat',
        gradientClass: 'from-[#231924] via-[#881337] to-[#231924]',
      },
    ],
  },
  {
    id: 'story-men-cologne',
    title: 'ادکلن مردانه',
    icon: 'droplets',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'نوآر آئورا؛ رایحه چوبی و رسمی',
        caption: 'ترکیب ترنج، هل و وتیور در بطری دودی مناسب استفاده روزمره و مجلسی.',
        accentLabel: 'عطر مردانه',
        targetProductId: 'ghasre-perfume-noir-aura',
        gradientClass: 'from-[#141c2b] via-[#1e3a5f] to-[#0f172a]',
      },
    ],
  },
  {
    id: 'story-velvet-lip',
    title: 'رژ مخملی',
    icon: 'heart',
    badge: 'پرطرفدار',
    slides: [
      {
        id: 'st-3-1',
        headline: 'رژ لب‌های مات آرورا در ۳ کد رنگ',
        caption: 'زرشکی مخملی، سرخابی رزی و قرمز مرجانی با بافت سبک و پیگمنت غلیظ.',
        accentLabel: 'آرایش لب',
        targetProductId: 'ghasre-lipstick-velvet',
        gradientClass: 'from-[#331524] via-[#9d174d] to-[#231924]',
      },
    ],
  },
  {
    id: 'story-eye-palette',
    title: 'پالت سایه',
    icon: 'palette',
    slides: [
      {
        id: 'st-4-1',
        headline: 'پالت ۱۲ رنگ آرورا در دو هارمونی',
        caption: 'رنگ‌های مات و شاین رز، آلو و برنز برای میکاپ روزانه و حرفه‌ای.',
        accentLabel: 'آرایش چشم',
        targetProductId: 'ghasre-palette-aurora',
        gradientClass: 'from-[#231924] via-[#501d3b] to-[#1e1b29]',
      },
    ],
  },
  {
    id: 'story-serum',
    title: 'سرم پوست',
    icon: 'sun',
    badge: 'جدید',
    slides: [
      {
        id: 'st-5-1',
        headline: 'سرم آبرسان و روشن‌کننده رز گلد',
        caption: 'بافت فلوئیدی سبک و آماده برای زیرساز لطیف پیش از کرم‌پودر.',
        accentLabel: 'مراقبت پوست',
        targetProductId: 'ghasre-serum-radiance',
        gradientClass: 'from-[#2e2228] via-[#6e3b4b] to-[#231924]',
      },
    ],
  },
  {
    id: 'story-brushes',
    title: 'ست براش',
    icon: 'wand',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ست ۸ تکه براش حرفه‌ای قصر آرایش',
        caption: 'الیاف ابریشمی متراکم با دسته مرجانی و فرول سرمه‌ای الهام‌گرفته از هویت برند.',
        accentLabel: 'ابزار میکاپ',
        targetProductId: 'ghasre-brush-set-pro',
        gradientClass: 'from-[#231924] via-[#1e3a5f] to-[#4a1834]',
      },
    ],
  },
  {
    id: 'story-bodymist',
    title: 'بادی‌میست',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-7-1',
        headline: 'طراوت روزانه با شکوفه گیلاس و وانیل',
        caption: 'ست هماهنگ بادی‌میست و لوسیون بدن برای لطافت و عطرآگینی پوست.',
        accentLabel: 'مراقبت فردی',
        targetProductId: 'ghasre-bodymist-velvet',
        gradientClass: 'from-[#331524] via-[#831843] to-[#231924]',
      },
    ],
  },
  {
    id: 'story-giftbox',
    title: 'باکس هدیه',
    icon: 'gift',
    slides: [
      {
        id: 'st-8-1',
        headline: 'پک هدیه شیک زنانه و مردانه',
        caption: 'گزینه آماده هدیه در جعبه اختصاصی قصر آرایش برای مناسبت‌های ویژه.',
        accentLabel: 'هدیه خاص',
        targetProductId: 'ghasre-giftbox-royal',
        gradientClass: 'from-[#231924] via-[#4a1834] to-[#1e3a5f]',
      },
    ],
  },
];
