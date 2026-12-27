import { useEffect } from 'react';
import { X, Palette, Layers, ShoppingBag } from 'lucide-react';
import { BRAND } from '../data/brand';
import { BrandLogo } from './BrandLogo';
import { useStore } from '../context/StoreContext';

export function PreviewInfoModal() {
  const { isPreviewInfoOpen, setIsPreviewInfoOpen } = useStore();

  useEffect(() => {
    if (!isPreviewInfoOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsPreviewInfoOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isPreviewInfoOpen, setIsPreviewInfoOpen]);

  if (!isPreviewInfoOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`درباره ${BRAND.fullTitle}`}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setIsPreviewInfoOpen(false)}
    >
      <div
        className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-[var(--brand-surface)] text-[var(--brand-text)] rounded-3xl shadow-2xl border border-[var(--brand-border)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 bg-[var(--brand-dark)] text-white flex items-center justify-between">
          <BrandLogo tone="light" />
          <button
            type="button"
            onClick={() => setIsPreviewInfoOpen(false)}
            aria-label="بستن پنجره"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Attached authentic Mehr Madar card displayed upright */}
          <div className="rounded-2xl bg-[#eaf4f6] border border-[var(--brand-border)] p-3 flex flex-col items-center">
            <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-white shadow-xs flex items-center justify-center">
              <img
                src={BRAND.brandCardUrl}
                alt={`کارت هویت بصری ${BRAND.fullTitle}`}
                className="w-[62.5%] h-[160%] object-contain rotate-90"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-[11px] text-[var(--brand-muted)] mt-2 text-center">
              کارت و پالت اصلی {BRAND.fullTitle}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-[var(--brand-text)] leading-relaxed">
            {BRAND.description}
          </p>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-[var(--brand-surface-alt)]">
              <Palette className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[var(--brand-text)]">شخصی‌سازی متمرکز</p>
                <p className="text-[var(--brand-muted)] mt-0.5">
                  نام، شعار، پالت رنگ استخراج‌شده از کارت برند و کلیدهای ذخیره‌سازی محلی در فایل{' '}
                  <bdi dir="ltr" className="font-semibold">src/data/brand.ts</bdi> متمرکز شده‌اند.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-[var(--brand-surface-alt)]">
              <Layers className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[var(--brand-text)]">شفافیت داده‌های نمونه</p>
                <p className="text-[var(--brand-muted)] mt-0.5">
                  {BRAND.previewNotice} درگاه پرداخت و اتصال بانکی در این پیش‌نمایش وجود ندارد.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-[var(--brand-surface-alt)]">
              <ShoppingBag className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[var(--brand-text)]">ذخیره‌سازی مستقل سبد خرید</p>
                <p className="text-[var(--brand-muted)] mt-0.5">
                  سبد خرید و بازدیدهای اخیر با کلید اختصاصی{' '}
                  <bdi dir="ltr" className="font-semibold">{BRAND.id}</bdi> ذخیره می‌شوند تا با هیچ برند دیگری تداخل نداشته باشند.
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsPreviewInfoOpen(false)}
            className="w-full py-2.5 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            متوجه شدم
          </button>
        </div>
      </div>
    </div>
  );
}
