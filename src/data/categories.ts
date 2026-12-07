export type CategoryId =
  | 'all'
  | 'makeup'
  | 'perfume-women'
  | 'perfume-men'
  | 'skincare'
  | 'tools'
  | 'gifts';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام کالاهای نمونه آرایشی، عطر، مراقبت فردی و هدیه در قصر آرایش',
  },
  {
    id: 'makeup',
    title: 'لوازم آرایشی',
    shortTitle: 'آرایشی',
    description: 'رژ لب، پالت سایه و رژگونه، کرم‌پودر، ریمل و خط چشم',
  },
  {
    id: 'perfume-women',
    title: 'عطر و ادکلن زنانه',
    shortTitle: 'عطر زنانه',
    description: 'ادوپرفیوم‌های گلی، شیرین، میوه‌ای و مجلسی زنانه',
  },
  {
    id: 'perfume-men',
    title: 'عطر و ادکلن مردانه',
    shortTitle: 'عطر مردانه',
    description: 'ادکلن‌های چوبی، ادویه‌ای، خنک و کلاسیک مردانه',
  },
  {
    id: 'skincare',
    title: 'مراقبت پوست و زیبایی',
    shortTitle: 'مراقبت پوست',
    description: 'سرم‌های روشن‌کننده، آبرسان‌ها، بادی‌میست و لوسیون بدن',
  },
  {
    id: 'tools',
    title: 'براش و ابزار میکاپ',
    shortTitle: 'ابزار میکاپ',
    description: 'ست‌های براش حرفه‌ای صورت و چشم مناسب میکاپ‌آرتیست‌ها',
  },
  {
    id: 'gifts',
    title: 'ست هدیه و مراقبت فردی',
    shortTitle: 'پک هدیه',
    description: 'باکس‌های هدیه عطر و لوازم زیبایی مناسب مناسبت‌های خاص',
  },
];
