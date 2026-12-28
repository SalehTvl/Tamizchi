import { useState } from 'react';
import { Phone, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { BookingStatusBadge, TicketStatusBadge } from '../components/StatusBadge';
import { FAQ_ITEMS } from '../data/mockData';
import { formatCurrency } from '../utils/format';
import { Button, Kicker } from '../components/ui/Primitives';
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
    titleEn: 'Concierge Support, Live Tracking & 48h Warranty | TamizChi',
    descriptionFa:
      'پیگیری لحظه‌ای وضعیت اعزام متخصص با کد سفارش، ثبت درخواست ضمانت ۴۸ ساعته شستشوی مجدد رایگان و پشتیبانی ۲۴ ساعته تمیزچی.',
    descriptionEn:
      'Track your specialist dispatch in real time, file a 48-hour free re-clean warranty claim, or speak 24/7 with TamizChi support.',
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
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border)] pb-8">
        <div className="max-w-2xl space-y-3">
          <Kicker>{lang === 'fa' ? 'پشتیبانی و تضمین کیفیت' : 'CLIENT CARE & 48H WARRANTY'}</Kicker>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            {lang === 'fa' ? 'پیگیری سفارش، تیکت و ضمانت ۴۸ ساعته' : 'Order Tracking & Concierge Support'}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="primary" size="md" onClick={() => setChatOpen(true)}>
            <span className="btn-label">{lang === 'fa' ? 'گفتگوی آنلاین' : 'Open Concierge Chat'}</span>
          </Button>
          <a
            href="tel:+989127953251"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 text-xs font-bold whitespace-nowrap leading-none tabular-nums hover:border-[var(--foreground)]/40"
          >
            <Phone className="size-3.5 text-[var(--primary)]" />
            <span dir="ltr">0912 795 3251</span>
          </a>
        </div>
      </div>

      {/* Live Order Tracker */}
      <section className="rounded-2xl p-6 sm:p-8 paper-panel">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold">
              {lang === 'fa' ? 'رهگیری زنده وضعیت اعزام' : 'Live Dispatch Status'}
            </h2>
            <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
              {lang === 'fa'
                ? 'کد پیگیری را وارد نمایید (نمونه فعال: TC-4082 یا TC-4083):'
                : 'Enter your booking reference (try TC-4082 or TC-4083):'}
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 start-3.5 size-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
            <input
              type="text"
              dir="ltr"
              value={trackCode}
              onChange={(e) => setTrackCode(e.target.value)}
              placeholder="TC-4082"
              className="h-10 w-full rounded-full border border-[var(--border)] bg-[var(--background)] ps-10 pe-4 text-xs font-bold uppercase tabular-nums outline-none focus:border-[var(--primary)]"
            />
          </div>
        </div>

        {trackedBooking ? (
          <div className="mt-6 space-y-5 border-t border-[var(--border)] pt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2.5">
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

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { num: '01', key: 'confirmed', fa: 'تأیید نوبت', en: 'Confirmed' },
                { num: '02', key: 'dispatched', fa: 'اعزام متخصص', en: 'Dispatched' },
                { num: '03', key: 'in_progress', fa: 'در حال شستشو', en: 'In Progress' },
                { num: '04', key: 'completed', fa: 'تحویل و رضایت', en: 'Completed' },
              ].map((st, idx) => {
                const done = idx <= activeStepIdx;
                return (
                  <div
                    key={st.key}
                    className={`rounded-xl border px-3.5 py-3 text-xs ${
                      done
                        ? 'border-[var(--primary)] bg-[var(--accent)]/60 text-[var(--foreground)] font-semibold'
                        : 'border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]'
                    }`}
                  >
                    <div className="text-[10px] font-bold text-[var(--brass)] tabular-nums">{st.num}</div>
                    <div className="mt-1">{lang === 'fa' ? st.fa : st.en}</div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-dashed border-[var(--border)] p-5 text-center text-xs text-[var(--muted-foreground)]">
            {lang === 'fa' ? 'سفارشی با این کد یافت نشد. کد TC-4082 را امتحان کنید.' : 'No order found. Try TC-4082.'}
          </div>
        )}
      </section>

      {/* Ticket Form & Active Queue */}
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <form onSubmit={handleSubmitTicket} className="space-y-4 rounded-2xl p-6 paper-panel lg:col-span-6">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--brass)]">
              {lang === 'fa' ? 'ثبت درخواست رسمی' : 'FORMAL SUPPORT REQUEST'}
            </div>
            <h2 className="mt-1 text-base font-bold">
              {lang === 'fa' ? 'ثبت تیکت یا فعال‌سازی ضمانت ۴۸ ساعته' : 'Submit Ticket or 48-Hour Warranty Claim'}
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={lang === 'fa' ? 'نام و نام خانوادگی *' : 'Full Name *'}
              className="h-10 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 text-xs outline-none focus:border-[var(--primary)]"
            />
            <input
              required
              type="tel"
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={lang === 'fa' ? 'شماره تماس *' : 'Phone *'}
              className="h-10 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 text-xs tabular-nums outline-none focus:border-[var(--primary)]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as SupportTicket['category'])}
              className="h-10 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 text-xs outline-none focus:border-[var(--primary)]"
            >
              <option value="warranty">{lang === 'fa' ? 'ضمانت ۴۸ ساعته شستشوی مجدد' : '48-Hour Re-Clean Warranty'}</option>
              <option value="reschedule">{lang === 'fa' ? 'هماهنگی یا تغییر ساعت اعزام' : 'Reschedule / Access Note'}</option>
              <option value="commercial">{lang === 'fa' ? 'پیش‌فاکتور قرارداد سازمانی' : 'Commercial B2B Quote'}</option>
              <option value="pricing">{lang === 'fa' ? 'کارشناسی تعرفه' : 'Tariff Inquiry'}</option>
              <option value="other">{lang === 'fa' ? 'سایر موارد' : 'General Support'}</option>
            </select>
            <input
              type="text"
              value={bookingCode}
              onChange={(e) => setBookingCode(e.target.value)}
              placeholder={lang === 'fa' ? 'کد سفارش (اختیاری)' : 'Order Code (optional)'}
              className="h-10 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 text-xs outline-none focus:border-[var(--primary)]"
            />
          </div>

          <input
            required
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={lang === 'fa' ? 'عنوان درخواست *' : 'Subject *'}
            className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 text-xs outline-none focus:border-[var(--primary)]"
          />

          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={lang === 'fa' ? 'جزئیات درخواست خود را بنویسید...' : 'Provide full details...'}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] p-3.5 text-xs outline-none focus:border-[var(--primary)]"
          />

          <Button type="submit" variant="primary" size="lg" className="w-full">
            <span className="btn-label">{lang === 'fa' ? 'ارسال به واحد پشتیبانی' : 'Submit Support Request'}</span>
          </Button>
        </form>

        <div className="space-y-6 lg:col-span-6">
          <div className="space-y-3 rounded-2xl p-6 paper-panel">
            <h2 className="text-sm font-bold">{lang === 'fa' ? 'تیکت‌های اخیر ثبت‌شده' : 'Recent Support Ledger'}</h2>
            <div className="divide-y divide-[var(--border)]">
              {tickets.slice(0, 4).map((t) => (
                <div key={t.id} className="space-y-2 py-3.5 first:pt-1 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold">
                      {t.ticketCode} — {t.subject}
                    </span>
                    <TicketStatusBadge status={t.status} />
                  </div>
                  <p className="text-xs text-[var(--muted-foreground)]">{t.message}</p>
                  {t.replies.length > 0 && (
                    <div className="rounded-xl bg-[var(--background)] p-3 text-[11px]">
                      <span className="font-bold text-[var(--primary)]">
                        {lang === 'fa' ? 'پاسخ کارشناس: ' : 'Concierge: '}
                      </span>
                      {t.replies[t.replies.length - 1].text}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 rounded-2xl p-6 paper-panel">
            <h3 className="text-sm font-bold">{lang === 'fa' ? 'راهنمای سریع' : 'Quick Answers'}</h3>
            <div className="divide-y divide-[var(--border)]">
              {FAQ_ITEMS.slice(0, 3).map((f) => (
                <div key={f.qEn} className="py-3 first:pt-1 last:pb-0">
                  <div className="text-xs font-semibold">{lang === 'fa' ? f.qFa : f.qEn}</div>
                  <p className="mt-1 text-[11px] leading-6 text-[var(--muted-foreground)]">
                    {lang === 'fa' ? f.aFa : f.aEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
