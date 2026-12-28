import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, CheckCircle2, Info, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { calcServiceLine, formatCurrency, formatNumber } from '../utils/format';
import type { ServiceCategory } from '../types';

export function PricingPage() {
  const { lang, services } = useApp();
  const [filter, setFilter] = useState<'all' | ServiceCategory>('all');
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'sofa-seat': 7,
    'mattress-double': 0,
    moquette: 0,
  });

  usePageSeo({
    titleFa: 'لیست قیمت مبل‌شویی، قالیشویی، موکت و خوشخواب ۱۴۰۵ | تمیزچی',
    titleEn: 'Transparent Pricing & Online Calculator | TamizChi Tehran & Karaj',
    descriptionFa:
      'تعرفه شفاف و رسمی مبل‌شویی (۱۴۰ هزار تومان هر نشیمن)، قالیشویی ماشینی و دستباف، موکت‌شویی با تخفیف ۱۵٪ بالای ۲۰۰ متر و شستشوی خوشخواب در تهران و کرج.',
    descriptionEn:
      'Official upfront pricing for on-site sofa cleaning (140k Toman/seat), carpets, moquette (15% off over 200m²), and mattresses in Tehran & Karaj.',
    path: '/pricing',
    lang,
  });

  const tabs: { id: 'all' | ServiceCategory; fa: string; en: string }[] = [
    { id: 'all', fa: 'همه خدمات', en: 'All Services' },
    { id: 'sofa', fa: 'مبلمان و صندلی', en: 'Sofas & Chairs' },
    { id: 'carpet', fa: 'فرش ماشینی و دستباف', en: 'Persian Rugs' },
    { id: 'moquette', fa: 'موکت', en: 'Moquette' },
    { id: 'mattress', fa: 'خوشخواب', en: 'Mattresses' },
    { id: 'curtain', fa: 'پرده و تابلوفرش', en: 'Curtains & Tapestry' },
  ];

  const visibleServices = filter === 'all' ? services : services.filter((s) => s.category === filter);

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] ?? 0) + delta),
    }));
  };

  let subtotal = 0;
  let totalDiscount = 0;
  let totalMinutes = 0;

  services.forEach((s) => {
    const qty = quantities[s.id] ?? 0;
    if (qty > 0 && s.price > 0) {
      const calc = calcServiceLine(s.price, qty, s.minQty, s.bulkDiscountThreshold, s.bulkDiscountPercent);
      subtotal += calc.rawTotal;
      totalDiscount += calc.discount;
      totalMinutes += qty * s.durationMinutes;
    }
  });
  const grandTotal = subtotal - totalDiscount;

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6">
      <div className="max-w-3xl space-y-3">
        <span className="text-xs font-semibold text-[var(--primary)]">
          {lang === 'fa' ? 'شفافیت کامل بدون هزینه پنهان' : 'TRANSPARENT UPFRONT PRICING'}
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          {lang === 'fa' ? 'لیست قیمت و محاسبه‌گر آنلاین تمیزچی' : 'Official Rate Card & Live Calculator'}
        </h1>
        <p className="text-sm leading-7 text-[var(--muted-foreground)]">
          {lang === 'fa'
            ? 'تمامی تعرفه‌ها مصوب و شفاف هستند. تعداد یا متراژ موردنظر را انتخاب کنید تا هزینه دقیق (همراه با تخفیف خودکار ۱۵٪ موکت بالای ۲۰۰ متر) محاسبه شود.'
            : 'Every rate is upfront with zero hidden fees. Adjust quantities below to calculate your exact estimate, including the automatic 15% bulk moquette discount over 200 m².'}
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              filter === tab.id
                ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                : 'border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
            }`}
          >
            {lang === 'fa' ? tab.fa : tab.en}
          </button>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Rate Table */}
        <div className="space-y-3 lg:col-span-8">
          {visibleServices.map((s) => {
            const qty = quantities[s.id] ?? 0;
            const step = s.id === 'moquette' ? 25 : s.category === 'carpet' ? 6 : 1;
            const calc = calcServiceLine(s.price, qty, s.minQty, s.bulkDiscountThreshold, s.bulkDiscountPercent);
            return (
              <div
                key={s.id}
                className={`flex flex-col justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center surface-card ${
                  qty > 0 ? 'ring-1 ring-[var(--primary)]/40' : ''
                }`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold">{lang === 'fa' ? s.nameFa : s.nameEn}</h3>
                    {s.popular && (
                      <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-foreground)]">
                        {lang === 'fa' ? 'پرتقاضا' : 'Popular'}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)]">
                    <span className="font-bold text-[var(--primary)] tabular-nums">
                      {formatCurrency(s.price, lang)}
                    </span>
                    {s.price > 0 && <span>/ {lang === 'fa' ? s.unitFa : s.unitEn}</span>}
                    {(s.priceNoteFa || s.priceNoteEn) && (
                      <span className="inline-flex items-center gap-1 text-[11px]">
                        <Info className="h-3 w-3" />
                        {lang === 'fa' ? s.priceNoteFa : s.priceNoteEn}
                      </span>
                    )}
                  </div>
                </div>

                {s.price > 0 ? (
                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    {qty > 0 && (
                      <div className="text-end">
                        <div className="text-xs font-bold tabular-nums">
                          {formatCurrency(calc.finalTotal, lang)}
                        </div>
                        {calc.discount > 0 && (
                          <div className="text-[10px] font-semibold text-[var(--success-ink)]">
                            {lang === 'fa' ? '۱۵٪ تخفیف متراژ بالا اعمال شد' : '15% bulk discount applied'}
                          </div>
                        )}
                      </div>
                    )}
                    <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] p-1">
                      <button
                        type="button"
                        onClick={() => updateQty(s.id, -step)}
                        className="h-7 w-7 rounded-full bg-[var(--card)] text-sm font-bold hover:bg-[var(--muted)] cursor-pointer"
                      >
                        -
                      </button>
                      <span className="min-w-8 text-center text-xs font-bold tabular-nums">
                        {formatNumber(qty, lang)}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(s.id, step)}
                        className="h-7 w-7 rounded-full bg-[var(--primary)] text-sm font-bold text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ) : (
                  <Link
                    to="/support"
                    className="rounded-full border border-[var(--border)] px-3.5 py-1.5 text-xs font-semibold hover:border-[var(--primary)]"
                  >
                    {lang === 'fa' ? 'درخواست کارشناسی رایگان' : 'Request Free Quote'}
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        {/* Sticky Estimate Summary */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-5 rounded-3xl p-6 surface-card">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-foreground)]">
                <Calculator className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold">
                  {lang === 'fa' ? 'پیش‌فاکتور زنده شما' : 'Your Live Estimate'}
                </h2>
                <p className="text-[11px] text-[var(--muted-foreground)]">
                  {lang === 'fa' ? 'تغییر قیمت در پنل مدیریت اینجا زنده اعمال می‌شود' : 'Live-synced with admin rates'}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 border-y border-[var(--border)] py-4 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--muted-foreground)]">{lang === 'fa' ? 'جمع خدمات' : 'Subtotal'}</span>
                <span className="font-semibold tabular-nums">{formatCurrency(subtotal, lang)}</span>
              </div>
              {totalDiscount > 0 && (
                <div className="flex justify-between text-[var(--success-ink)]">
                  <span>{lang === 'fa' ? 'تخفیف متراژ بالا (۱۵٪)' : 'Bulk Discount (15%)'}</span>
                  <span className="font-bold tabular-nums">- {formatCurrency(totalDiscount, lang)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[var(--muted-foreground)]">{lang === 'fa' ? 'زمان تقریبی اجرا' : 'Estimated Duration'}</span>
                <span className="font-semibold tabular-nums">
                  {totalMinutes > 0
                    ? lang === 'fa'
                      ? `${formatNumber(Math.min(360, Math.max(45, totalMinutes)), 'fa')} دقیقه`
                      : `${Math.min(360, Math.max(45, totalMinutes))} min`
                    : '—'}
                </span>
              </div>
              <div className="flex justify-between pt-2 text-base font-extrabold">
                <span>{lang === 'fa' ? 'مبلغ قابل پرداخت' : 'Estimated Total'}</span>
                <span className="text-[var(--primary)] tabular-nums">{formatCurrency(grandTotal, lang)}</span>
              </div>
            </div>

            <ul className="space-y-2 text-[11px] text-[var(--muted-foreground)]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--primary)] shrink-0" />
                <span>{lang === 'fa' ? 'پرداخت پس از اتمام کار و رضایت کامل' : 'Pay only after inspecting the result'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--primary)] shrink-0" />
                <span>{lang === 'fa' ? 'ایاب و ذهاب بالای ۱.۵ میلیون تومان رایگان' : 'Free dispatch over 1.5M Toman'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--primary)] shrink-0" />
                <span>{lang === 'fa' ? 'شامل ضمانت ۴۸ ساعته شستشوی مجدد رایگان' : 'Includes 48-hour free re-clean warranty'}</span>
              </li>
            </ul>

            <Link
              to="/booking"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 text-xs font-bold text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]"
            >
              <Sparkles className="h-4 w-4" />
              <span>{lang === 'fa' ? 'ادامه برای انتخاب تاریخ و ساعت' : 'Continue to Date & Time'}</span>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
