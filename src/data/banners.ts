import type { CategoryId } from './categories';

import heroNurseryImg from '../assets/images/hero_nursery_stroller_1798357194430.jpg';
import strollerTravelImg from '../assets/images/product_stroller_travel_1798357194617.jpg';
import carSeatImg from '../assets/images/product_car_seat_1798357195649.jpg';
import babyHygieneImg from '../assets/images/product_baby_hygiene_1798357195244.jpg';
import feedingSetImg from '../assets/images/product_feeding_set_1798357195253.jpg';
import cribBeddingImg from '../assets/images/product_crib_bedding_1798357195863.jpg';
import babyBathSvg from '../assets/images/product_baby_bath.svg';
import layetteBundleSvg from '../assets/images/product_layette_bundle.svg';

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
    id: 'slide-stroller-nursery',
    eyebrow: 'فروشگاه سیسمونی مهر مادر · Mehr Madar',
    title: 'سیسمونی آرام، لطیف و ایمن برای نوزاد شما',
    subtitle:
      'عرضه سرویس کالسکه ایرانی و خارجی، کریر و لوازم بهداشتی منتخب با تمرکز بر کیفیت و راحتی والدین',
    ctaLabel: 'مشاهده سرویس کالسکه',
    targetProductId: 'mm-stroller-trio',
    image: heroNurseryImg,
    gradientBg: 'from-[#0d3c41] via-[#12555c] to-[#1a727a]',
  },
  {
    id: 'slide-hygiene',
    eyebrow: 'مراقبت ملایم روزانه',
    title: 'لوازم بهداشتی و حمام نوزاد',
    subtitle:
      'مجموعه شوینده ملایم، لوسیون، برس چوبی، وان ارگونومیک و ابزارهای ایمن مناسب پوست حساس کودک',
    ctaLabel: 'مشاهده لوازم بهداشتی',
    targetCategory: 'hygiene',
    image: babyHygieneImg,
    gradientBg: 'from-[#0d3c41] via-[#0e6b72] to-[#3a8f96]',
  },
  {
    id: 'slide-sleep',
    eyebrow: 'خواب آرام نوزاد',
    title: 'سرویس خواب نخی و تشک لانه‌زنبوری',
    subtitle:
      'پارچه‌های لطیف، تنفس‌پذیر و ضدحساسیت در رنگ‌های آرامش‌بخش سبزآبی و صورتی ملایم',
    ctaLabel: 'مشاهده سرویس خواب',
    targetProductId: 'mm-sleep-nest-set',
    image: cribBeddingImg,
    gradientBg: 'from-[#164247] via-[#1d5e66] to-[#7a4b5d]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-strollers',
    tag: 'ایرانی و خارجی',
    title: 'سرویس کالسکه',
    subtitle: 'سه‌تکه، دو تکه و مسافرتی',
    categoryId: 'strollers',
    image: strollerTravelImg,
    surfaceGradient: 'from-[#0d3c41] via-[#0f5860] to-[#0e8d95]',
  },
  {
    id: 'quad-car-seat',
    tag: 'ایمنی در سفر',
    title: 'کریر و صندلی خودرو',
    subtitle: 'طراحی ارگونومیک و تنفس‌پذیر',
    categoryId: 'car-seats',
    image: carSeatImg,
    surfaceGradient: 'from-[#173e43] via-[#22585e] to-[#3b7f84]',
  },
  {
    id: 'quad-hygiene',
    tag: 'مراقبت پوست نوزاد',
    title: 'لوازم بهداشتی',
    subtitle: 'شوینده ملایم و ابزار مراقبت',
    categoryId: 'hygiene',
    image: babyHygieneImg,
    surfaceGradient: 'from-[#0e4e54] via-[#136c73] to-[#4fa4aa]',
  },
  {
    id: 'quad-feeding',
    tag: 'تغذیه سالم و راحت',
    title: 'تغذیه و حمام',
    subtitle: 'شیشه‌شیر ضدنفخ و پیشبند نرم',
    categoryId: 'feeding',
    image: feedingSetImg,
    surfaceGradient: 'from-[#5a3b48] via-[#7c4d60] to-[#0e8d95]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-chicco', name: 'Chicco', subtitle: 'کالسکه و مراقبت نوزاد' },
  { id: 'b-mustela', name: 'Mustela', subtitle: 'مراقبت پوست کودک' },
  { id: 'b-avent', name: 'Philips Avent', subtitle: 'لوازم تغذیه نوزاد' },
  { id: 'b-delijan', name: 'دلیجان', subtitle: 'سرویس کالسکه ایرانی' },
  { id: 'b-maxicosi', name: 'Maxi-Cosi', subtitle: 'کریر و صندلی خودرو' },
  { id: 'b-beaba', name: 'Béaba', subtitle: 'ملزومات تغذیه و حمام' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-sebamed', name: 'Sebamed Baby', subtitle: 'بهداشتی پوست حساس' },
  { id: 'b-nuk', name: 'NUK', subtitle: 'شیشه‌شیر و پستانک' },
  { id: 'b-ashoor', name: 'آشور', subtitle: 'پوشاک نخی نوزاد' },
  { id: 'b-dandeli', name: 'دانه‌لی', subtitle: 'سرویس خواب سیسمونی' },
  { id: 'b-joie', name: 'Joie', subtitle: 'کالسکه مسافرتی و ایمنی' },
  { id: 'b-canpol', name: 'Canpol', subtitle: 'اکسسوری مراقبتی کودک' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-layette',
    title: 'پک‌های کامل و کیف سیسمونی',
    subtitle: 'چیدمان کاربردی برای بیمارستان و ماه‌های اول',
    categoryId: 'layette',
    image: layetteBundleSvg,
  },
  {
    id: 'spot-bath',
    title: 'ملزومات حمام و آرامش نوزاد',
    subtitle: 'وان ارگونومیک، دماسنج آب و حوله‌های لطیف نخی',
    categoryId: 'bath',
    image: babyBathSvg,
  },
];
