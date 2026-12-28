import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Repeat,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { COVERAGE_ZONES } from '../data/mockData';
import { calcServiceLine, formatCurrency, formatNumber } from '../utils/format';
import type { Booking } from '../types';

const DATES = [
  { iso: '2026-12-29', fa: 'امروز • سه‌شنبه ۹ دی', en: 'Today • Tue Dec 29' },
  { iso: '2026-12-30', fa: 'فردا • چهارشنبه ۱۰ دی', en: 'Tomorrow • Wed Dec 30' },
  { iso: '2026-12-31', fa: 'پنج‌شنبه ۱۱ دی', en: 'Thu Dec 31' },
  { iso: '2027-01-01', fa: 'جمعه ۱۲ دی (بدون افزایش نرخ)', en: 'Fri Jan 1 (Same Rate)' },
  { iso: '2027-01-02', fa: 'شنبه ۱۳ دی', en: 'Sat Jan 2' },
];

const TIME_SLOTS = [
  '09:00 - 11:00',
  '11:00 - 13:00',
  '14:00 - 16:00',
  '16:00 - 18:00',
  '18:00 - 20:00',
  '21:00 - 23:00 (شبانه سازمانی)',
];

const ADDONS = [
  { id: 'nano', fa: 'ضدعفونی نانو آنتی‌باکتریال و بوگیری', en: 'Nano Antibacterial & Deodorizing', price: 150000 },
  { id: 'blower', fa: 'فن خشک‌کن سریع صنعتی (نصف کردن زمان خشک شدن)', en: 'Fast-Dry Industrial Blower', price: 200000 },
  { id: 'invoice', fa: 'صدور فاکتور رسمی شرکتی / سازمانی', en: 'Official Corporate Invoice', price: 0 },
];

export function BookingPage() {
  const { lang, services, technicians, addBooking } = useApp();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [quantities, setQuantities] = useState<Record<string, number>>({ 'sofa-seat': 7 });
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['nano']);
  const [zoneId, setZoneId] = useState(COVERAGE_ZONES[0].id);
  const [dateIdx, setDateIdx] = useState(1);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [techId, setTechId] = useState(technicians[0].id);
  const [recurringPlan, setRecurringPlan] = useState<'none' | 'monthly' | 'quarterly' | 'seasonal'>('none');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  usePageSeo({
    titleFa: 'رزرو آنلاین و زمان‌بندی مبل‌شویی و قالیشویی | تمیزچی',
    titleEn: 'Online Booking & Scheduling | TamizChi Tehran & Karaj',
    descriptionFa:
      'رزرو آنلاین و انتخاب دقیق روز، ساعت، منطقه و متخصص مبل‌شویی، قالیشویی و خوشخواب‌شویی در تهران و کرج با دریافت فوری کد پیگیری.',
    descriptionEn:
      'Schedule your exact date, time slot, district, and specialist online for sofa, rug, and mattress cleaning in Tehran & Karaj.',
    path: '/booking',
    lang,
  });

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
      customerName: customerName.trim() || (lang === 'fa' ? 'مشتری گرامی تمیزچی' : 'TamizChi Guest'),
      phone: phone.trim() || '09120000000',
      zoneId: zone.id,
      zoneNameFa: zone.regionFa,
      zoneNameEn: zone.regionEn,
      address: address.trim() || (lang === 'fa' ? 'تهران، هماهنگی تلفنی دقیق' : 'Tehran (confirmed via phone)'),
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
        <div className="space-y-6 rounded-3xl p-8 text-center surface-card">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--success-soft)] text-[var(--success-ink)]">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <div className="space-y-2">
            <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-bold text-[var(--accent-foreground)] tabular-nums">
              {lang === 'fa' ? `کد پیگیری: ${confirmedBooking.trackingCode}` : `Tracking Code: ${confirmedBooking.trackingCode}`}
            </span>
            <h1 className="text-2xl font-extrabold">
              {lang === 'fa' ? 'سفارش شما با موفقیت زمان‌بندی شد!' : 'Your Booking Is Confirmed!'}
            </h1>
            <p className="text-xs leading-6 text-[var(--muted-foreground)]">
              {lang === 'fa'
                ? 'این سفارش همین الان در پنل مشتری، سیستم پیگیری پشتیبانی و پنل مدیریت تمیزچی ثبت شده است.'
                : 'Your live demo booking is now synced to the Client Portal, Order Tracker, and Admin Dispatch Board.'}
            </p>
          </div>

          <div className="space-y-2.5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5 text-start text-xs">
            <div className="flex justify-between">
              <span className="text-[var(--muted-foreground)]">{lang === 'fa' ? 'زمان اعزام:' : 'Schedule:'}</span>
              <span className="font-bold">{confirmedBooking.dateLabelFa} • {confirmedBooking.timeSlot}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted-foreground)]">{lang === 'fa' ? 'متخصص اختصاصی:' : 'Specialist:'}</span>
              <span className="font-bold">{confirmedBooking.technicianName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted-foreground)]">{lang === 'fa' ? 'منطقه:' : 'Zone:'}</span>
              <span className="font-bold">{lang === 'fa' ? confirmedBooking.zoneNameFa : confirmedBooking.zoneNameEn}</span>
            </div>
            <div className="flex justify-between border-t border-[var(--border)] pt-2.5 text-sm font-extrabold">
              <span>{lang === 'fa' ? 'مبلغ (پرداخت پس از رضایت):' : 'Total (Pay after satisfaction):'}</span>
              <span className="text-[var(--primary)] tabular-nums">{formatCurrency(confirmedBooking.totalPrice, lang)}</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/portal"
              className="rounded-full bg-[var(--primary)] px-6 py-2.5 text-xs font-bold text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]"
            >
              {lang === 'fa' ? 'مشاهده در پنل مشتری' : 'View in Client Portal'}
            </Link>
            <Link
              to="/admin"
              className="rounded-full border border-[var(--border)] px-5 py-2.5 text-xs font-semibold hover:border-[var(--primary)]"
            >
              {lang === 'fa' ? 'مشاهده در پنل مدیریت' : 'Inspect in Admin Panel'}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6">
      {/* Header & Stepper */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <span className="text-xs font-semibold text-[var(--primary)]">
            {lang === 'fa' ? 'رزرو هوشمند ۲۴ ساعته' : '24/7 ONLINE SCHEDULING'}
          </span>
          <h1 className="text-2xl font-extrabold sm:text-3xl">
            {lang === 'fa' ? 'زمان‌بندی و ثبت سفارش آنلاین تمیزچی' : 'Book & Schedule Your Cleaning'}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {[
            { num: 1 as const, fa: '۱. انتخاب خدمات', en: '1. Services' },
            { num: 2 as const, fa: '۲. زمان و متخصص', en: '2. Schedule' },
            { num: 3 as const, fa: '۳. آدرس و تأیید', en: '3. Confirm' },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                step === s.num
                  ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                  : step > s.num
                    ? 'bg-[var(--success-soft)] text-[var(--success-ink)]'
                    : 'border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)]'
              }`}
            >
              {lang === 'fa' ? s.fa : s.en}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {/* STEP 1: Services & Add-ons */}
          {step === 1 && (
            <div className="space-y-6 rounded-3xl p-6 surface-card">
              <h2 className="text-base font-bold">
                {lang === 'fa' ? 'خدمات مورد نظر خود را انتخاب کنید' : 'Select Services & Quantities'}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {pricedServices.map((s) => {
                  const qty = quantities[s.id] ?? 0;
                  const delta = s.id === 'moquette' ? 25 : s.category === 'carpet' ? 6 : 1;
                  return (
                    <div
                      key={s.id}
                      className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition ${
                        qty > 0
                          ? 'border-[var(--primary)] bg-[var(--accent)]/40'
                          : 'border-[var(--border)] bg-[var(--background)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold leading-5">{lang === 'fa' ? s.nameFa : s.nameEn}</div>
                        <div className="text-[11px] font-semibold text-[var(--primary)] tabular-nums">
                          {formatCurrency(s.price, lang)} / {lang === 'fa' ? s.unitFa : s.unitEn}
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setQuantities((p) => ({ ...p, [s.id]: Math.max(0, (p[s.id] ?? 0) - delta) }))
                          }
                          className="h-7 w-7 rounded-lg border border-[var(--border)] bg-[var(--card)] text-xs font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="min-w-7 text-center text-xs font-bold tabular-nums">
                          {formatNumber(qty, lang)}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setQuantities((p) => ({ ...p, [s.id]: (p[s.id] ?? 0) + delta }))
                          }
                          className="h-7 w-7 rounded-lg bg-[var(--primary)] text-xs font-bold text-[var(--primary-foreground)] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-3 border-t border-[var(--border)] pt-5">
                <h3 className="text-sm font-bold">
                  {lang === 'fa' ? 'امکانات تکمیلی (اختیاری)' : 'Optional Care Add-Ons'}
                </h3>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {ADDONS.map((a) => {
                    const active = selectedAddOns.includes(a.id);
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => toggleAddOn(a.id)}
                        className={`rounded-2xl border p-3.5 text-start transition cursor-pointer ${
                          active
                            ? 'border-[var(--primary)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                            : 'border-[var(--border)] bg-[var(--background)]'
                        }`}
                      >
                        <div className="text-xs font-bold leading-5">{lang === 'fa' ? a.fa : a.en}</div>
                        <div className="mt-1.5 text-[11px] font-semibold text-[var(--primary)] tabular-nums">
                          {a.price === 0 ? (lang === 'fa' ? 'رایگان' : 'Free') : formatCurrency(a.price, lang)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  disabled={selectedItems.length === 0}
                  onClick={() => setStep(2)}
                  className="rounded-full bg-[var(--primary)] px-6 py-2.5 text-xs font-bold text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] disabled:opacity-40 cursor-pointer"
                >
                  {lang === 'fa' ? 'مرحله بعد: انتخاب زمان و متخصص' : 'Next: Pick Date & Specialist'}
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Date, Time, Zone, Specialist & Recurring */}
          {step === 2 && (
            <div className="space-y-6 rounded-3xl p-6 surface-card">
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-bold">
                  <MapPin className="h-4 w-4 text-[var(--primary)]" />
                  <span>{lang === 'fa' ? 'منطقه اعزام (تهران و کرج)' : 'Service District (Tehran & Karaj)'}</span>
                </label>
                <div className="grid gap-2 sm:grid-cols-3">
                  {COVERAGE_ZONES.map((z) => (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setZoneId(z.id)}
                      className={`rounded-2xl border p-3 text-start transition cursor-pointer ${
                        zoneId === z.id
                          ? 'border-[var(--primary)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                          : 'border-[var(--border)] bg-[var(--background)]'
                      }`}
                    >
                      <div className="text-xs font-bold">{lang === 'fa' ? z.regionFa : z.regionEn}</div>
                      <div className="mt-0.5 text-[11px] opacity-80">{z.etaMinutes}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-[var(--border)] pt-5">
                <label className="flex items-center gap-2 text-sm font-bold">
                  <Calendar className="h-4 w-4 text-[var(--primary)]" />
                  <span>{lang === 'fa' ? 'انتخاب روز اعزام' : 'Select Date'}</span>
                </label>
                <div className="grid gap-2 sm:grid-cols-3">
                  {DATES.map((d, idx) => (
                    <button
                      key={d.iso}
                      type="button"
                      onClick={() => setDateIdx(idx)}
                      className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                        dateIdx === idx
                          ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]'
                          : 'border-[var(--border)] bg-[var(--background)]'
                      }`}
                    >
                      {lang === 'fa' ? d.fa : d.en}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-[var(--border)] pt-5">
                <label className="flex items-center gap-2 text-sm font-bold">
                  <Clock className="h-4 w-4 text-[var(--primary)]" />
                  <span>{lang === 'fa' ? 'بازه ساعت حضور متخصص' : 'Arrival Window'}</span>
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold tabular-nums transition cursor-pointer ${
                        timeSlot === slot
                          ? 'border-[var(--primary)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                          : 'border-[var(--border)] bg-[var(--background)]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-[var(--border)] pt-5">
                <label className="flex items-center gap-2 text-sm font-bold">
                  <UserCheck className="h-4 w-4 text-[var(--primary)]" />
                  <span>{lang === 'fa' ? 'انتخاب متخصص دلخواه' : 'Choose Your Specialist'}</span>
                </label>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {technicians.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTechId(t.id)}
                      className={`rounded-2xl border p-3.5 text-start transition cursor-pointer ${
                        techId === t.id
                          ? 'border-[var(--primary)] bg-[var(--accent)]/60'
                          : 'border-[var(--border)] bg-[var(--background)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold">{lang === 'fa' ? t.nameFa : t.nameEn}</span>
                        <span className="text-[11px] font-bold text-amber-500 tabular-nums">★ {t.rating}</span>
                      </div>
                      <div className="mt-1 text-[11px] text-[var(--muted-foreground)]">
                        {lang === 'fa' ? t.specialtyFa : t.specialtyEn}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-[var(--border)] pt-5">
                <label className="flex items-center gap-2 text-sm font-bold">
                  <Repeat className="h-4 w-4 text-[var(--primary)]" />
                  <span>{lang === 'fa' ? 'زمان‌بندی دوره‌ای (اختیاری)' : 'Recurring Maintenance Plan (Optional)'}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'none' as const, fa: 'فقط همین یک بار', en: 'One-time only' },
                    { id: 'monthly' as const, fa: 'ماهانه (مناسب کافه و اداری)', en: 'Monthly (Commercial)' },
                    { id: 'quarterly' as const, fa: 'فصلی (هر ۳ ماه)', en: 'Quarterly' },
                    { id: 'seasonal' as const, fa: 'هر ۶ ماه یک‌بار', en: 'Every 6 months' },
                  ].map((plan) => (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setRecurringPlan(plan.id)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                        recurringPlan === plan.id
                          ? 'border-[var(--primary)] bg-[var(--accent)] text-[var(--accent-foreground)] font-semibold'
                          : 'border-[var(--border)] bg-[var(--background)]'
                      }`}
                    >
                      {lang === 'fa' ? plan.fa : plan.en}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-full border border-[var(--border)] px-5 py-2.5 text-xs font-semibold cursor-pointer"
                >
                  {lang === 'fa' ? 'بازگشت' : 'Back'}
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="rounded-full bg-[var(--primary)] px-6 py-2.5 text-xs font-bold text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] cursor-pointer"
                >
                  {lang === 'fa' ? 'مرحله پایانی: اطلاعات تماس و آدرس' : 'Final Step: Contact & Address'}
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Contact & Confirmation */}
          {step === 3 && (
            <form onSubmit={handleConfirm} className="space-y-5 rounded-3xl p-6 surface-card">
              <h2 className="text-base font-bold">
                {lang === 'fa' ? 'مشخصات و آدرس محل اعزام' : 'Contact Information & Address'}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold">{lang === 'fa' ? 'نام و نام خانوادگی *' : 'Full Name *'}</label>
                  <input
                    required
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={lang === 'fa' ? 'مثلاً: سارا فرهادی' : 'e.g., Sara Farhadi'}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs outline-none focus:border-[var(--primary)]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold">{lang === 'fa' ? 'شماره موبایل یا تلفن *' : 'Phone Number *'}</label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912xxxxxxx"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs tabular-nums outline-none focus:border-[var(--primary)]"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold">{lang === 'fa' ? 'آدرس دقیق *' : 'Full Street Address *'}</label>
                <input
                  required
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={lang === 'fa' ? 'محله، خیابان، پلاک، واحد...' : 'District, street, building, unit...'}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs outline-none focus:border-[var(--primary)]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold">
                  {lang === 'fa' ? 'توضیحات تکمیلی (جنس پارچه، نوع لکه، هماهنگی پارکینگ)' : 'Special Notes (fabric type, stains, parking)'}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={lang === 'fa' ? 'مثلاً: مبل لینن روشن با لکه قهوه...' : 'e.g., Light linen sofa with coffee stain...'}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs outline-none focus:border-[var(--primary)]"
                />
              </div>

              <div className="flex items-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-3 text-xs text-[var(--accent-foreground)]">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>
                  {lang === 'fa'
                    ? 'هیچ مبلغی اکنون دریافت نمی‌شود؛ تسویه پس از اتمام کار و تأیید رضایت شما.'
                    : 'Zero online payment required today. Settle only after inspecting and approving the result.'}
                </span>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="rounded-full border border-[var(--border)] px-5 py-2.5 text-xs font-semibold cursor-pointer"
                >
                  {lang === 'fa' ? 'بازگشت' : 'Back'}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-3 text-xs font-bold text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>{lang === 'fa' ? 'ثبت نهایی سفارش و دریافت کد پیگیری' : 'Confirm Booking & Get Tracking Code'}</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Sticky Order Summary */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-4 rounded-3xl p-6 surface-card">
            <h3 className="text-sm font-bold">{lang === 'fa' ? 'خلاصه سفارش شما' : 'Booking Summary'}</h3>
            <div className="space-y-2 border-y border-[var(--border)] py-4 text-xs">
              {selectedItems.length === 0 ? (
                <p className="text-[var(--muted-foreground)]">
                  {lang === 'fa' ? 'هنوز خدمتی انتخاب نشده است.' : 'No services selected yet.'}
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
                  <span>{lang === 'fa' ? 'امکانات تکمیلی' : 'Add-ons'}</span>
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
                <span>{lang === 'fa' ? 'تاریخ و ساعت:' : 'Schedule:'}</span>
                <span className="font-semibold text-[var(--foreground)]">
                  {lang === 'fa' ? DATES[dateIdx].fa : DATES[dateIdx].en}
                </span>
              </div>
              <div className="flex justify-between">
                <span>{lang === 'fa' ? 'بازه حضور:' : 'Window:'}</span>
                <span className="font-semibold text-[var(--foreground)] tabular-nums">{timeSlot}</span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
              <span className="text-xs font-bold">{lang === 'fa' ? 'مبلغ کل:' : 'Estimated Total:'}</span>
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
