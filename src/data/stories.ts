import type { CategoryId } from './categories';

import strollerTravelImg from '../assets/images/product_stroller_travel_1798357194617.jpg';
import carSeatImg from '../assets/images/product_car_seat_1798357195649.jpg';
import babyHygieneImg from '../assets/images/product_baby_hygiene_1798357195244.jpg';
import feedingSetImg from '../assets/images/product_feeding_set_1798357195253.jpg';
import cribBeddingImg from '../assets/images/product_crib_bedding_1798357195863.jpg';
import babyBathSvg from '../assets/images/product_baby_bath.svg';
import babyRomperSvg from '../assets/images/product_baby_romper.svg';
import layetteBundleSvg from '../assets/images/product_layette_bundle.svg';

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
  thumbnail: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-stroller',
    title: 'سرویس کالسکه',
    thumbnail: strollerTravelImg,
    badge: 'محبوب',
    slides: [
      {
        id: 'st-1-1',
        headline: 'سرویس‌های کالسکه ایرانی و خارجی',
        caption: 'ترکیب وزن سبک، کمک‌فنرهای نرم و کمربند ایمنی پنج‌نقطه‌ای برای آسایش نوزاد.',
        accentLabel: 'کالسکه و حمل‌ونقل',
        targetProductId: 'mm-stroller-trio',
        gradientClass: 'from-[#0d3c41] via-[#12555c] to-[#0e8d95]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و نسخه دو یا سه تکه',
        caption: 'مشخصات، ابعاد و مقایسه موجودی نسخه‌ها را در صفحه محصول ببینید.',
        accentLabel: 'راهنمای انتخاب',
        targetProductId: 'mm-stroller-trio',
        gradientClass: 'from-[#0d3c41] via-[#0f4d54] to-[#1a727a]',
      },
    ],
  },
  {
    id: 'story-carseat',
    title: 'کریر و خودرو',
    thumbnail: carSeatImg,
    slides: [
      {
        id: 'st-2-1',
        headline: 'سفر ایمن از نخستین روز تولد',
        caption: 'کریر ارگونومیک با محافظ سر و گردن و پارچه تنفس‌پذیر ضدتعریق.',
        accentLabel: 'ایمنی کودک',
        targetProductId: 'mm-car-seat-ergo',
        gradientClass: 'from-[#173e43] via-[#22585e] to-[#0d3c41]',
      },
    ],
  },
  {
    id: 'story-hygiene',
    title: 'لوازم بهداشتی',
    thumbnail: babyHygieneImg,
    badge: 'ویژه',
    slides: [
      {
        id: 'st-3-1',
        headline: 'مراقبت ملایم برای پوست لطیف نوزاد',
        caption: 'ست‌های شامپو، لوسیون، برس چوبی و حوله نرم پنبه‌ای برای روتین روزانه.',
        accentLabel: 'بهداشت و مراقبت',
        targetProductId: 'mm-hygiene-gift-set',
        gradientClass: 'from-[#0e4e54] via-[#136c73] to-[#2e858b]',
      },
    ],
  },
  {
    id: 'story-feeding',
    title: 'شیشه شیر',
    thumbnail: feedingSetImg,
    slides: [
      {
        id: 'st-4-1',
        headline: 'تغذیه راحت با شیشه پیرکس ضدنفخ',
        caption: 'در دو ظرفیت ۱۲۰ و ۲۴۰ میلی‌لیتر همراه با پیشبند سیلیکونی قابل شستشو.',
        accentLabel: 'تغذیه نوزاد',
        targetProductId: 'mm-feeding-bottle-set',
        gradientClass: 'from-[#0e4c50] via-[#166d72] to-[#3f9d9e]',
      },
    ],
  },
  {
    id: 'story-sleep',
    title: 'خواب نوزاد',
    thumbnail: cribBeddingImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-5-1',
        headline: 'تشک لانه‌زنبوری و سرویس خواب نخی',
        caption: 'طراحی لطیف با رنگ‌های آرامش‌بخش کرم، آبی‌سبز و صورتی کمرنگ.',
        accentLabel: 'خواب و استراحت',
        targetProductId: 'mm-sleep-nest-set',
        gradientClass: 'from-[#164247] via-[#1d5e66] to-[#7a4b5d]',
      },
    ],
  },
  {
    id: 'story-clothing',
    title: 'پوشاک نوزاد',
    thumbnail: babyRomperSvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'سرهمی و کلاه ۱۰۰٪ نخ‌پنبه',
        caption: 'دوخت لطیف و دکمه‌های بدون نیکل برای آرامش و تعویض آسان لباس نوزاد.',
        accentLabel: 'پوشاک و اکسسوری',
        targetProductId: 'mm-baby-romper',
        gradientClass: 'from-[#5a3b48] via-[#7c4d60] to-[#0e6b72]',
      },
    ],
  },
  {
    id: 'story-bath',
    title: 'حمام کودک',
    thumbnail: babyBathSvg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'وان ارگونومیک با دماسنج ایمنی',
        caption: 'کنترل آسان دمای آب و دریچه تخلیه سریع برای استحمام راحت نوزاد.',
        accentLabel: 'ملزومات حمام',
        targetProductId: 'mm-baby-bathtub',
        gradientClass: 'from-[#0d3c41] via-[#126269] to-[#4fa4aa]',
      },
    ],
  },
  {
    id: 'story-layette',
    title: 'کیف سیسمونی',
    thumbnail: layetteBundleSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'نظم‌دهی کامل وسایل نوزاد در سفر',
        caption: 'جیب عایق شیشه‌شیر، رویه ضدآب و قلاب اتصال به دسته کالسکه.',
        accentLabel: 'لوازم سیسمونی',
        targetProductId: 'mm-layette-bag',
        gradientClass: 'from-[#0e3d42] via-[#185d64] to-[#6a4857]',
      },
    ],
  },
];
