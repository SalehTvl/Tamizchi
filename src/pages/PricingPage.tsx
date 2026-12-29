import { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { calcServiceLine, formatCurrency, formatNumber } from '../utils/format';
import { ButtonLink } from '../components/ui/Primitives';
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
    titleEn: 'Transparent Rate Card & Live Calculator | TamizChi Tehran & Karaj',
    descriptionFa:
      'تعرفه شفاف و رسمی مبل‌شویی (۱۴۰ هزار تومان هر نشیمن)، قالیشویی ماشینی و دستباف، موکت‌شویی با تخفیف ۱۵٪ بالای ۲۰۰ متر و شستشوی خوشخواب در تهران و کرج.',
    descriptionEn:
      'Official upfront pricing for on-site sofa cleaning (140k Toman/seat), carpets, moquette (15% off over 200m²), and mattresses in Tehran & Karaj.',
    path: '/pricing',
    lang,
  });

  const tabs: { id: 'all' | ServiceCategory; fa: string; en: string }[] = [
    { id: 'all', fa: 'همه ردیف‌ها', en: 'All Tariffs' },
    { id: 'sofa', fa: 'مبلمان و صندلی', en: 'Upholstery' },
    { id: 'carpet', fa: 'فرش دستباف و ماشینی', en: 'Persian Rugs' },
    { id: 'moquette', fa: 'موکت', en: 'Moquette' },
    { id: 'mattress', fa: 'خوشخواب', en: 'Mattress' },
    { id: 'curtain', fa: 'پرده و تابلوفرش', en: 'Curtains' },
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
  const DirectionalArrow = lang === 'fa' ? ArrowUpLeft : ArrowUpRight;

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:space-y-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="max-w-3xl space-y-3 sm:space-y-4">
        <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          {lang === 'fa' ? 'فهرست تعرفه رسمی و محاسبه‌گر آنلاین' : 'Upfront Rate Card & Live Estimator'}
        </h1>
        <p className="text-[13.5px] leading-7 text-[var(--muted-foreground)] sm:text-sm sm:leading-8">
          {lang === 'fa'
            ? 'هیچ هزینه پنهانی در محل اعلام نمی‌شود. تعداد نشیمن یا متراژ را وارد کنید تا مبلغ دقیق به همراه تخفیف خودکار ۱۵٪ موکت بالای ۲۰۰ متر محاسبه شود.'
            : 'Zero doorstep surprises. Adjust quantities below to calculate your exact invoice, including the automatic 15% discount on moquette above 200 m².'}
        </p>
      </div>

      {/* Horizontal-Scrollable Rectangular Filter Tabs on Mobile, Wrapped on sm+ */}
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`inline-flex h-10 shrink-0 items-center justify-center rounded-[5px] border px-4 text-xs font-semibold whitespace-nowrap leading-none transition cursor-pointer ${
              filter === tab.id
                ? 'border-transparent bg-[var(--ink-action)] text-[var(--ink-action-foreground)]'
                : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:border-[var(--foreground)] hover:text-[var(--foreground)]'
            }`}
          >
            <span className="btn-label">{lang === 'fa' ? tab.fa : tab.en}</span>
          </button>
        ))}
      </div>

      <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-12">
        {/* Crisp Rate Card */}
        <div className="divide-y divide-[var(--border)] overflow-hidden rounded-[12px] paper-panel lg:col-span-8">
          {visibleServices.map((s) => {
            const qty = quantities[s.id] ?? 0;
            const step = s.id === 'moquette' ? 25 : s.category === 'carpet' ? 6 : 1;
            const calc = calcServiceLine(s.price, qty, s.minQty, s.bulkDiscountThreshold, s.bulkDiscountPercent);
            return (
              <div
                key={s.id}
                className={`flex flex-col justify-between gap-3.5 px-4 py-4 transition sm:flex-row sm:items-center sm:px-5 ${
                  qty > 0 ? 'bg-[var(--surface)]' : ''
                }`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold">{lang === 'fa' ? s.nameFa : s.nameEn}</h3>
                    {s.popular && (
                      <span className="rounded-[4px] bg-[var(--surface)] border border-[var(--border)] px-2 py-0.5 text-[10px] font-semibold text-[var(--foreground)]">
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
                      <span className="text-[11px] opacity-85">
                        • {lang === 'fa' ? s.priceNoteFa : s.priceNoteEn}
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
                            {lang === 'fa' ? '۱۵٪ تخفیف متراژ بالا' : '15% bulk discount'}
                          </div>
                        )}
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQty(s.id, -step)}
                        className="inline-flex size-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] transition hover:border-[var(--foreground)] cursor-pointer"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold tabular-nums">
                        {formatNumber(qty, lang)}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(s.id, step)}
                        className="inline-flex size-8 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] transition hover:bg-[var(--primary-hover)] cursor-pointer"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <ButtonLink to="/support" variant="outline" size="sm">
                    <span className="btn-label">
                      {lang === 'fa' ? 'استعلام کارشناسی' : 'Custom Quote'}
                    </span>
                  </ButtonLink>
                )}
              </div>
            );
          })}
        </div>

        {/* Sticky Invoice Summary */}
        <aside className="lg:sticky lg:top-24 lg:col-span-4">
          <div className="space-y-5 rounded-2xl p-6 paper-panel">
            <div className="border-b border-[var(--border)] pb-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--brass)]">
                {lang === 'fa' ? 'خلاصه پیش‌فاکتور' : 'ESTIMATE LEDGER'}
              </div>
              <h2 className="mt-1 text-base font-bold">
                {lang === 'fa' ? 'برآورد زنده خدمات انتخابی' : 'Selected Services Summary'}
              </h2>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--muted-foreground)]">{lang === 'fa' ? 'جمع ردیف‌ها' : 'Subtotal'}</span>
                <span className="font-semibold tabular-nums">{formatCurrency(subtotal, lang)}</span>
              </div>
              {totalDiscount > 0 && (
                <div className="flex justify-between text-[var(--success-ink)]">
                  <span>{lang === 'fa' ? 'تخفیف متراژ بالا (۱۵٪)' : 'Bulk Discount (15%)'}</span>
                  <span className="font-bold tabular-nums">- {formatCurrency(totalDiscount, lang)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[var(--muted-foreground)]">{lang === 'fa' ? 'زمان تخمینی اجرا' : 'Est. Duration'}</span>
                <span className="font-semibold tabular-nums">
                  {totalMinutes > 0
                    ? lang === 'fa'
                      ? `${formatNumber(Math.min(360, Math.max(45, totalMinutes)), 'fa')} دقیقه`
                      : `${Math.min(360, Math.max(45, totalMinutes))} min`
                    : '—'}
                </span>
              </div>
              <div className="flex justify-between border-t border-[var(--border)] pt-3 text-base font-extrabold">
                <span>{lang === 'fa' ? 'مبلغ کل' : 'Total Due After Work'}</span>
                <span className="text-[var(--primary)] tabular-nums">{formatCurrency(grandTotal, lang)}</span>
              </div>
            </div>

            <div className="space-y-1.5 border-t border-[var(--border)] pt-4 text-[11px] leading-5 text-[var(--muted-foreground)]">
              <div>— {lang === 'fa' ? 'تسویه کامل پس از بررسی و رضایت شما' : 'Zero prepayment; settle upon inspection'}</div>
              <div>— {lang === 'fa' ? 'اعزام رایگان برای سفارش بالای ۱.۵ میلیون تومان' : 'Complimentary dispatch above 1.5M Toman'}</div>
              <div>— {lang === 'fa' ? 'شامل ضمانت ۴۸ ساعته شستشوی مجدد' : 'Backed by 48-hour free re-clean warranty'}</div>
            </div>

            <ButtonLink to="/booking" variant="primary" size="lg" className="w-full">
              <span className="btn-label">
                {lang === 'fa' ? 'ادامه و انتخاب روز و ساعت' : 'Proceed to Date & Time'}
              </span>
              <DirectionalArrow className="size-4" />
            </ButtonLink>
          </div>
        </aside>
      </div>
    </div>
  );
}
