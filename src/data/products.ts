import type { CategoryId } from './categories';

import strollerTravelImg from '../assets/images/product_stroller_travel_1798357194617.jpg';
import carSeatImg from '../assets/images/product_car_seat_1798357195649.jpg';
import babyHygieneImg from '../assets/images/product_baby_hygiene_1798357195244.jpg';
import feedingSetImg from '../assets/images/product_feeding_set_1798357195253.jpg';
import cribBeddingImg from '../assets/images/product_crib_bedding_1798357195863.jpg';
import babyRomperSvg from '../assets/images/product_baby_romper.svg';
import babyBathSvg from '../assets/images/product_baby_bath.svg';
import layetteBundleSvg from '../assets/images/product_layette_bundle.svg';
import compactStrollerSvg from '../assets/images/product_stroller_compact.svg';
import plushToySvg from '../assets/images/product_plush_toy.svg';
import careKitSvg from '../assets/images/product_care_kit.svg';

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
  origin: 'ایرانی' | 'خارجی';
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

export const PRODUCT_BRANDS: string[] = [
  'چیکو (نمونه خارجی)',
  'موستلا (نمونه خارجی)',
  'دلیجان (نمونه ایرانی)',
  'فیلیپس آونت (نمونه خارجی)',
  'مهر مادر (انتخاب نمایشی)',
];

export const PRODUCTS: Product[] = [
  {
    id: 'mm-stroller-trio',
    title: 'سرویس کالسکه و کریر مسافرتی سه‌تکه مهر مادر (طرح خارجی)',
    englishModel: 'Mehr Madar Travel Trio',
    brandName: 'چیکو (نمونه خارجی)',
    origin: 'خارجی',
    categoryId: 'strollers',
    categoryLabel: 'سرویس کالسکه ایرانی و خارجی',
    image: strollerTravelImg,
    gallery: [strollerTravelImg, carSeatImg, compactStrollerSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'سرویس کالسکه با فریم آلومینیومی سبک، کریکات راحت، کمک‌فنرهای نرم و کمربند ایمنی پنج‌نقطه‌ای (مشخصات نمایشی).',
    fullDescription:
      'این محصول به‌عنوان نمونه در پیش‌نمایش فروشگاه سیسمونی مهر مادر قرار گرفته است. ترکیب رنگ آرام‌بخش بژ و سبزآبی ملایم، سبد خرید جادار زیر نشیمن و امکان تنظیم زاویه خواب برای نوزادان از بدو تولد، تجربه‌ای راحت برای پیاده‌روی والدین فراهم می‌کند.',
    variants: [
      {
        id: 'trio-sage-2pc',
        label: 'بژ و سبزآبی · سرویس دو تکه',
        colorName: 'بژ و سبزآبی',
        colorHex: '#6ca6a9',
        optionGroupLabel: 'ترکیب سرویس',
        optionValue: 'دو تکه (کالسکه + کریکات)',
        price: 28500000,
        originalPrice: 31200000,
        stock: 6,
        image: strollerTravelImg,
      },
      {
        id: 'trio-sage-3pc',
        label: 'بژ و سبزآبی · سرویس سه تکه با کریر',
        colorName: 'بژ و سبزآبی',
        colorHex: '#6ca6a9',
        optionGroupLabel: 'ترکیب سرویس',
        optionValue: 'سه تکه (کالسکه + کریکات + کریر)',
        price: 36900000,
        originalPrice: 39800000,
        stock: 3,
        image: strollerTravelImg,
      },
      {
        id: 'trio-cream-3pc',
        label: 'کرم استخوانی · سرویس سه تکه با کریر',
        colorName: 'کرم استخوانی',
        colorHex: '#d8cbb8',
        optionGroupLabel: 'ترکیب سرویس',
        optionValue: 'سه تکه (کالسکه + کریکات + کریر)',
        price: 36900000,
        stock: 2,
        image: strollerTravelImg,
      },
    ],
    specs: [
      { label: 'کشور سازنده / نوع', value: 'نمونه خارجی (قابل مقایسه با مدل‌های ایرانی)' },
      { label: 'گروه سنی مناسب', value: 'بدو تولد تا حدود ۳ سالگی (حداکثر ۱۵ کیلوگرم)' },
      { label: 'جنس اسکلت و فریم', value: 'آلومینیوم سبک مقاوم در برابر ضربه' },
      { label: 'کمربند ایمنی', value: 'پنج‌نقطه‌ای با محافظ شانه‌ای نرم' },
      { label: 'سایه‌بان', value: 'قابل تنظیم با دریچه تنفسی مشبک' },
      { label: 'نوع نمایش اطلاعات', value: 'داده نمونه جهت پیش‌نمایش فروشگاه' },
    ],
    faqs: [
      {
        question: 'آیا کریر سرویس سه تکه به عنوان صندلی خودرو هم استفاده می‌شود؟',
        answer: 'در نمونه معرفی‌شده، کریر قابلیت نصب روی اسکلت کالسکه و صندلی عقب خودرو را با کمربند ایمنی دارد. پیش از خرید واقعی، تطابق استاندارد خودرو باید بررسی شود.',
      },
      {
        question: 'آیا پارچه کالسکه قابل شستشو است؟',
        answer: 'بله، روکش‌های پارچه‌ای در مدل‌های استاندارد به‌راحتی جدا شده و با آب سرد قابل شستشو هستند.',
      },
    ],
  },
  {
    id: 'mm-car-seat-ergo',
    title: 'کریر و صندلی خودرو نوزاد با تشکچه ارگونومیک ضدتعریق',
    englishModel: 'Ergo Safe Carrier',
    brandName: 'چیکو (نمونه خارجی)',
    origin: 'خارجی',
    categoryId: 'car-seats',
    categoryLabel: 'کریر و صندلی خودرو کودک',
    image: carSeatImg,
    gallery: [carSeatImg, strollerTravelImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کریر ایمن با محافظ سر و گردن نوزاد، روکش نخی تنفس‌پذیر و دسته حمل چندحالته (اطلاعات نمایشی).',
    fullDescription:
      'کریر ارگونومیک مهر مادر برای محافظت ملایم از ستون فقرات نوزاد در ماه‌های نخست طراحی شده است. تشکچه دوبل داخلی به راحتی قابل شستشو بوده و سایه‌بان کشویی از چشم نوزاد در برابر نور مستقیم محافظت می‌کند.',
    variants: [
      {
        id: 'car-teal-cream',
        label: 'سبزآبی تیره و کرم',
        colorName: 'سبزآبی تیره',
        colorHex: '#2f5d62',
        optionGroupLabel: 'گروه وزنی',
        optionValue: '۰ تا ۱۳ کیلوگرم (گروه 0+)',
        price: 7450000,
        originalPrice: 8200000,
        stock: 8,
        image: carSeatImg,
      },
      {
        id: 'car-stone-cream',
        label: 'طوسی سنگی و کرم',
        colorName: 'طوسی سنگی',
        colorHex: '#7e8c8d',
        optionGroupLabel: 'گروه وزنی',
        optionValue: '۰ تا ۱۳ کیلوگرم (گروه 0+)',
        price: 7650000,
        stock: 5,
        image: carSeatImg,
      },
    ],
    specs: [
      { label: 'گروه سنی و وزنی', value: 'بدو تولد تا ۱۳ کیلوگرم (تقریباً ۱۲ ماهگی)' },
      { label: 'محافظت جانبی', value: 'دیواره‌های ضربه‌گیر کناری و بالشک نگهدارنده سر' },
      { label: 'نحوه نصب در خودرو', value: 'نصب رو به عقب با کمربند ایمنی یا بیس ایزوفیکس' },
      { label: 'پارچه و روکش', value: 'ضدتعریق و تنفس‌پذیر با قابلیت جداسازی' },
    ],
    faqs: [
      {
        question: 'بهترین جهت نصب کریر برای نوزاد زیر یک سال چیست؟',
        answer: 'برای ایمنی بیشتر سر و گردن نوزاد، کریر باید همیشه رو به عقب خودرو و روی صندلی عقب نصب شود.',
      },
    ],
  },
  {
    id: 'mm-hygiene-gift-set',
    title: 'ست کامل لوازم بهداشتی و مراقبت پوست نوزاد (شامپو، لوسیون و برس)',
    englishModel: 'Gentle Care Hygiene Set',
    brandName: 'موستلا (نمونه خارجی)',
    origin: 'خارجی',
    categoryId: 'hygiene',
    categoryLabel: 'لوازم بهداشتی و مراقبتی نوزاد',
    image: babyHygieneImg,
    gallery: [babyHygieneImg, careKitSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب والدین',
    bestSellerRank: 3,
    shortDescription:
      'مجموعه ملایم شوینده سر و بدن، لوسیون مرطوب‌کننده، برس چوبی نرم، اسفنج دریایی و حوله نخی (نمونه).',
    fullDescription:
      'پوست لطیف نوزاد به مراقبت روزانه با محصولات فاقد مواد حساسیت‌زا نیاز دارد. این ست هدیه و سیسمونی نمایشی شامل اقلام کاربردی برای استحمام و نگهداری پوست کودک است.',
    variants: [
      {
        id: 'hyg-5pc-aqua',
        label: 'پک ۵ تکه · مناسب پوست معمولی',
        colorName: 'آبی ملایم و سفید',
        colorHex: '#a5d7d5',
        optionGroupLabel: 'نوع بسته',
        optionValue: 'پک ۵ تکه (۲۵۰ میلی‌لیتر)',
        price: 2380000,
        originalPrice: 2690000,
        stock: 15,
        image: babyHygieneImg,
      },
      {
        id: 'hyg-5pc-sensitive',
        label: 'پک ۵ تکه · مخصوص پوست حساس',
        colorName: 'سفید طبیعی',
        colorHex: '#e7ecee',
        optionGroupLabel: 'نوع بسته',
        optionValue: 'پک ۵ تکه (ضدحساسیت)',
        price: 2640000,
        stock: 9,
        image: babyHygieneImg,
      },
    ],
    specs: [
      { label: 'اقلام داخل بسته', value: 'شامپو سر و بدن، لوسیون، برس چوبی، اسفنج نرم و حوله' },
      { label: 'حجم بطری‌ها', value: '۲۵۰ میلی‌لیتر (مشخصات نمونه)' },
      { label: 'ویژگی مراقبتی', value: 'فرمولاسیون ملایم مناسب پوست لطیف نوزاد' },
      { label: 'توجه مهم', value: 'ترکیبات و تاریخ انقضا در خرید واقعی استعلام شود' },
    ],
    faqs: [
      {
        question: 'آیا برس چوبی برای موهای ظریف نوزاد مناسب است؟',
        answer: 'بله، الیاف بسیار نرم برس به پوست سر حساس نوزاد آسیبی نمی‌رساند و برای ماساژ ملایم مناسب است.',
      },
    ],
  },
  {
    id: 'mm-feeding-bottle-set',
    title: 'ست شیشه شیر شیشه‌ای ضدنفخ همراه سرشیشه یدک و پیشبند سیلیکونی',
    englishModel: 'Anti-Colic Glass Set',
    brandName: 'فیلیپس آونت (نمونه خارجی)',
    origin: 'خارجی',
    categoryId: 'feeding',
    categoryLabel: 'لوازم تغذیه نوزاد',
    image: feedingSetImg,
    gallery: [feedingSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شیشه‌شیر پیرکس ۲۴۰ میلی‌لیتر با دریچه ضدنفخ، سرشیشه سیلیکونی نرم و پیشبند قابل شستشو (نمونه).',
    fullDescription:
      'شیشه‌های مقاوم در برابر حرارت با طراحی ارگونومیک و سرشیشه منعطف شبیه به بافت طبیعی، تغذیه راحت‌تری را برای نوزاد فراهم می‌کنند و به آسانی استریل می‌شوند.',
    variants: [
      {
        id: 'feed-240-mint',
        label: 'نعنایی ملایم · ظرفیت ۲۴۰ میلی‌لیتر',
        colorName: 'نعنایی ملایم',
        colorHex: '#a7dfd8',
        optionGroupLabel: 'حجم شیشه شیر',
        optionValue: '240ml (۱ تا ۶ ماه)',
        price: 1490000,
        originalPrice: 1720000,
        stock: 20,
        image: feedingSetImg,
      },
      {
        id: 'feed-120-mint',
        label: 'نعنایی ملایم · ظرفیت ۱۲۰ میلی‌لیتر',
        colorName: 'نعنایی ملایم',
        colorHex: '#a7dfd8',
        optionGroupLabel: 'حجم شیشه شیر',
        optionValue: '120ml (۰ تا ۳ ماه)',
        price: 1290000,
        stock: 11,
        image: feedingSetImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'شیشه مقاوم در برابر تغییر دما (فاقد BPA)' },
      { label: 'جنس سرشیشه', value: 'سیلیکون نرم بهداشتی با سوپاپ ضدنفخ' },
      { label: 'اقلام همراه', value: 'شیشه شیر، سرشیشه اضافی و پیشبند سیلیکونی جیب‌دار' },
      { label: 'شستشو', value: 'قابل استریل با بخار و آب جوش' },
    ],
    faqs: [
      {
        question: 'پیشبند سیلیکونی در چه سنی کاربرد دارد؟',
        answer: 'در زمان تغذیه کمکی و پس از ۶ ماهگی با بند قابل تنظیم و جیب جمع‌کننده بسیار کاربردی است.',
      },
    ],
  },
  {
    id: 'mm-sleep-nest-set',
    title: 'تشک لانه‌زنبوری و سرویس خواب چهارفصل نخی ارگانیک نوزاد',
    englishModel: 'Organic Cotton Baby Nest',
    brandName: 'مهر مادر (انتخاب نمایشی)',
    origin: 'ایرانی',
    categoryId: 'sleep',
    categoryLabel: 'لوازم خواب و استراحت',
    image: cribBeddingImg,
    gallery: [cribBeddingImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'سرویس خواب نرم و تنفس‌پذیر در رنگ‌های آرامش‌بخش کرم، آبی‌سبز و صورتی کمرنگ با الیاف ضدحساسیت.',
    fullDescription:
      'طراحی لبه‌دار تشک لانه‌زنبوری حس امنیت و آغوش مادر را برای استراحت کوتاه نوزاد تداعی می‌کند. پارچه پنبه‌ای چهارفصل و دوخت دقیق لبه، جریان هوا را حفظ کرده و برای پوست نوزاد لطیف است.',
    variants: [
      {
        id: 'sleep-cream-teal',
        label: 'کرم، آبی‌سبز و صورتی ملایم',
        colorName: 'کرم و آبی‌سبز',
        colorHex: '#7eb2b4',
        optionGroupLabel: 'ترکیب سرویس',
        optionValue: 'تشک + لحاف + بالش فرم‌دهنده',
        price: 3450000,
        originalPrice: 3890000,
        stock: 7,
        image: cribBeddingImg,
      },
      {
        id: 'sleep-blush-cream',
        label: 'کرم و صورتی پودری',
        colorName: 'صورتی پودری',
        colorHex: '#dba5b4',
        optionGroupLabel: 'ترکیب سرویس',
        optionValue: 'تشک + لحاف + بالش فرم‌دهنده',
        price: 3450000,
        stock: 4,
        image: cribBeddingImg,
      },
    ],
    specs: [
      { label: 'جنس روکش', value: 'نخ‌پنبه ۱۰۰ درصد تنفس‌پذیر (اطلاعات نمایشی)' },
      { label: 'مناسب برای', value: 'نوزادان بدو تولد تا حدود ۹ ماهگی' },
      { label: 'الیاف داخلی', value: 'ضدحساسیت با قابلیت حفظ فرم پس از شستشو' },
      { label: 'ابعاد تقریبی', value: '۹۰ × ۵۵ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا سرویس خواب قابل شستشو در ماشین لباسشویی است؟',
        answer: 'بله، شستشو با برنامه ملایم لباس کودک و دمای حداکثر ۳۰ درجه سانتی‌گراد پیشنهاد می‌شود.',
      },
    ],
  },
  {
    id: 'mm-stroller-compact',
    title: 'کالسکه عصایی مسافرتی سبک تاشو مدل دلیجان (طرح ایرانی)',
    englishModel: 'Compact Travel Stroller',
    brandName: 'دلیجان (نمونه ایرانی)',
    origin: 'ایرانی',
    categoryId: 'strollers',
    categoryLabel: 'سرویس کالسکه ایرانی و خارجی',
    image: compactStrollerSvg,
    gallery: [compactStrollerSvg, strollerTravelImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کالسکه جمع‌وجور و اقتصادی مناسب سفرهای شهری و صندوق‌عقب خودروهای کوچک با قابلیت جمع‌شدن سریع.',
    fullDescription:
      'اگر به دنبال کالسکه‌ای سبک و خوش‌قیمت ایرانی برای استفاده روزمره یا سفر هستید، این مدل نمونه تمام امکانات ضروری شامل کمربند پنج‌نقطه‌ای، سایه‌بان و سبد خرید زیرین را در وزنی سبک ارائه می‌دهد.',
    variants: [
      {
        id: 'cmp-teal',
        label: 'سبزآبی و کرم',
        colorName: 'سبزآبی',
        colorHex: '#0e8d95',
        optionGroupLabel: 'نوع چرخ',
        optionValue: 'چرخ‌های چرخشی قفل‌دار',
        price: 8900000,
        originalPrice: 9700000,
        stock: 9,
        image: compactStrollerSvg,
      },
      {
        id: 'cmp-blush',
        label: 'صورتی چرک و کرم',
        colorName: 'صورتی چرک',
        colorHex: '#d96b90',
        optionGroupLabel: 'نوع چرخ',
        optionValue: 'چرخ‌های چرخشی قفل‌دار',
        price: 8900000,
        stock: 5,
        image: compactStrollerSvg,
      },
    ],
    specs: [
      { label: 'کشور سازنده', value: 'ایران (نمونه نمایشی)' },
      { label: 'وزن تقریبی', value: '۶.۵ کیلوگرم' },
      { label: 'سیستم جمع‌شدن', value: 'کتابی / مسافرتی با قفل ایمنی' },
      { label: 'گروه سنی', value: '۶ ماه تا ۴ سالگی' },
    ],
    faqs: [],
  },
  {
    id: 'mm-care-grooming-kit',
    title: 'کیف مانیکور و مراقبت بهداشتی نوزاد (ناخن‌گیر، برس و تب‌سنج)',
    englishModel: 'Baby Grooming & Care Kit',
    brandName: 'موستلا (نمونه خارجی)',
    origin: 'خارجی',
    categoryId: 'hygiene',
    categoryLabel: 'لوازم بهداشتی و مراقبتی نوزاد',
    image: careKitSvg,
    gallery: [careKitSvg, babyHygieneImg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'جعبه نظم‌دهنده کامل ابزار مراقبت روزانه نوزاد شامل ناخن‌گیر سرگرد، برس چوبی، مسواک انگشتی و تب‌سنج.',
    fullDescription:
      'تمام ابزارهای ضروری بهداشت روزمره نوزاد در یک کیف جمع‌وجور و قابل شستشو گردآوری شده است تا در خانه یا سفر همیشه در دسترس والدین باشد.',
    variants: [
      {
        id: 'kit-std-aqua',
        label: 'ست کامل ۴ قلمی · رنگ سبزآبی',
        colorName: 'سبزآبی و کرم',
        colorHex: '#5bc0c8',
        optionGroupLabel: 'تعداد اقلام',
        optionValue: '۴ قلم داخل کیف نگهداری',
        price: 980000,
        originalPrice: 1150000,
        stock: 18,
        image: careKitSvg,
      },
    ],
    specs: [
      { label: 'اقلام داخل کیف', value: 'ناخن‌گیر ایمن، برس نرم، مسواک سیلیکونی انگشتی، تب‌سنج دیجیتال' },
      { label: 'ایمنی لبه‌ها', value: 'طراحی با سری گرد مناسب انگشتان ظریف نوزاد' },
      { label: 'جنس کیف', value: 'قابل شستشو و سبک برای حمل در کیف سیسمونی' },
    ],
    faqs: [],
  },
  {
    id: 'mm-baby-romper',
    title: 'ست سرهمی و کلاه نخی ضدحساسیت نوزاد مدل قلب کوچک',
    englishModel: 'Cotton Romper & Hat Set',
    brandName: 'مهر مادر (انتخاب نمایشی)',
    origin: 'ایرانی',
    categoryId: 'clothing',
    categoryLabel: 'پوشاک و اکسسوری نوزاد',
    image: babyRomperSvg,
    gallery: [babyRomperSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'سرهمی دکمه‌دار نرم با یقه و مچ سبزآبی همراه با کلاه صورتی ملایم مناسب استفاده روزانه و بیمارستانی.',
    fullDescription:
      'الیاف ۱۰۰ درصد پنبه، دکمه‌های فشاری بدون نیکل در قسمت جلو و دوخت صاف داخلی باعث می‌شود تعویض لباس نوزاد ساده و بدون ایجاد حساسیت روی پوست باشد.',
    variants: [
      {
        id: 'romp-0-3',
        label: 'سایز ۰ تا ۳ ماه · سفید و سبزآبی',
        colorName: 'سفید و سبزآبی',
        colorHex: '#0e8d95',
        optionGroupLabel: 'سایز نوزاد',
        optionValue: 'سایز ۱ (۰ تا ۳ ماه)',
        price: 690000,
        originalPrice: 790000,
        stock: 14,
        image: babyRomperSvg,
      },
      {
        id: 'romp-3-6',
        label: 'سایز ۳ تا ۶ ماه · سفید و صورتی',
        colorName: 'سفید و صورتی',
        colorHex: '#e89ab4',
        optionGroupLabel: 'سایز نوزاد',
        optionValue: 'سایز ۲ (۳ تا ۶ ماه)',
        price: 740000,
        stock: 10,
        image: babyRomperSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'نخ‌پنبه ۱۰۰ درصد ضدحساسیت' },
      { label: 'اقلام ست', value: 'سرهمی آستین‌بلند جوراب‌دار + کلاه نرم' },
      { label: 'بسته‌شدن', value: 'دکمه‌های فشاری ملایم سراسری' },
    ],
    faqs: [],
  },
  {
    id: 'mm-baby-bathtub',
    title: 'وان حمام ارگونومیک کودک همراه دماسنج و توری نگه‌دارنده',
    englishModel: 'Ergonomic Baby Bathtub',
    brandName: 'دلیجان (نمونه ایرانی)',
    origin: 'ایرانی',
    categoryId: 'bath',
    categoryLabel: 'ملزومات حمام کودک',
    image: babyBathSvg,
    gallery: [babyBathSvg, babyHygieneImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'وان سبک و ایمن با دریچه تخلیه آب، لبه‌های نرم ضدلغزش و دماسنج داخلی مناسب از بدو تولد.',
    fullDescription:
      'طراحی ارگونومیک وان حمام به والدین کمک می‌کند بدون خستگی و با اطمینان بیشتر، شستشوی آرامش‌بخش نوزاد را انجام دهند.',
    variants: [
      {
        id: 'bath-aqua-std',
        label: 'سفید با لبه سبزآبی',
        colorName: 'سفید و سبزآبی',
        colorHex: '#0e8d95',
        optionGroupLabel: 'ابعاد',
        optionValue: '۸۴ × ۴۸ × ۲۶ سانتی‌متر',
        price: 1650000,
        originalPrice: 1890000,
        stock: 11,
        image: babyBathSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'پلاستیک بهداشتی فاقد مواد مضر' },
      { label: 'امکانات ایمنی', value: 'دریچه تخلیه سریع، پایه ضدلغزش و دماسنج نشانگر' },
      { label: 'رده سنی', value: 'بدو تولد تا ۲ سالگی' },
    ],
    faqs: [],
  },
  {
    id: 'mm-layette-bag',
    title: 'کیف نظم‌دهنده سیسمونی و لوازم نوزاد قابل نصب روی کالسکه',
    englishModel: 'Layette Organizer Bag',
    brandName: 'مهر مادر (انتخاب نمایشی)',
    origin: 'ایرانی',
    categoryId: 'layette',
    categoryLabel: 'لوازم سیسمونی',
    image: layetteBundleSvg,
    gallery: [layetteBundleSvg, feedingSetImg],
    hasVariants: true,
    shortDescription:
      'کیف جادار ضدآب با جیب عایق شیشه‌شیر، قلاب اتصال به کالسکه و جای اختصاصی پوشک و دستمال مرطوب.',
    fullDescription:
      'یکی از کاربردی‌ترین اقلام هر سیسمونی کامل، کیفی منظم و سبک است که تمام ملزومات بیرون‌رفتن با نوزاد را بدون به‌هم‌ریختگی در خود جای می‌دهد.',
    variants: [
      {
        id: 'bag-teal',
        label: 'سبزآبی و سفید با بند چرمی',
        colorName: 'سبزآبی و سفید',
        colorHex: '#0e8d95',
        optionGroupLabel: 'حجم کیف',
        optionValue: 'سایز بزرگ (مناسب بیمارستان و سفر)',
        price: 1950000,
        originalPrice: 2250000,
        stock: 9,
        image: layetteBundleSvg,
      },
      {
        id: 'bag-blush',
        label: 'صورتی ملایم و سفید',
        colorName: 'صورتی ملایم',
        colorHex: '#d96b90',
        optionGroupLabel: 'حجم کیف',
        optionValue: 'سایز بزرگ (مناسب بیمارستان و سفر)',
        price: 1950000,
        stock: 6,
        image: layetteBundleSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'پارچه ضدآب قابل تمیزکردن با دستمال مرطوب' },
      { label: 'محفظه‌ها', value: '۲ جیب حرارتی شیشه‌شیر، فضای لباس، جای پوشک' },
      { label: 'نحوه حمل', value: 'دستی، دوشی و قابل آویز روی دسته کالسکه' },
    ],
    faqs: [],
  },
  {
    id: 'mm-plush-teddy',
    title: 'عروسک پارچه‌ای نرم و ضدحساسیت خرس مهربان مناسب اتاق کودک',
    englishModel: 'Soft Plush Teddy Bear',
    brandName: 'مهر مادر (انتخاب نمایشی)',
    origin: 'خارجی',
    categoryId: 'clothing',
    categoryLabel: 'پوشاک و اکسسوری نوزاد',
    image: plushToySvg,
    gallery: [plushToySvg],
    hasVariants: false,
    shortDescription:
      'عروسک مخملی لطیف با پاپیون سبزآبی، الیاف سبک و چشم‌های دوخته‌شده ایمن برای نوزاد.',
    fullDescription:
      'یک اکسسوری صمیمی و دوست‌داشتنی برای تکمیل چیدمان اتاق نوزاد و عکس‌های ماهگرد که کاملاً نرم و فاقد قطعات ریز جداشونده طراحی شده است.',
    variants: [
      {
        id: 'teddy-beige',
        label: 'کرم کاراملی با پاپیون سبزآبی',
        colorName: 'کرم کاراملی',
        colorHex: '#dfc3a7',
        optionGroupLabel: 'ارتفاع',
        optionValue: '۳۰ سانتی‌متر',
        price: 780000,
        stock: 14,
        image: plushToySvg,
      },
    ],
    specs: [
      { label: 'ارتفاع تقریبی', value: '۳۰ سانتی‌متر' },
      { label: 'الیاف', value: 'ضدحساسیت و قابل شستشو' },
      { label: 'ایمنی', value: 'بدون قطعات پلاستیکی ریز جداشونده' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
