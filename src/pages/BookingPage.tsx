import { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Check, Minus, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { COVERAGE_ZONES } from '../data/mockData';
import { calcServiceLine, formatCurrency, formatNumber } from '../utils/format';
import { Button, ButtonLink } from '../components/ui/Primitives';
import type { Booking } from '../types';

const DATES = [
  { iso: '2026-12-29', fa: 'امروز • سه‌شنبه ۹ دی', en: 'Today • Tue Dec 29' },
  { iso: '2026-12-30', fa: 'فردا • چهارشنبه ۱۰ دی', en: 'Tomorrow • Wed Dec 30' },
  { iso: '2026-12-31', fa: 'پنج‌شنبه ۱۱ دی', en: 'Thu Dec 31' },
  { iso: '2027-01-01', fa: 'جمعه ۱۲ دی (تعرفه عادی)', en: 'Fri Jan 1 (Standard Rate)' },
  { iso: '2027-01-02', fa: 'شنبه ۱۳ دی', en: 'Sat Jan 2' },
];

const TIME_SLOTS = [
  { value: '09:00 - 11:00', fa: '۰۹:۰۰ تا ۱۱:۰۰', en: '09:00 – 11:00' },
  { value: '11:00 - 13:00', fa: '۱۱:۰۰ تا ۱۳:۰۰', en: '11:00 – 13:00' },
  { value: '14:00 - 16:00', fa: '۱۴:۰۰ تا ۱۶:۰۰', en: '14:00 – 16:00' },
  { value: '16:00 - 18:00', fa: '۱۶:۰۰ تا ۱۸:۰۰', en: '16:00 – 18:00' },
  { value: '18:00 - 20:00', fa: '۱۸:۰۰ تا ۲۰:۰۰', en: '18:00 – 20:00' },
  { value: '21:00 - 23:00', fa: '۲۱:۰۰ تا ۲۳:۰۰ (سازمانی)', en: '21:00 – 23:00 (B2B)' },
];

const ADDONS = [
  { id: 'nano', fa: 'ضدعفونی نانو و بوگیری عمیق', en: 'Nano Antibacterial Deodorizing', price: 150000 },
  { id: 'blower', fa: 'فن خشک‌کن سریع صنعتی', en: 'Industrial Fast-Dry Blower', price: 200000 },
  { id: 'invoice', fa: 'صدور فاکتور رسمی شرکتی', en: 'Official Corporate Invoice', price: 0 },
];

export function BookingPage() {
  const { lang, services, technicians, addBooking } = useApp();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [quantities, setQuantities] = useState<Record<string, number>>({ 'sofa-seat': 7 });
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['nano']);
  const [zoneId, setZoneId] = useState(COVERAGE_ZONES[0].id);
  const [dateIdx, setDateIdx] = useState(1);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0].value);
  const [techId, setTechId] = useState(technicians[0].id);
  const [recurringPlan, setRecurringPlan] = useState<'none' | 'monthly' | 'quarterly' | 'seasonal'>('none');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  usePageSeo({
    titleFa: 'رزرو آنلاین و زمان‌بندی مبل‌شویی و قالیشویی | تمیزچی',
    titleEn: 'Online Concierge Scheduling | TamizChi Tehran & Karaj',
    descriptionFa:
      'رزرو آنلاین و انتخاب دقیق روز، ساعت، منطقه و متخصص مبل‌شویی، قالیشویی و خوشخواب‌شویی در تهران و کرج با دریافت فوری کد پیگیری.',
    descriptionEn:
      'Schedule your exact date, arrival window, district, and specialist online for sofa, rug, and mattress care in Tehran & Karaj.',
    path: '/booking',
    lang,
  });

  const DirectionalArrow = lang === 'fa' ? ArrowUpLeft : ArrowUpRight;

  const pricedServices = services.filter((s) => s.price > 0);
  const selectedItems = pricedServices
    .filter((s) => (quantities[s.id] ?? 0) > 0)
    .map((s) => {
      const qty = quantities[s.id];
      const calc = calcServiceLine(s.price, qty, s.minQty, s.bulkDiscountThreshold, s.bulkDiscountPercent);
      return {
        serviceId: s.id,
        nameFa: s.nameFa,
        nameEn: s.nameEn,
        quantity: qty,
        unitPrice: s.price,
        lineTotal: calc.finalTotal,
        rawTotal: calc.rawTotal,
        discount: calc.discount,
      };
    });

  const addOnTotal = selectedAddOns.reduce(
    (sum, id) => sum + (ADDONS.find((a) => a.id === id)?.price ?? 0),
    0
  );
  const rawSubtotal = selectedItems.reduce((s, i) => s + i.rawTotal, 0) + addOnTotal;
  const discountTotal = selectedItems.reduce((s, i) => s + i.discount, 0);
  const finalTotal = rawSubtotal - discountTotal;

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const zone = COVERAGE_ZONES.find((z) => z.id === zoneId) ?? COVERAGE_ZONES[0];
    const tech = technicians.find((t) => t.id === techId) ?? technicians[0];
    const chosenDate = DATES[dateIdx];

    const created = addBooking({
      customerName: customerName.trim() || (lang === 'fa' ? 'مهمان تمیزچی' : 'TamizChi Client'),
      phone: phone.trim() || '09120000000',
      zoneId: zone.id,
      zoneNameFa: zone.regionFa,
      zoneNameEn: zone.regionEn,
      address: address.trim() || (lang === 'fa' ? 'تهران' : 'Tehran'),
      dateLabelFa: chosenDate.fa,
      dateIso: chosenDate.iso,
      timeSlot,
      items: selectedItems.map(({ rawTotal: _r, discount: _d, ...rest }) => rest),
      addOns: selectedAddOns.map((id) => ADDONS.find((a) => a.id === id)?.fa ?? id),
      subtotal: rawSubtotal,
      discount: discountTotal,
      totalPrice: finalTotal,
      technicianId: tech.id,
      technicianName: tech.nameFa,
      notes: notes.trim() || undefined,
      isRecurring: recurringPlan !== 'none',
      recurringPlan,
    });
    setConfirmedBooking(created);
  };

  if (confirmedBooking) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="space-y-6 rounded-2xl p-8 paper-panel">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-5">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--brass)]">
                {lang === 'fa' ? 'رسید رسمی زمان‌بندی' : 'DISPATCH CONFIRMATION'}
              </div>
              <h1 className="mt-1 text-2xl font-extrabold">
                {lang === 'fa' ? 'نوبت شما ثبت و نهایی شد' : 'Your Appointment Is Scheduled'}
              </h1>
            </div>
            <div className="flex size-11 items-center justify-center rounded-full bg-[var(--success-soft)] text-[var(--success-ink)]">
              <Check className="size-5" />
            </div>
          </div>

          <div className="divide-y divide-[var(--border)] text-xs">
            <div className="flex justify-between py-3">
              <span className="text-[var(--muted-foreground)]">{lang === 'fa' ? 'کد رهگیری سفارش' : 'Tracking Reference'}</span>
              <span className="font-extrabold text-[var(--primary)] tabular-nums">{confirmedBooking.trackingCode}</span>
            </div>
            <div className="flex justify-between py-3">
              <span className="text-[var(--muted-foreground)]">{lang === 'fa' ? 'زمان حضور متخصص' : 'Arrival Window'}</span>
              <span className="font-semibold">{confirmedBooking.dateLabelFa} • {confirmedBooking.timeSlot}</span>
            </div>
            <div className="flex justify-between py-3">
              <span className="text-[var(--muted-foreground)]">{lang === 'fa' ? 'متخصص مسئول' : 'Lead Specialist'}</span>
              <span className="font-semibold">{confirmedBooking.technicianName}</span>
            </div>
            <div className="flex justify-between py-3">
              <span className="text-[var(--muted-foreground)]">{lang === 'fa' ? 'منطقه اعزام' : 'District'}</span>
              <span className="font-semibold">{lang === 'fa' ? confirmedBooking.zoneNameFa : confirmedBooking.zoneNameEn}</span>
            </div>
            <div className="flex justify-between pt-4 text-sm font-extrabold">
              <span>{lang === 'fa' ? 'مبلغ قابل پرداخت پس از رضایت' : 'Total Payable After Inspection'}</span>
              <span className="text-[var(--primary)] tabular-nums">{formatCurrency(confirmedBooking.totalPrice, lang)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-[var(--border)] pt-5">
            <ButtonLink to="/portal" variant="primary" size="md">
              <span className="btn-label">{lang === 'fa' ? 'مشاهده در پنل مشتری' : 'Open Client Portal'}</span>
            </ButtonLink>
            <ButtonLink to="/admin" variant="outline" size="md">
              <span className="btn-label">{lang === 'fa' ? 'بررسی در پنل مدیریت' : 'View in Business Panel'}</span>
            </ButtonLink>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:space-y-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Header & Responsive Rectangular Stepper */}
      <div className="flex flex-col justify-between gap-5 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-end">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
            {lang === 'fa' ? 'زمان‌بندی اعزام متخصص در محل' : 'Schedule Your On-Site Specialist'}
          </h1>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
          {[
            { num: 1 as const, fa: 'خدمات', en: 'Services' },
            { num: 2 as const, fa: 'زمان و متخصص', en: 'Schedule' },
            { num: 3 as const, fa: 'آدرس و تأیید', en: 'Address' },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num)}
              className={`inline-flex h-10 shrink-0 items-center justify-center rounded-[5px] border px-2.5 text-[11.5px] font-semibold whitespace-nowrap leading-none transition sm:px-4 sm:text-xs cursor-pointer ${
                step === s.num
                  ? 'border-transparent bg-[var(--ink-action)] text-[var(--ink-action-foreground)]'
                  : step > s.num
                    ? 'border-[var(--foreground)]/25 bg-[var(--surface)] text-[var(--foreground)]'
                    : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)]'
              }`}
            >
              <span className="btn-label">{lang === 'fa' ? s.fa : s.en}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-6 rounded-[12px] p-4 paper-panel sm:p-6">
              <h2 className="text-base font-bold">
                {lang === 'fa' ? 'انتخاب اقلام و تعداد' : 'Select Textiles & Quantities'}
              </h2>
              <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {pricedServices.map((s) => {
                  const qty = quantities[s.id] ?? 0;
                  const delta = s.id === 'moquette' ? 25 : s.category === 'carpet' ? 6 : 1;
                  return (
                    <div key={s.id} className="flex items-center justify-between gap-3 py-3.5 sm:gap-4">
                      <div className="min-w-0">
                        <div className="text-xs font-bold sm:text-sm">{lang === 'fa' ? s.nameFa : s.nameEn}</div>
                        <div className="mt-0.5 text-xs text-[var(--muted-foreground)] tabular-nums">
                          {formatCurrency(s.price, lang)} / {lang === 'fa' ? s.unitFa : s.unitEn}
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setQuantities((p) => ({ ...p, [s.id]: Math.max(0, (p[s.id] ?? 0) - delta) }))
                          }
                          className="inline-flex size-9 items-center justify-center rounded-[5px] border border-[var(--border)] bg-[var(--background)] cursor-pointer"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold tabular-nums sm:w-8">
                          {formatNumber(qty, lang)}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setQuantities((p) => ({ ...p, [s.id]: (p[s.id] ?? 0) + delta }))
                          }
                          className="inline-flex size-9 items-center justify-center rounded-[5px] bg-[var(--ink-action)] text-[var(--ink-action-foreground)] cursor-pointer"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                  {lang === 'fa' ? 'گزینه‌های تکمیلی (اختیاری)' : 'Optional Enhancements'}
                </h3>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {ADDONS.map((a) => {
                    const active = selectedAddOns.includes(a.id);
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => toggleAddOn(a.id)}
                        className={`rounded-xl border p-3.5 text-start transition cursor-pointer ${
                          active
                            ? 'border-[var(--primary)] bg-[var(--accent)]/65 text-[var(--foreground)]'
                            : 'border-[var(--border)] bg-[var(--background)]'
                        }`}
                      >
                        <div className="text-xs font-bold leading-5">{lang === 'fa' ? a.fa : a.en}</div>
                        <div className="mt-1.5 text-[11px] font-semibold text-[var(--primary)] tabular-nums">
                          {a.price === 0 ? (lang === 'fa' ? 'رایگان' : 'Complimentary') : formatCurrency(a.price, lang)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <Button
                  variant="primary"
                  size="md"
                  disabled={selectedItems.length === 0}
                  onClick={() => setStep(2)}
                >
                  <span className="btn-label">
                    {lang === 'fa' ? 'مرحله بعد: زمان و متخصص' : 'Next: Date & Specialist'}
                  </span>
                  <DirectionalArrow className="size-3.5" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-7 rounded-2xl p-6 paper-panel">
              <div className="space-y-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                  {lang === 'fa' ? '۰۱. منطقه اعزام' : '01. Service District'}
                </label>
                <div className="grid gap-2 sm:grid-cols-3">
                  {COVERAGE_ZONES.map((z) => (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setZoneId(z.id)}
                      className={`rounded-xl border p-3 text-start transition cursor-pointer ${
                        zoneId === z.id
                          ? 'border-[var(--primary)] bg-[var(--accent)]/65'
                          : 'border-[var(--border)] bg-[var(--background)]'
                      }`}
                    >
                      <div className="text-xs font-bold">{lang === 'fa' ? z.regionFa : z.regionEn}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-[var(--border)] pt-5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                  {lang === 'fa' ? '۰۲. روز اعزام' : '02. Preferred Date'}
                </label>
                <div className="grid gap-2 sm:grid-cols-3">
                  {DATES.map((d, idx) => (
                    <button
                      key={d.iso}
                      type="button"
                      onClick={() => setDateIdx(idx)}
                      className={`inline-flex h-10 items-center justify-center rounded-xl border px-3 text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                        dateIdx === idx
                          ? 'border-transparent bg-[var(--primary)] text-[var(--primary-foreground)]'
                          : 'border-[var(--border)] bg-[var(--background)]'
                      }`}
                    >
                      <span className="btn-label">{lang === 'fa' ? d.fa : d.en}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-[var(--border)] pt-5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                  {lang === 'fa' ? '۰۳. بازه حضور در محل' : '03. Arrival Window'}
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot.value}
                      type="button"
                      onClick={() => setTimeSlot(slot.value)}
                      className={`inline-flex h-10 items-center justify-center rounded-xl border px-3 text-xs font-semibold tabular-nums whitespace-nowrap transition cursor-pointer ${
                        timeSlot === slot.value
                          ? 'border-[var(--primary)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                          : 'border-[var(--border)] bg-[var(--background)]'
                      }`}
                    >
                      <span className="btn-label">{lang === 'fa' ? slot.fa : slot.en}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-[var(--border)] pt-5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                  {lang === 'fa' ? '۰۴. انتخاب متخصص مسئول' : '04. Lead Specialist'}
                </label>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {technicians.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTechId(t.id)}
                      className={`rounded-xl border p-3.5 text-start transition cursor-pointer ${
                        techId === t.id
                          ? 'border-[var(--primary)] bg-[var(--accent)]/60'
                          : 'border-[var(--border)] bg-[var(--background)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold">{lang === 'fa' ? t.nameFa : t.nameEn}</span>
                        <span className="text-[11px] font-bold text-[var(--brass)] tabular-nums">
                          {formatNumber(t.rating, lang)} ★
                        </span>
                      </div>
                      <div className="mt-1 text-[11px] text-[var(--muted-foreground)]">
                        {lang === 'fa' ? t.specialtyFa : t.specialtyEn}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-[var(--border)] pt-5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                  {lang === 'fa' ? '۰۵. برنامه نگهداری دوره‌ای' : '05. Recurring Care Cadence'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'none' as const, fa: 'تک‌نوبته', en: 'One-time' },
                    { id: 'monthly' as const, fa: 'ماهانه (سازمانی)', en: 'Monthly (B2B)' },
                    { id: 'quarterly' as const, fa: 'فصلی (۳ ماهه)', en: 'Quarterly' },
                    { id: 'seasonal' as const, fa: 'شش‌ماهه', en: 'Semi-Annual' },
                  ].map((plan) => (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setRecurringPlan(plan.id)}
                      className={`inline-flex h-8 items-center rounded-full border px-3.5 text-xs font-medium whitespace-nowrap leading-none cursor-pointer ${
                        recurringPlan === plan.id
                          ? 'border-[var(--primary)] bg-[var(--accent)] text-[var(--accent-foreground)] font-semibold'
                          : 'border-[var(--border)] bg-[var(--background)]'
                      }`}
                    >
                      <span className="btn-label">{lang === 'fa' ? plan.fa : plan.en}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <Button variant="outline" size="md" onClick={() => setStep(1)}>
                  <span className="btn-label">{lang === 'fa' ? 'بازگشت' : 'Back'}</span>
                </Button>
                <Button variant="primary" size="md" onClick={() => setStep(3)}>
                  <span className="btn-label">{lang === 'fa' ? 'مرحله پایانی: آدرس' : 'Final Step: Address'}</span>
                  <DirectionalArrow className="size-3.5" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <form onSubmit={handleConfirm} className="space-y-5 rounded-2xl p-6 paper-panel">
              <h2 className="text-base font-bold">
                {lang === 'fa' ? 'مشخصات تماس و نشانی دقیق' : 'Client Contact & Street Address'}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold">{lang === 'fa' ? 'نام و نام خانوادگی *' : 'Full Name *'}</label>
                  <input
                    required
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={lang === 'fa' ? 'مثلاً: سارا فرهادی' : 'e.g. Sara Farhadi'}
                    className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 text-xs outline-none focus:border-[var(--primary)]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold">{lang === 'fa' ? 'شماره تماس *' : 'Phone Number *'}</label>
                  <input
                    required
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912xxxxxxx"
                    className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 text-xs tabular-nums outline-none focus:border-[var(--primary)]"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold">{lang === 'fa' ? 'نشانی کامل *' : 'Street Address *'}</label>
                <input
                  required
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={lang === 'fa' ? 'محله، خیابان، پلاک، طبقه و واحد' : 'Neighborhood, street, building, unit'}
                  className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 text-xs outline-none focus:border-[var(--primary)]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold">
                  {lang === 'fa' ? 'یادداشت فنی (نوع پارچه، لکه خاص، پارکینگ)' : 'Fabric or Access Notes (optional)'}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={lang === 'fa' ? 'مثلاً: مبل لینن روشن، لکه قهوه روی نشیمن وسط...' : 'e.g. Natural linen sofa, coffee mark on center cushion...'}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] p-3.5 text-xs outline-none focus:border-[var(--primary)]"
                />
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--muted)]/55 px-4 py-3 text-xs text-[var(--muted-foreground)]">
                {lang === 'fa'
                  ? 'هیچ پیش‌پرداختی دریافت نمی‌شود؛ تسویه کامل تنها پس از تحویل کار و تأیید رضایت شما.'
                  : 'Zero prepayment today. Your invoice is settled only after inspecting the finished work.'}
              </div>

              <div className="flex justify-between pt-2">
                <Button variant="outline" size="md" onClick={() => setStep(2)}>
                  <span className="btn-label">{lang === 'fa' ? 'بازگشت' : 'Back'}</span>
                </Button>
                <Button type="submit" variant="primary" size="lg">
                  <span className="btn-label">
                    {lang === 'fa' ? 'ثبت نهایی و دریافت کد پیگیری' : 'Confirm Appointment'}
                  </span>
                  <DirectionalArrow className="size-4" />
                </Button>
              </div>
            </form>
          )}
        </div>

        {/* Sticky Order Ledger */}
        <aside className="lg:sticky lg:top-24 lg:col-span-4">
          <div className="space-y-4 rounded-2xl p-6 paper-panel">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--brass)]">
              {lang === 'fa' ? 'خلاصه نوبت' : 'APPOINTMENT LEDGER'}
            </div>
            <div className="space-y-2 border-y border-[var(--border)] py-4 text-xs">
              {selectedItems.length === 0 ? (
                <p className="text-[var(--muted-foreground)]">
                  {lang === 'fa' ? 'خدمتی انتخاب نشده است.' : 'No items selected.'}
                </p>
              ) : (
                selectedItems.map((item) => (
                  <div key={item.serviceId} className="flex justify-between gap-2">
                    <span className="text-[var(--muted-foreground)]">
                      {lang === 'fa' ? item.nameFa : item.nameEn} × {formatNumber(item.quantity, lang)}
                    </span>
                    <span className="shrink-0 font-semibold tabular-nums">
                      {formatCurrency(item.lineTotal, lang)}
                    </span>
                  </div>
                ))
              )}
              {addOnTotal > 0 && (
                <div className="flex justify-between text-[var(--muted-foreground)]">
                  <span>{lang === 'fa' ? 'گزینه‌های تکمیلی' : 'Enhancements'}</span>
                  <span className="font-semibold tabular-nums">{formatCurrency(addOnTotal, lang)}</span>
                </div>
              )}
              {discountTotal > 0 && (
                <div className="flex justify-between text-[var(--success-ink)]">
                  <span>{lang === 'fa' ? 'تخفیف متراژ بالا' : 'Bulk Discount'}</span>
                  <span className="font-bold tabular-nums">- {formatCurrency(discountTotal, lang)}</span>
                </div>
              )}
            </div>

            <div className="space-y-1.5 text-xs text-[var(--muted-foreground)]">
              <div className="flex justify-between">
                <span>{lang === 'fa' ? 'روز:' : 'Date:'}</span>
                <span className="font-semibold text-[var(--foreground)]">
                  {lang === 'fa' ? DATES[dateIdx].fa : DATES[dateIdx].en}
                </span>
              </div>
              <div className="flex justify-between">
                <span>{lang === 'fa' ? 'ساعت:' : 'Window:'}</span>
                <span className="font-semibold text-[var(--foreground)] tabular-nums">{timeSlot}</span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
              <span className="text-xs font-bold">{lang === 'fa' ? 'جمع قابل پرداخت:' : 'Estimated Total:'}</span>
              <span className="text-lg font-extrabold text-[var(--primary)] tabular-nums">
                {formatCurrency(finalTotal, lang)}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
