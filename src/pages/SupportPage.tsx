import { useState } from 'react';
import {
  CheckCircle2,
  Headphones,
  MessageCircle,
  Phone,
  Search,
  ShieldAlert,
  Ticket,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { BookingStatusBadge, TicketStatusBadge } from '../components/StatusBadge';
import { FAQ_ITEMS } from '../data/mockData';
import { formatCurrency } from '../utils/format';
import type { SupportTicket } from '../types';

export function SupportPage() {
  const { lang, bookings, tickets, addTicket, setChatOpen } = useApp();
  const [trackCode, setTrackCode] = useState('TC-4082');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [bookingCode, setBookingCode] = useState('');
  const [category, setCategory] = useState<SupportTicket['category']>('warranty');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  usePageSeo({
    titleFa: 'پشتیبانی، پیگیری سفارش و ضمانت ۴۸ ساعته | تمیزچی',
    titleEn: 'Customer Support, Order Tracking & 48h Warranty | TamizChi',
    descriptionFa:
      'پیگیری لحظه‌ای وضعیت اعزام متخصص با کد سفارش، ثبت درخواست ضمانت ۴۸ ساعته شستشوی مجدد رایگان و پشتیبانی ۲۴ ساعته تمیزچی.',
    descriptionEn:
      'Track your specialist dispatch in real time, file a 48-hour free re-clean warranty claim, or chat 24/7 with TamizChi support.',
    path: '/support',
    lang,
  });

  const trackedBooking = bookings.find(
    (b) => b.trackingCode.toLowerCase() === trackCode.trim().toLowerCase()
  );

  const stepsOrder = ['confirmed', 'dispatched', 'in_progress', 'completed'] as const;
  const activeStepIdx = trackedBooking
    ? Math.max(0, stepsOrder.indexOf(trackedBooking.status as (typeof stepsOrder)[number]))
    : -1;

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !subject.trim() || !message.trim()) return;
    addTicket({
      customerName: customerName.trim(),
      phone: phone.trim() || '09120000000',
      bookingCode: bookingCode.trim() || undefined,
      category,
      priority: category === 'warranty' ? 'warranty' : category === 'commercial' ? 'urgent' : 'normal',
      subject: subject.trim(),
      message: message.trim(),
    });
    setCustomerName('');
    setPhone('');
    setBookingCode('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-semibold text-[var(--primary)]">
            {lang === 'fa' ? 'پشتیبانی ۲۴ ساعته و ضمانت کیفیت' : '24/7 CUSTOMER CARE & WARRANTY'}
          </span>
          <h1 className="text-3xl font-extrabold sm:text-4xl">
            {lang === 'fa' ? 'مرکز پشتیبانی، پیگیری سفارش و ثبت تیکت' : 'Support Center & Live Order Tracking'}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setChatOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2.5 text-xs font-bold text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] cursor-pointer"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{lang === 'fa' ? 'گفتگوی آنلاین فوری' : 'Start Live Chat'}</span>
          </button>
          <a
            href="tel:+989127953251"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-xs font-bold tabular-nums hover:border-[var(--primary)]"
          >
            <Phone className="h-4 w-4 text-[var(--primary)]" />
            <span>09127953251</span>
          </a>
        </div>
      </div>

      {/* Live Order Tracker */}
      <section className="rounded-3xl p-6 sm:p-8 surface-card">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold">
              {lang === 'fa' ? 'پیگیری لحظه‌ای وضعیت سفارش' : 'Live Order Dispatch Tracker'}
            </h2>
            <p className="text-xs text-[var(--muted-foreground)]">
              {lang === 'fa'
                ? 'کد پیگیری سفارش خود را وارد کنید (مثلاً TC-4082 یا TC-4083):'
                : 'Enter your booking tracking code (try TC-4082 or TC-4083):'}
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
            <input
              type="text"
              value={trackCode}
              onChange={(e) => setTrackCode(e.target.value)}
              placeholder="TC-4082"
              className="w-full rounded-full border border-[var(--border)] bg-[var(--background)] py-2.5 ps-10 pe-4 text-xs font-bold uppercase tabular-nums outline-none focus:border-[var(--primary)]"
            />
          </div>
        </div>

        {trackedBooking ? (
          <div className="mt-6 space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-extrabold tabular-nums">{trackedBooking.trackingCode}</span>
                  <BookingStatusBadge status={trackedBooking.status} />
                </div>
                <div className="mt-1 text-xs text-[var(--muted-foreground)]">
                  {trackedBooking.customerName} • {trackedBooking.dateLabelFa} ({trackedBooking.timeSlot}) •{' '}
                  {trackedBooking.technicianName}
                </div>
              </div>
              <div className="text-sm font-extrabold text-[var(--primary)] tabular-nums">
                {formatCurrency(trackedBooking.totalPrice, lang)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { key: 'confirmed', fa: 'تأیید و زمان‌بندی', en: 'Confirmed' },
                { key: 'dispatched', fa: 'اعزام متخصص', en: 'En Route' },
                { key: 'in_progress', fa: 'در حال شستشو', en: 'Cleaning' },
                { key: 'completed', fa: 'تحویل و رضایت', en: 'Completed' },
              ].map((st, idx) => {
                const done = idx <= activeStepIdx;
                return (
                  <div
                    key={st.key}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold ${
                      done
                        ? 'border-[var(--primary)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                        : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)]'
                    }`}
                  >
                    <CheckCircle2 className={`h-4 w-4 shrink-0 ${done ? 'text-[var(--primary)]' : 'opacity-30'}`} />
                    <span>{lang === 'fa' ? st.fa : st.en}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-dashed border-[var(--border)] p-5 text-center text-xs text-[var(--muted-foreground)]">
            {lang === 'fa' ? 'سفارشی با این کد یافت نشد. کد TC-4082 را امتحان کنید.' : 'No booking found. Try TC-4082.'}
          </div>
        )}
      </section>

      {/* Ticket & 48h Warranty Form + Recent Tickets */}
      <div className="grid gap-8 lg:grid-cols-12">
        <form onSubmit={handleSubmitTicket} className="space-y-4 rounded-3xl p-6 surface-card lg:col-span-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-foreground)]">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold">
                {lang === 'fa' ? 'ثبت تیکت پشتیبانی یا درخواست ضمانت ۴۸ ساعته' : 'Open Support Ticket or 48h Warranty Claim'}
              </h2>
              <p className="text-[11px] text-[var(--muted-foreground)]">
                {lang === 'fa' ? 'مستقیماً در صف پشتیبانی پنل مدیریت ثبت می‌شود' : 'Syncs directly to the Admin Support Queue'}
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={lang === 'fa' ? 'نام و نام خانوادگی *' : 'Full Name *'}
              className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs outline-none focus:border-[var(--primary)]"
            />
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={lang === 'fa' ? 'شماره تماس *' : 'Phone *'}
              className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs tabular-nums outline-none focus:border-[var(--primary)]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as SupportTicket['category'])}
              className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs outline-none focus:border-[var(--primary)]"
            >
              <option value="warranty">{lang === 'fa' ? 'ضمانت ۴۸ ساعته شستشوی مجدد رایگان' : '48-Hour Free Re-Clean Warranty'}</option>
              <option value="reschedule">{lang === 'fa' ? 'تغییر زمان یا هماهنگی اعزام' : 'Reschedule / Dispatch Coordination'}</option>
              <option value="commercial">{lang === 'fa' ? 'درخواست قرارداد سازمانی و پیش‌فاکتور' : 'Commercial B2B Quote'}</option>
              <option value="pricing">{lang === 'fa' ? 'سوال درباره تعرفه و کارشناسی' : 'Pricing & Quote Inquiry'}</option>
              <option value="other">{lang === 'fa' ? 'سایر موارد' : 'Other'}</option>
            </select>
            <input
              type="text"
              value={bookingCode}
              onChange={(e) => setBookingCode(e.target.value)}
              placeholder={lang === 'fa' ? 'کد سفارش (اختیاری)' : 'Order Code (optional)'}
              className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs outline-none focus:border-[var(--primary)]"
            />
          </div>

          <input
            required
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={lang === 'fa' ? 'موضوع درخواست *' : 'Subject *'}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs outline-none focus:border-[var(--primary)]"
          />

          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={lang === 'fa' ? 'شرح کامل درخواست یا مشکل...' : 'Describe your request in detail...'}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs outline-none focus:border-[var(--primary)]"
          />

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] py-3 text-xs font-bold text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] cursor-pointer"
          >
            <Ticket className="h-4 w-4" />
            <span>{lang === 'fa' ? 'ثبت تیکت پشتیبانی' : 'Submit Support Ticket'}</span>
          </button>
        </form>

        {/* Active Tickets + Quick FAQ */}
        <div className="space-y-6 lg:col-span-6">
          <div className="space-y-3 rounded-3xl p-6 surface-card">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <Headphones className="h-4 w-4 text-[var(--primary)]" />
              <span>{lang === 'fa' ? 'آخرین تیکت‌های ثبت‌شده' : 'Recent Support Tickets'}</span>
            </h2>
            <div className="space-y-3">
              {tickets.slice(0, 4).map((t) => (
                <div key={t.id} className="space-y-2 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold">
                      {t.ticketCode} — {t.subject}
                    </span>
                    <TicketStatusBadge status={t.status} />
                  </div>
                  <p className="text-xs text-[var(--muted-foreground)]">{t.message}</p>
                  {t.replies.length > 0 && (
                    <div className="rounded-xl bg-[var(--card)] p-2.5 text-[11px] text-[var(--foreground)]">
                      <span className="font-bold text-[var(--primary)]">
                        {lang === 'fa' ? 'پاسخ پشتیبانی: ' : 'Support: '}
                      </span>
                      {t.replies[t.replies.length - 1].text}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 rounded-3xl p-6 surface-card">
            <h3 className="text-sm font-bold">{lang === 'fa' ? 'پاسخ سریع به سوالات پرتکرار' : 'Quick FAQ'}</h3>
            {FAQ_ITEMS.slice(0, 3).map((f) => (
              <div key={f.qEn} className="border-b border-[var(--border)] pb-2.5 last:border-0 last:pb-0">
                <div className="text-xs font-semibold">{lang === 'fa' ? f.qFa : f.qEn}</div>
                <p className="mt-1 text-[11px] leading-5 text-[var(--muted-foreground)]">
                  {lang === 'fa' ? f.aFa : f.aEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
