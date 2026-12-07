import type { CategoryId } from './categories';

import womensPerfumeImg from '../assets/images/product_womens_perfume_1796633261727.jpg';
import lipstickVelvetImg from '../assets/images/product_lipstick_velvet_1796633261774.jpg';
import eyeshadowPaletteImg from '../assets/images/product_eyeshadow_palette_1796633262385.jpg';
import facialSerumImg from '../assets/images/product_facial_serum_1796633262072.jpg';
import heroPerfumeBannerImg from '../assets/images/hero_perfume_banner_1796633262094.jpg';
import heroCosmeticsBannerImg from '../assets/images/hero_cosmetics_banner_1796633261859.jpg';
import mensCologneSvg from '../assets/images/product_mens_cologne.svg';
import brushSetSvg from '../assets/images/product_brush_set.svg';
import foundationSilkSvg from '../assets/images/product_foundation_silk.svg';
import mascaraEyelinerSvg from '../assets/images/product_mascara_eyeliner.svg';
import bodymistSetSvg from '../assets/images/product_bodymist_set.svg';
import giftBoxSvg from '../assets/images/product_gift_box.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'ghasre-perfume-rose-eclat',
    title: 'ادوپرفیوم زنانه رز اکلا رایحه گلی و مجلسی',
    englishModel: 'Rose Éclat Eau de Parfum',
    brandName: 'Rose Éclat',
    categoryId: 'perfume-women',
    categoryLabel: 'عطر و ادکلن زنانه',
    image: womensPerfumeImg,
    gallery: [womensPerfumeImg, heroPerfumeBannerImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'عطر زنانه با ترکیب رز دمشقی، شکوفه پرتقال و مشک سفید در شیشه کریستالی تراش‌خورده.',
    fullDescription:
      'این ادوپرفیوم نمونه برای نمایش انتخاب حجم و بسته‌بندی در فروشگاه قصر آرایش طراحی شده است. رایحه‌ای لطیف و در عین حال چشمگیر با شروع مرکباتی و قلب گلی که برای استفاده روزانه و مهمانی‌های شبانه انتخابی محبوب به شمار می‌آید. (اطلاعات و مشخصات این کالا به‌صورت نمونه نمایش داده شده‌اند.)',
    variants: [
      {
        id: 'rose-eclat-50ml',
        label: 'حجم ۵۰ میلی‌لیتر · شیشه رزگلد',
        colorName: 'رزگلد شفاف',
        colorHex: '#e1958b',
        optionGroupLabel: 'حجم عطر',
        optionValue: '50 ml · Eau de Parfum',
        price: 3850000,
        originalPrice: 4350000,
        stock: 9,
        image: womensPerfumeImg,
      },
      {
        id: 'rose-eclat-100ml',
        label: 'حجم ۱۰۰ میلی‌لیتر · نسخه مجلسی',
        colorName: 'کهربایی طلایی',
        colorHex: '#d49a5a',
        optionGroupLabel: 'حجم عطر',
        optionValue: '100 ml · Eau de Parfum',
        price: 5490000,
        originalPrice: 5980000,
        stock: 5,
        image: womensPerfumeImg,
      },
      {
        id: 'rose-eclat-30ml',
        label: 'حجم ۳۰ میلی‌لیتر · سایز کیف',
        colorName: 'صورتی ملایم',
        colorHex: '#f472b6',
        optionGroupLabel: 'حجم عطر',
        optionValue: '30 ml · Travel Spray',
        price: 2450000,
        stock: 0,
        image: womensPerfumeImg,
      },
    ],
    specs: [
      { label: 'نوع رایحه (نمونه)', value: 'ملایم و شیرین · گلی و میوه‌ای' },
      { label: 'غلظت', value: 'ادوپرفیوم (Eau de Parfum)' },
      { label: 'نت آغازین', value: 'ترنج، گلابی سفید و فلفل صورتی' },
      { label: 'نت میانی', value: 'رز دمشقی، یاس و شکوفه پرتقال' },
      { label: 'نت پایانی', value: 'مشک سفید، چوب سدر و وانیل ملایم' },
    ],
    faqs: [
      {
        question: 'این عطر برای چه فصل‌هایی مناسب‌تر است؟',
        answer: 'در این مشخصات نمونه، رایحه گلی و ملایم برای استفاده در چهارفصل به‌ویژه بهار و پاییز پیشنهاد شده است.',
      },
      {
        question: 'تفاوت نسخه‌های ۵۰ و ۱۰۰ میلی‌لیتر در چیست؟',
        answer: 'هر دو نسخه غلظت یکسان ادوپرفیوم دارند و تنها در حجم شیشه و وضعیت موجودی نمونه متفاوت‌اند.',
      },
    ],
  },
  {
    id: 'ghasre-perfume-noir-aura',
    title: 'ادوپرفیوم مردانه نوآر آئورا رایحه چوبی ادویه‌ای',
    englishModel: 'Noir Aura Pour Homme',
    brandName: 'Noir Aura',
    categoryId: 'perfume-men',
    categoryLabel: 'عطر و ادکلن مردانه',
    image: mensCologneSvg,
    gallery: [mensCologneSvg, heroPerfumeBannerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'ادکلن مردانه شیک با نت‌های ترنج تیره، فلفل سیاه، وتیور و عنبر دودی در شیشه مشکی.',
    fullDescription:
      'نوآر آئورا یک ادکلن مردانه نمونه با شخصیت رسمی و مدرن است که ترکیب طراوت مرکباتی و گرمای چوبی را کنار هم قرار می‌دهد. گزینه انتخاب حجم در صفحه محصول امکان مقایسه سریع بین نسخه ۵۰ و ۱۰۰ میلی‌لیتر را فراهم می‌کند.',
    variants: [
      {
        id: 'noir-aura-100ml',
        label: 'حجم ۱۰۰ میلی‌لیتر · شیشه دودی',
        colorName: 'مشکی دودی',
        colorHex: '#1e293b',
        optionGroupLabel: 'حجم ادکلن',
        optionValue: '100 ml · Pour Homme',
        price: 4680000,
        originalPrice: 5200000,
        stock: 11,
        image: mensCologneSvg,
      },
      {
        id: 'noir-aura-50ml',
        label: 'حجم ۵۰ میلی‌لیتر · نسخه روزانه',
        colorName: 'سرمه‌ای تیره',
        colorHex: '#1e3a5f',
        optionGroupLabel: 'حجم ادکلن',
        optionValue: '50 ml · Pour Homme',
        price: 3150000,
        stock: 7,
        image: mensCologneSvg,
      },
    ],
    specs: [
      { label: 'طبع و گروه بویایی (نمونه)', value: 'گرم و کمی تند · چوبی و آروماتیک' },
      { label: 'غلظت', value: 'ادوپرفیوم مردانه' },
      { label: 'نت آغازین', value: 'ترنج، گریپ‌فروت و هل' },
      { label: 'نت پایانی', value: 'چوب صندل، وتیور و عنبر' },
    ],
    faqs: [
      {
        question: 'آیا برای هدیه رسمی آقایان مناسب است؟',
        answer: 'بله، طراحی شیشه تیره و رایحه متعادل چوبی آن را به گزینه‌ای مناسب برای هدیه در کنار پک‌های قصر آرایش تبدیل کرده است.',
      },
    ],
  },
  {
    id: 'ghasre-lipstick-velvet',
    title: 'رژ لب جامد مخملی آرورا مات و باکیفیت',
    englishModel: 'Aurora Velvet Matte Lipstick',
    brandName: 'Aurora',
    categoryId: 'makeup',
    categoryLabel: 'لوازم آرایشی',
    image: lipstickVelvetImg,
    gallery: [lipstickVelvetImg, heroCosmeticsBannerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'رژ لب جامد با رنگدانه غنی، بافت نرم مخملی و پوشش یکدست بدون ایجاد خشکی روی لب.',
    fullDescription:
      'رژ لب مخملی آرورا در رنگ‌های پرطرفدار زرشکی، رزی و مرجانی برای تکمیل میکاپ روزانه و مجلسی ارائه شده است. در این صفحه می‌توانید کد رنگ و جلوه نهایی هر طیف را بررسی کنید. (مشخصات نمونه)',
    variants: [
      {
        id: 'lip-berry-01',
        label: 'کد ۰۱ · زرشکی مخملی',
        colorName: 'زرشکی مخملی (Berry 01)',
        colorHex: '#881337',
        optionGroupLabel: 'جلوه و کد رنگ',
        optionValue: 'Matte Velvet · #01',
        price: 780000,
        originalPrice: 920000,
        stock: 16,
        image: lipstickVelvetImg,
      },
      {
        id: 'lip-rose-02',
        label: 'کد ۰۲ · سرخابی رزی',
        colorName: 'سرخابی رزی (Rose 02)',
        colorHex: '#c81e68',
        optionGroupLabel: 'جلوه و کد رنگ',
        optionValue: 'Satin Matte · #02',
        price: 780000,
        stock: 12,
        image: lipstickVelvetImg,
      },
      {
        id: 'lip-coral-03',
        label: 'کد ۰۳ · قرمز مرجانی',
        colorName: 'قرمز مرجانی (Coral 03)',
        colorHex: '#dc2626',
        optionGroupLabel: 'جلوه و کد رنگ',
        optionValue: 'Matte Velvet · #03',
        price: 795000,
        stock: 8,
        image: lipstickVelvetImg,
      },
    ],
    specs: [
      { label: 'نوع محصول (نمونه)', value: 'رژ لب جامد پیگمنت‌بالا' },
      { label: 'جلوه نهایی', value: 'مات مخملی (Velvet Matte)' },
      { label: 'وزن خالص', value: '۳.۸ گرم' },
      { label: 'بافت', value: 'سبک، نرم و قابل تمدید بدون پوسته‌پوسته شدن' },
    ],
    faqs: [
      {
        question: 'آیا برای ماندگاری بیشتر نیاز به خط لب دارد؟',
        answer: 'برای فرم‌دهی دقیق‌تر خطوط لب استفاده از مداد هم‌رنگ پیش از رژ لب توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'ghasre-palette-aurora',
    title: 'پالت سایه چشم ۱۲ رنگ آرورا همراه براش دوطرفه',
    englishModel: 'Aurora 12-Shade Eye Palette',
    brandName: 'Aurora Cosmetics',
    categoryId: 'makeup',
    categoryLabel: 'لوازم آرایشی',
    image: eyeshadowPaletteImg,
    gallery: [eyeshadowPaletteImg, brushSetSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'پالت آرایشی شامل ۱۲ رنگ مات، شاین و متالیک در طیف‌های رز، آلو، نود و برنز به همراه آینه.',
    fullDescription:
      'این پالت سایه ۱۲ رنگ برای میکاپ‌آرتیست‌ها و استفاده روزمره طراحی شده و ترکیب متعادلی از رنگ‌های پایه مات و رنگ‌های درخشان شاین را در یک قاب آینه‌دار در اختیار شما می‌گذارد.',
    variants: [
      {
        id: 'palette-rose-plum',
        label: 'پالت شماره ۱ · طیف رز و آلو',
        colorName: 'رز و آلو (Rose & Plum)',
        colorHex: '#9d174d',
        optionGroupLabel: 'هارمونی رنگ',
        optionValue: '12 Shades · Matte & Shimmer',
        price: 1890000,
        originalPrice: 2250000,
        stock: 10,
        image: eyeshadowPaletteImg,
      },
      {
        id: 'palette-warm-nude',
        label: 'پالت شماره ۲ · طیف نود و برنز',
        colorName: 'نود و برنز (Warm Nude)',
        colorHex: '#a16207',
        optionGroupLabel: 'هارمونی رنگ',
        optionValue: '12 Shades · Everyday Nude',
        price: 1890000,
        stock: 6,
        image: eyeshadowPaletteImg,
      },
    ],
    specs: [
      { label: 'تعداد رنگ (نمونه)', value: '۱۲ رنگ ترکیبی (۷ مات + ۵ شاین و متالیک)' },
      { label: 'اقلام همراه', value: 'آینه داخلی تمام‌قد و یک عدد براش محوکننده' },
      { label: 'وزن مجموع', value: '۱۶ گرم' },
      { label: 'کاربرد', value: 'مناسب میکاپ روزانه، اسموکی و مجلسی' },
    ],
    faqs: [
      {
        question: 'آیا رنگ‌های شاین بدون پرایمر هم پیگمنت خوبی دارند؟',
        answer: 'در این محصول نمونه، برای درخشش بیشتر رنگ‌های متالیک، استفاده با نوک انگشت یا براش مرطوب نتیجه‌ای غلیظ‌تر می‌دهد.',
      },
    ],
  },
  {
    id: 'ghasre-serum-radiance',
    title: 'سرم صورت روشن‌کننده و آبرسان رز گلد',
    englishModel: 'Rose & Gold Radiance Serum',
    brandName: 'Rose & Gold',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت پوست و زیبایی',
    image: facialSerumImg,
    gallery: [facialSerumImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'سرم سبک با جذب سریع برای آبرسانی روزانه پوست و ایجاد لطافت پیش از آرایش.',
    fullDescription:
      'سرم صورت رز گلد با بافت غیرچسبناک و قطره‌چکان دقیق، به‌عنوان یک مرحله سبک در روتین مراقبت از پوست یا زیرساز لطیف پیش از کرم‌پودر قابل استفاده است. (اطلاعات نمایشی و نمونه)',
    variants: [
      {
        id: 'serum-30ml',
        label: 'حجم ۳۰ میلی‌لیتر · استاندارد',
        colorName: 'رز شامپاینی',
        colorHex: '#e7c6b8',
        optionGroupLabel: 'حجم بطری',
        optionValue: '30 ml · Glass Dropper',
        price: 1450000,
        originalPrice: 1690000,
        stock: 14,
        image: facialSerumImg,
      },
      {
        id: 'serum-50ml',
        label: 'حجم ۵۰ میلی‌لیتر · اقتصادی',
        colorName: 'طلایی روشن',
        colorHex: '#d4a373',
        optionGroupLabel: 'حجم بطری',
        optionValue: '50 ml · Glass Dropper',
        price: 2150000,
        stock: 7,
        image: facialSerumImg,
      },
    ],
    specs: [
      { label: 'نوع محصول (نمونه)', value: 'سرم آبرسان و شاداب‌کننده صورت' },
      { label: 'مناسب نوع پوست', value: 'معمولی، خشک و مختلط' },
      { label: 'بافت', value: 'فلوئیدی سبک با جذب سریع' },
      { label: 'زمان مصرف پیشنهادی', value: 'صبح و شب روی پوست تمیز' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان پیش از کرم‌پودر از این سرم استفاده کرد؟',
        answer: 'بله، بافت سبک این سرم نمونه پس از چند دقیقه جذب شده و سطح پوست را برای میکاپ آماده می‌کند.',
      },
    ],
  },
  {
    id: 'ghasre-foundation-silk',
    title: 'کرم‌پودر مایع پوشش ابریشمی SPF15 حجم ۳۰ میل',
    englishModel: 'Silk Skin Fluid Foundation',
    brandName: 'Silk Skin',
    categoryId: 'makeup',
    categoryLabel: 'لوازم آرایشی',
    image: foundationSilkSvg,
    gallery: [foundationSilkSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کرم‌پودر با کاور متوسط تا بالا، بافت تنفس‌پذیر و فینیش طبیعی نیمه‌مات.',
    fullDescription:
      'کرم‌پودر Silk Skin در سه تناژ پرکاربرد عاجی روشن، بژ طبیعی و برنز ملایم برای یکدست‌سازی رنگ پوست بدون ایجاد حس سنگینی طراحی شده است. (نمونه نمایشی)',
    variants: [
      {
        id: 'found-ivory-10',
        label: 'شماره ۱۰ · عاجی روشن',
        colorName: 'عاجی روشن (10 Ivory)',
        colorHex: '#f3d8c7',
        optionGroupLabel: 'کد رنگ',
        optionValue: 'Shade 10 · Light Neutral',
        price: 1290000,
        originalPrice: 1490000,
        stock: 9,
        image: foundationSilkSvg,
      },
      {
        id: 'found-beige-20',
        label: 'شماره ۲۰ · بژ طبیعی',
        colorName: 'بژ طبیعی (20 Natural)',
        colorHex: '#e6bfa5',
        optionGroupLabel: 'کد رنگ',
        optionValue: 'Shade 20 · Medium Beige',
        price: 1290000,
        stock: 13,
        image: foundationSilkSvg,
      },
      {
        id: 'found-sand-30',
        label: 'شماره ۳۰ · برنز ملایم',
        colorName: 'برنز ملایم (30 Warm Sand)',
        colorHex: '#c99776',
        optionGroupLabel: 'کد رنگ',
        optionValue: 'Shade 30 · Warm Tan',
        price: 1290000,
        stock: 5,
        image: foundationSilkSvg,
      },
    ],
    specs: [
      { label: 'حجم (نمونه)', value: '۳۰ میلی‌لیتر · بطری پمپی' },
      { label: 'میزان پوشانندگی', value: 'متوسط رو به بالا (قابل لایه‌سازی)' },
      { label: 'جلوه نهایی', value: 'طبیعی ابریشمی (Natural Satin)' },
      { label: 'محافظت نوری', value: 'دارای SPF15 (نمونه)' },
    ],
    faqs: [
      {
        question: 'بهترین ابزار برای پخش این کرم‌پودر چیست؟',
        answer: 'استفاده از براش فلت یا اسفنج آرایشی مرطوب پوششی یکنواخت‌تر ایجاد می‌کند.',
      },
    ],
  },
  {
    id: 'ghasre-brush-set-pro',
    title: 'ست براش آرایشی ۸ تکه حرفه‌ای قصر آرایش',
    englishModel: 'Ghasre Pro 8-Piece Brush Set',
    brandName: 'Ghasre Arayesh',
    categoryId: 'tools',
    categoryLabel: 'براش و ابزار میکاپ',
    image: brushSetSvg,
    gallery: [brushSetSvg, eyeshadowPaletteImg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'ست کامل براش پودر، کرم‌پودر، رژگونه و سایه چشم با الیاف نرم و دسته ارگونومیک.',
    fullDescription:
      'ست ۸ تکه براش آرایشی مناسب میکاپ‌آرتیست‌ها و استفاده روزمره با موهای متراکم و ضدریزش، فرول مقاوم سرمه‌ای و طراحی خوش‌دست برای پخش یکنواخت مواد پودری و کرمی.',
    variants: [
      {
        id: 'brush-8pc-coral',
        label: 'ست ۸ عددی · دسته مرجانی و فرول سرمه‌ای',
        colorName: 'مرجانی و سرمه‌ای',
        colorHex: '#fb7185',
        optionGroupLabel: 'تعداد اقلام',
        optionValue: '8 Brushes + Pouch',
        price: 1120000,
        originalPrice: 1350000,
        stock: 18,
        image: brushSetSvg,
      },
    ],
    specs: [
      { label: 'تعداد اقلام (نمونه)', value: '۸ عدد براش تخصصی صورت و چشم' },
      { label: 'جنس الیاف', value: 'الیاف مصنوعی ابریشمی نرم (Cruelty-Free)' },
      { label: 'جنس دسته و فرول', value: 'دسته سبک مرجانی با اتصال فلزی سرمه‌ای' },
      { label: 'کاربرد', value: 'پودر، رژگونه، کانتور، کرم‌پودر و محو سایه' },
    ],
    faqs: [
      {
        question: 'چند وقت یک‌بار باید براش‌ها شسته شوند؟',
        answer: 'براش‌های کرمی هفته‌ای یک بار و براش‌های پودری هر دو هفته یک بار با شوینده ملایم شسته و در حالت افقی خشک شوند.',
      },
    ],
  },
  {
    id: 'ghasre-mascara-lash',
    title: 'ست دوتایی ریمل حجم‌دهنده و خط چشم مویی مشکی',
    englishModel: 'Lash Lift & Fine Liner Duo',
    brandName: 'Aurora',
    categoryId: 'makeup',
    categoryLabel: 'لوازم آرایشی',
    image: mascaraEyelinerSvg,
    gallery: [mascaraEyelinerSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'ریمل حجم‌دهنده با فرچه سیلیکونی همراه با خط چشم ماژیکی نوک‌باریک با رنگ مشکی عمیق.',
    fullDescription:
      'ست هماهنگ آرایش چشم شامل ریمل بلندکننده و حجم‌دهنده بدون ایجاد تجمع زیر چشم و خط چشم روان با خشک‌شدن سریع برای کشیدن خطوط دقیق.',
    variants: [
      {
        id: 'lash-duo-black',
        label: 'مشکی پررنگ · ست دوعددی',
        colorName: 'مشکی عمیق',
        colorHex: '#18181b',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'Mascara 12ml + Liner 1.2ml',
        price: 940000,
        stock: 15,
        image: mascaraEyelinerSvg,
      },
    ],
    specs: [
      { label: 'رنگدانه (نمونه)', value: 'مشکی کربنی غلیظ' },
      { label: 'مقاومت', value: 'مقاوم در برابر رطوبت و تعریق (غیرریزش)' },
      { label: 'شست‌وشو', value: 'پاک‌شدن آسان با میسلار واتر یا شوینده چشم' },
    ],
    faqs: [
      {
        question: 'آیا فرچه ریمل برای مژه‌های کوتاه هم مناسب است؟',
        answer: 'بله، طراحی باریک سری سیلیکونی امکان پوشش‌دهی از ریشه تا نوک مژه‌های ظریف را فراهم می‌کند.',
      },
    ],
  },
  {
    id: 'ghasre-bodymist-velvet',
    title: 'ست بادی‌میست و لوسیون معطر شکوفه گیلاس و وانیل',
    englishModel: 'Velvet Blossom Mist & Lotion',
    brandName: 'Ghasre Care',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت پوست و زیبایی',
    image: bodymistSetSvg,
    gallery: [bodymistSetSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'بادی‌میست ۲۵۰ میل به همراه لوسیون بدن نرم‌کننده با رایحه شاداب گل‌های بهاری و وانیل.',
    fullDescription:
      'ست مراقبت بدن قصر آرایش گزینه‌ای سبک برای ایجاد طراوت پس از استحمام است. استفاده هم‌زمان از لوسیون مرطوب‌کننده و بادی‌میست، ماندگاری رایحه را روی پوست افزایش می‌دهد.',
    variants: [
      {
        id: 'mist-blossom-set',
        label: 'ست ۲۵۰ میل بادی‌میست + ۲۰۰ میل لوسیون',
        colorName: 'صورتی شکوفه',
        colorHex: '#ec4899',
        optionGroupLabel: 'نوع ست',
        optionValue: '250ml Mist + 200ml Lotion',
        price: 1380000,
        originalPrice: 1580000,
        stock: 12,
        image: bodymistSetSvg,
      },
    ],
    specs: [
      { label: 'رایحه (نمونه)', value: 'شکوفه گیلاس، هلو و وانیل ملایم' },
      { label: 'اقلام داخل ست', value: 'بادی‌میست ۲۵۰ میل + لوسیون بدن ۲۰۰ میل' },
      { label: 'کاربرد', value: 'طراوت روزانه و مرطوب‌کنندگی سبک پوست' },
    ],
    faqs: [],
  },
  {
    id: 'ghasre-giftbox-royal',
    title: 'باکس هدیه ویژه قصر آرایش (عطر، رژ لب و سرم زیبایی)',
    englishModel: 'Ghasre Royal Beauty Gift Box',
    brandName: 'Ghasre Arayesh',
    categoryId: 'gifts',
    categoryLabel: 'ست هدیه و مراقبت فردی',
    image: giftBoxSvg,
    gallery: [giftBoxSvg, womensPerfumeImg, lipstickVelvetImg],
    hasVariants: true,
    shortDescription:
      'پک هدیه آماده در جعبه شیک با روبان برند برای هدیه‌دادن در مناسبت‌های خاص.',
    fullDescription:
      'باکس هدیه قصر آرایش ترکیبی منتخب از عطر و لوازم زیبایی است که در دو نسخه زنانه و مردانه در بسته‌بندی آماده هدیه ارائه می‌شود. (محتویات و قیمت این پک نمونه هستند.)',
    variants: [
      {
        id: 'giftbox-women',
        label: 'نسخه زنانه · ادوپرفیوم رز + رژ مخملی',
        colorName: 'باکس رز مجلسی',
        colorHex: '#c81e68',
        optionGroupLabel: 'نسخه پک هدیه',
        optionValue: 'Women’s Beauty Box',
        price: 4490000,
        originalPrice: 4950000,
        stock: 6,
        image: giftBoxSvg,
      },
      {
        id: 'giftbox-men',
        label: 'نسخه مردانه · ادکلن نوآر + مراقبت پوست',
        colorName: 'باکس شب سرمه‌ای',
        colorHex: '#1e3a5f',
        optionGroupLabel: 'نسخه پک هدیه',
        optionValue: 'Men’s Fragrance Box',
        price: 4790000,
        stock: 4,
        image: giftBoxSvg,
      },
    ],
    specs: [
      { label: 'بسته‌بندی (نمونه)', value: 'جعبه سخت لوکس همراه با روبان مخملی' },
      { label: 'مناسبت', value: 'هدیه تولد، سالگرد و مناسبت‌های رسمی' },
      { label: 'تنوع انتخاب', value: 'قابل سفارش در دو چیدمان زنانه و مردانه' },
    ],
    faqs: [
      {
        question: 'آیا کارت یادداشت هم داخل باکس قرار می‌گیرد؟',
        answer: 'در طراحی نمونه این باکس هدیه، فضای مخصوص کارت یادداشت در داخل درب جعبه در نظر گرفته شده است.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
