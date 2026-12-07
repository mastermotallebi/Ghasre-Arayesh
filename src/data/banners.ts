import type { CategoryId } from './categories';

import heroCosmeticsBannerImg from '../assets/images/hero_cosmetics_banner_1796633261859.jpg';
import heroPerfumeBannerImg from '../assets/images/hero_perfume_banner_1796633262094.jpg';
import womensPerfumeImg from '../assets/images/product_womens_perfume_1796633261727.jpg';
import lipstickVelvetImg from '../assets/images/product_lipstick_velvet_1796633261774.jpg';
import eyeshadowPaletteImg from '../assets/images/product_eyeshadow_palette_1796633262385.jpg';
import facialSerumImg from '../assets/images/product_facial_serum_1796633262072.jpg';
import mensCologneSvg from '../assets/images/product_mens_cologne.svg';
import brushSetSvg from '../assets/images/product_brush_set.svg';
import giftBoxSvg from '../assets/images/product_gift_box.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-beauty-collection',
    eyebrow: 'کلکسیون جدید فروشگاه قصر آرایش',
    title: 'زیبایی و رایحه‌های ماندگار در یک قاب',
    subtitle:
      'گزیده‌ای از لوازم آرایشی باکیفیت، رژ لب‌های مخملی و عطرهای خاص زنانه و مردانه برای استایل روزمره و مجلسی',
    ctaLabel: 'مشاهده محصولات آرایشی',
    targetCategory: 'makeup',
    image: heroCosmeticsBannerImg,
    gradientBg: 'from-[#231924] via-[#3d1c32] to-[#1e1b29]',
  },
  {
    id: 'slide-fragrance-duo',
    eyebrow: 'دنیای عطر و ادکلن زنانه و مردانه',
    title: 'انتخاب رایحه‌ای که امضای شماست',
    subtitle:
      'از نت‌های گلی و شیرین زنانه تا رایحه‌های چوبی و تند مردانه — تنوع حجم و بسته‌بندی هدیه',
    ctaLabel: 'بررسی ادوپرفیوم‌ها',
    targetProductId: 'ghasre-perfume-rose-eclat',
    image: heroPerfumeBannerImg,
    gradientBg: 'from-[#1a141c] via-[#2b1e2e] to-[#1e293b]',
  },
  {
    id: 'slide-skincare-palette',
    eyebrow: 'مراقبت پوست و ابزار میکاپ حرفه‌ای',
    title: 'درخشش پوست و هارمونی رنگ‌های آرورا',
    subtitle:
      'سرم‌های آبرسان سبک پیش از آرایش در کنار پالت‌های سایه و ست‌های براش مخصوص میکاپ‌آرتیست‌ها',
    ctaLabel: 'مشاهده پالت و سرم‌ها',
    targetProductId: 'ghasre-palette-aurora',
    image: eyeshadowPaletteImg,
    gradientBg: 'from-[#231924] via-[#4a1834] to-[#1e3a5f]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-perfume-women',
    tag: 'عطر زنانه',
    title: 'ادوپرفیوم‌های گلی و خاص',
    subtitle: 'رایحه‌های لطیف و مجلسی',
    categoryId: 'perfume-women',
    image: womensPerfumeImg,
    surfaceGradient: 'from-[#2b1929] via-[#501d3b] to-[#881337]',
  },
  {
    id: 'quad-perfume-men',
    tag: 'ادکلن مردانه',
    title: 'نت‌های چوبی و اسموکی',
    subtitle: 'انتخاب رسمی و روزمره',
    categoryId: 'perfume-men',
    image: mensCologneSvg,
    surfaceGradient: 'from-[#141c2b] via-[#1e3a5f] to-[#231924]',
  },
  {
    id: 'quad-makeup',
    tag: 'آرایش صورت و لب',
    title: 'رژ لب مخملی و سایه چشم',
    subtitle: 'تنوع کد رنگ و پیگمنت',
    categoryId: 'makeup',
    image: lipstickVelvetImg,
    surfaceGradient: 'from-[#331524] via-[#6b183d] to-[#231924]',
  },
  {
    id: 'quad-skincare-tools',
    tag: 'مراقبت و ابزار',
    title: 'سرم پوست و ست براش',
    subtitle: 'روتین روزانه و ابزار میکاپ',
    categoryId: 'skincare',
    image: facialSerumImg,
    surfaceGradient: 'from-[#231924] via-[#3f293c] to-[#1e3a5f]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-dior', name: 'Dior', subtitle: 'عطر و لوازم آرایش لوکس' },
  { id: 'b-chanel', name: 'Chanel', subtitle: 'عطرهای کلاسیک و زیبایی' },
  { id: 'b-ysl', name: 'YSL Beauty', subtitle: 'رژ لب و رایحه‌های مدرن' },
  { id: 'b-lancome', name: 'Lancôme', subtitle: 'مراقبت پوست و عطر زنانه' },
  { id: 'b-mac', name: 'MAC', subtitle: 'میکاپ حرفه‌ای و تخصصی' },
  { id: 'b-tomford', name: 'Tom Ford', subtitle: 'عطرهای نیش و ماندگار' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-guerlain', name: 'Guerlain', subtitle: 'عطر و کرم‌های زیبایی' },
  { id: 'b-estee', name: 'Estée Lauder', subtitle: 'سرم پوست و کرم‌پودر' },
  { id: 'b-nars', name: 'NARS', subtitle: 'رژگونه و پالت‌های رنگی' },
  { id: 'b-armani', name: 'Armani', subtitle: 'ادکلن‌های مردانه و زنانه' },
  { id: 'b-givenchy', name: 'Givenchy', subtitle: 'رایحه‌های مجلسی و خاص' },
  { id: 'b-versace', name: 'Versace', subtitle: 'ادکلن‌های خنک و کلاسیک' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-tools',
    title: 'ست‌های براش و پالت‌های میکاپ',
    subtitle: 'ابزارهای کاربردی برای میکاپ‌آرتیست‌ها و استفاده روزانه',
    categoryId: 'tools',
    image: brushSetSvg,
  },
  {
    id: 'spot-gifts',
    title: 'باکس‌های هدیه قصر آرایش',
    subtitle: 'چیدمان‌های آماده هدیه زنانه و مردانه با بسته‌بندی شیک',
    categoryId: 'gifts',
    image: giftBoxSvg,
  },
];
