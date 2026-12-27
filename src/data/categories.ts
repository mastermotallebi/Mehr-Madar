export type CategoryId =
  | 'all'
  | 'strollers'
  | 'car-seats'
  | 'hygiene'
  | 'feeding'
  | 'sleep'
  | 'clothing'
  | 'bath'
  | 'layette';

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
    description: 'نمایش تمام لوازم سیسمونی، کالسکه، مراقبت و تغذیه نوزاد در فروشگاه مهر مادر',
  },
  {
    id: 'strollers',
    title: 'سرویس کالسکه ایرانی و خارجی',
    shortTitle: 'کالسکه',
    description: 'سرویس‌های کالسکه مسافرتی، دو تکه و سه تکه با تمرکز بر ایمنی و راحتی حرکت',
  },
  {
    id: 'car-seats',
    title: 'کریر و صندلی خودرو کودک',
    shortTitle: 'کریر و خودرو',
    description: 'کریرهای ارگونومیک و صندلی‌های ایمنی خودرو با روکش تنفس‌پذیر',
  },
  {
    id: 'hygiene',
    title: 'لوازم بهداشتی و مراقبتی نوزاد',
    shortTitle: 'بهداشتی',
    description: 'ست شوینده، لوسیون، برس طبیعی، تب‌سنج و ابزار مراقبت ملایم پوست نوزاد',
  },
  {
    id: 'feeding',
    title: 'لوازم تغذیه نوزاد',
    shortTitle: 'تغذیه',
    description: 'شیشه‌شیرهای شیشه‌ای ضدنفخ، سرشیشه سیلیکونی و پیشبند نرم',
  },
  {
    id: 'sleep',
    title: 'لوازم خواب و استراحت',
    shortTitle: 'خواب',
    description: 'تشک لانه‌زنبوری، لحاف و سرویس خواب نخی ضدحساسیت نوزاد',
  },
  {
    id: 'clothing',
    title: 'پوشاک و اکسسوری نوزاد',
    shortTitle: 'پوشاک',
    description: 'سرهمی و کلاه نخی لطیف همراه با عروسک‌ها و اکسسوری‌های دوست‌داشتنی',
  },
  {
    id: 'bath',
    title: 'ملزومات حمام کودک',
    shortTitle: 'حمام',
    description: 'وان ارگونومیک نوزاد، دماسنج آب و حوله‌های نرم پنبه‌ای',
  },
  {
    id: 'layette',
    title: 'لوازم سیسمونی',
    shortTitle: 'سیسمونی',
    description: 'کیف‌های نظم‌دهنده، قنداق فرنگی و بسته‌های کاربردی آماده سیسمونی',
  },
];
