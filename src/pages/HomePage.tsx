import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ArrowLeft, Baby, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { BRAND } from '../data/brand';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS, PRODUCT_BRANDS } from '../data/products';
import { QUAD_BANNERS, CATEGORY_SPOTLIGHT_BANNERS } from '../data/banners';
import { useStore } from '../context/StoreContext';
import { StoryBar } from '../components/StoryBar';
import { HeroSlider } from '../components/HeroSlider';
import { SectionHeader } from '../components/SectionHeader';
import { HorizontalProductCarousel } from '../components/HorizontalProductCarousel';
import { BestSellersGrid } from '../components/BestSellersGrid';
import { RecentlyViewedSection } from '../components/RecentlyViewedSection';
import { BrandsMarquee } from '../components/BrandsMarquee';
import { MagazineSection } from '../components/MagazineSection';
import { AdvantagesAndFooter } from '../components/AdvantagesAndFooter';
import { toPersianDigits } from '../utils/format';

import strollerTravelImg from '../assets/images/product_stroller_travel_1798357194617.jpg';

type PriceRangeId = 'all' | 'under-2m' | '2m-10m' | 'over-10m';
type OriginFilterId = 'all' | 'ایرانی' | 'خارجی';

const PRICE_RANGES: { id: PriceRangeId; label: string }[] = [
  { id: 'all', label: 'همه قیمت‌ها' },
  { id: 'under-2m', label: 'تا ۲ میلیون تومان' },
  { id: '2m-10m', label: '۲ تا ۱۰ میلیون تومان' },
  { id: 'over-10m', label: 'بالای ۱۰ میلیون تومان' },
];

export function HomePage() {
  const navigate = useNavigate();
  const { activeCategory, setActiveCategory } = useStore();
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedOrigin, setSelectedOrigin] = useState<OriginFilterId>('all');
  const [selectedPrice, setSelectedPrice] = useState<PriceRangeId>('all');

  const specialOffers = useMemo(
    () => PRODUCTS.filter((p) => p.isSpecialOffer),
    []
  );

  const filteredCatalog = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.categoryId !== activeCategory) return false;
      if (selectedBrand !== 'all' && p.brandName !== selectedBrand) return false;
      if (selectedOrigin !== 'all' && p.origin !== selectedOrigin) return false;
      const basePrice = p.variants[0]?.price ?? 0;
      if (selectedPrice === 'under-2m' && basePrice > 2000000) return false;
      if (selectedPrice === '2m-10m' && (basePrice < 2000000 || basePrice > 10000000)) return false;
      if (selectedPrice === 'over-10m' && basePrice <= 10000000) return false;
      return true;
    });
  }, [activeCategory, selectedBrand, selectedOrigin, selectedPrice]);

  const hygieneAndFeeding = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.categoryId === 'hygiene' ||
          p.categoryId === 'feeding' ||
          p.categoryId === 'bath'
      ),
    []
  );

  const hasActiveFilters =
    activeCategory !== 'all' ||
    selectedBrand !== 'all' ||
    selectedOrigin !== 'all' ||
    selectedPrice !== 'all';

  const resetFilters = () => {
    setActiveCategory('all');
    setSelectedBrand('all');
    setSelectedOrigin('all');
    setSelectedPrice('all');
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* 1. Circular Stories Row */}
      <StoryBar />

      {/* 2. Main Multi-Slide Hero Banner */}
      <HeroSlider />

      {/* 3. Calm Deep-Teal Special Offers Section with Top Curved Notch */}
      <section
        id="special-offers-section"
        className="relative bg-[var(--brand-dark)] text-white pt-10 pb-10 sm:pb-12"
      >
        {/* Top Aqua-White to Deep-Teal Curved Dip */}
        <div
          className="absolute top-0 inset-x-0 flex justify-center pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 44"
            className="w-full h-8 sm:h-11 text-[var(--brand-background)] fill-current"
            preserveAspectRatio="none"
          >
            <path d="M0,0 L1440,0 L1440,8 C1100,8 920,8 820,8 C760,8 745,38 720,38 C695,38 680,8 620,8 C520,8 340,8 0,8 Z" />
          </svg>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('quad-banners-section')}
          aria-label="رفتن به بخش بعدی"
          className="absolute top-1 left-1/2 -translate-x-1/2 z-10 w-8 h-6 flex items-center justify-center text-[var(--brand-primary)] hover:translate-y-0.5 transition-transform cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>

        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 pt-4">
          <div className="text-center mb-5 sm:mb-6">
            <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight">
              پیشنهادهای ویژه {BRAND.persianName}
            </h2>
            <p className="text-xs text-[#bde4e7] mt-1">
              منتخب سرویس کالسکه، کریر و لوازم بهداشتی نوزاد (اطلاعات و قیمت‌های نمونه)
            </p>
          </div>

          <div className="flex justify-end mb-4">
            <button
              type="button"
              onClick={() => {
                resetFilters();
                scrollToSection('catalog-section');
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#e2f4f5] hover:text-white transition-colors cursor-pointer"
            >
              <span>مشاهده همه</span>
              <span className="w-7 h-7 rounded-lg bg-white text-[var(--brand-dark)] inline-flex items-center justify-center">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>

          <HorizontalProductCarousel
            products={specialOffers}
            highlightFirst
            arrowTone="dark"
          />
        </div>
      </section>

      {/* 4. Four Brand Promo Cards (4-col desktop, 2x2 mobile) */}
      <section id="quad-banners-section" className="py-8 sm:py-10">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {QUAD_BANNERS.map((banner) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => {
                  setActiveCategory(banner.categoryId);
                  setSelectedBrand('all');
                  setSelectedOrigin('all');
                  setSelectedPrice('all');
                  scrollToSection('catalog-section');
                }}
                className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br ${banner.surfaceGradient} text-white text-right p-4 sm:p-5 h-44 sm:h-56 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all cursor-pointer`}
              >
                <div className="relative z-10 max-w-[75%]">
                  <span className="text-[10px] sm:text-xs font-semibold text-[#c5eff2]">
                    {banner.tag}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold mt-1 leading-snug">
                    {banner.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#e3f3f4] mt-1">
                    {banner.subtitle}
                  </p>
                </div>

                <div className="relative z-10 inline-flex items-center gap-1 text-[11px] font-bold text-white/95 group-hover:text-white">
                  <span>مشاهده کالاها</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                </div>

                <div className="absolute -bottom-3 -left-3 w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-white/95 p-2 shadow-lg transform rotate-6 group-hover:rotate-3 transition-transform">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    loading="lazy"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Main Products Row with Side Promo Card, Category Tabs & Brand/Origin/Price Filters */}
      <section id="catalog-section" className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <SectionHeader
            title={`محصولات ${BRAND.persianName}`}
            subtitle={`${toPersianDigits(filteredCatalog.length)} کالا`}
            actionLabel="نمایش همه"
            onAction={resetFilters}
          />

          {/* Interactive Category Filter Bar */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    isActive
                      ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)] shadow-xs'
                      : 'bg-[var(--brand-surface)] text-[var(--brand-text)] border-[var(--brand-border)] hover:border-[var(--brand-primary)]/60'
                  }`}
                >
                  {cat.shortTitle}
                </button>
              );
            })}
          </div>

          {/* Brand, Origin & Price Filter Controls */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 bg-[var(--brand-surface)] rounded-2xl border border-[var(--brand-border)] px-3.5 py-3 mb-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-text)] shrink-0 ml-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
              <span>فیلترها:</span>
            </div>

            <select
              aria-label="فیلتر بر اساس برند"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="h-9 rounded-xl bg-[var(--brand-background)] border border-[var(--brand-border)] px-3 text-xs font-medium text-[var(--brand-text)] focus:outline-none focus:border-[var(--brand-primary)] cursor-pointer"
            >
              <option value="all">همه برندها (نمونه)</option>
              {PRODUCT_BRANDS.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>

            <select
              aria-label="فیلتر بر اساس ایرانی یا خارجی"
              value={selectedOrigin}
              onChange={(e) => setSelectedOrigin(e.target.value as OriginFilterId)}
              className="h-9 rounded-xl bg-[var(--brand-background)] border border-[var(--brand-border)] px-3 text-xs font-medium text-[var(--brand-text)] focus:outline-none focus:border-[var(--brand-primary)] cursor-pointer"
            >
              <option value="all">ایرانی و خارجی</option>
              <option value="ایرانی">ساخت ایران</option>
              <option value="خارجی">نمونه خارجی</option>
            </select>

            <select
              aria-label="فیلتر بر اساس بازه قیمتی"
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(e.target.value as PriceRangeId)}
              className="h-9 rounded-xl bg-[var(--brand-background)] border border-[var(--brand-border)] px-3 text-xs font-medium text-[var(--brand-text)] focus:outline-none focus:border-[var(--brand-primary)] cursor-pointer"
            >
              {PRICE_RANGES.map((range) => (
                <option key={range.id} value={range.id}>
                  {range.label}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 h-9 px-3 rounded-xl bg-[var(--brand-secondary-soft)] text-[var(--brand-secondary)] hover:opacity-90 text-xs font-bold mr-auto cursor-pointer transition-opacity whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>پاک کردن فیلترها</span>
              </button>
            )}
          </div>

          {filteredCatalog.length === 0 ? (
            <div className="bg-[var(--brand-surface)] rounded-2xl border border-dashed border-[var(--brand-border)] p-8 text-center">
              <p className="text-sm font-bold text-[var(--brand-text)]">
                محصولی با این ترکیب فیلتر پیدا نشد.
              </p>
              <p className="text-xs text-[var(--brand-muted)] mt-1">
                برای مشاهده سایر محصولات سیسمونی مهر مادر، فیلترها را تغییر دهید.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold cursor-pointer"
              >
                نمایش همه محصولات
              </button>
            </div>
          ) : (
            <HorizontalProductCarousel
              products={filteredCatalog}
              promoBanner={
                <button
                  type="button"
                  onClick={() => navigate('/product/mm-stroller-trio')}
                  className="w-full rounded-[22px] bg-gradient-to-b from-[#0e3d42] via-[#0e6b72] to-[#0e8d95] text-white p-5 flex flex-col justify-between text-center shadow-md hover:shadow-xl transition-shadow cursor-pointer"
                >
                  <div className="space-y-2">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white/15 mx-auto">
                      <Baby className="w-6 h-6" strokeWidth={1.6} />
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                      انتخاب مادرانه {BRAND.persianName}
                    </h3>
                    <p className="text-[11px] text-[#d6f1f3] leading-relaxed">
                      سرویس کالسکه و لوازم ضروری سیسمونی با تمرکز بر ایمنی نوزاد
                    </p>
                  </div>

                  <div className="mt-4 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white text-[var(--brand-text)] text-xs font-bold">
                    <span>مشاهده سرویس سه‌تکه</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </div>
                </button>
              }
            />
          )}
        </div>
      </section>

      {/* 6. Best Sellers Ranked Section */}
      <BestSellersGrid />

      {/* 7. Mid-Page Wide Brand Banner */}
      <section className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-l from-[#0e3d42] via-[#135c63] to-[#0e8d95] text-white p-5 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
            <div className="text-center sm:text-right max-w-xl">
              <span className="text-[11px] sm:text-xs font-semibold text-[#c5eff2]">
                تخصص اصلی {BRAND.fullTitle}
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold mt-1">
                سرویس کالسکه ایرانی و خارجی متناسب با هر بودجه
              </h2>
              <p className="text-xs sm:text-sm text-[#e3f3f4] mt-1.5 leading-relaxed">
                از کالسکه‌های سه‌تکه و کریرهای ارگونومیک تا مدل‌های مسافرتی سبک با کمربند ایمنی پنج‌نقطه‌ای و پارچه تنفس‌پذیر
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/product/mm-stroller-trio')}
                  className="px-4 py-2 rounded-xl bg-white text-[var(--brand-text)] hover:bg-[#eaf5f6] text-xs font-bold transition-colors cursor-pointer"
                >
                  بررسی سرویس سه‌تکه
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('strollers');
                    setSelectedBrand('all');
                    setSelectedOrigin('all');
                    setSelectedPrice('all');
                    scrollToSection('catalog-section');
                  }}
                  className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  همه مدل‌های کالسکه
                </button>
              </div>
            </div>

            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-white p-3 shadow-xl shrink-0">
              <img
                src={strollerTravelImg}
                alt="سرویس کالسکه فروشگاه سیسمونی مهر مادر"
                loading="lazy"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Two Category Spotlights + Hygiene, Feeding & Bath Row */}
      <section className="py-6 sm:py-8">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CATEGORY_SPOTLIGHT_BANNERS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => {
                  setActiveCategory(spot.categoryId);
                  setSelectedBrand('all');
                  setSelectedOrigin('all');
                  setSelectedPrice('all');
                  scrollToSection('catalog-section');
                }}
                className="group bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] hover:border-[var(--brand-primary)]/60 p-5 sm:p-6 flex items-center justify-between gap-4 text-right shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)] group-hover:text-[var(--brand-primary)] transition-colors">
                    {spot.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--brand-muted)] mt-1">
                    {spot.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-primary)]">
                    <span>مشاهده این دسته</span>
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                  </span>
                </div>

                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-[#F2F8F9] p-2 shrink-0 flex items-center justify-center">
                  <img
                    src={spot.image}
                    alt={spot.title}
                    loading="lazy"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>

          <div>
            <SectionHeader
              title="بهداشت، تغذیه و حمام نوزاد"
              subtitle="مراقبت لطیف و ایمن برای روزهای اول"
              actionLabel="مشاهده همه"
              onAction={() => {
                setActiveCategory('hygiene');
                setSelectedBrand('all');
                setSelectedOrigin('all');
                setSelectedPrice('all');
                scrollToSection('catalog-section');
              }}
            />
            <HorizontalProductCarousel products={hygieneAndFeeding} />
          </div>
        </div>
      </section>

      {/* 9. Recently Viewed (Real Tracking + Clean Empty State) */}
      <RecentlyViewedSection />

      {/* 10. Dual-Row Baby Brands Marquee */}
      <BrandsMarquee />

      {/* 11. Magazine / Journal */}
      <MagazineSection />

      {/* 12. Highlights & Footer */}
      <AdvantagesAndFooter />
    </main>
  );
}
