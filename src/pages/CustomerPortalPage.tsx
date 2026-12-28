import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarClock,
  FileText,
  Plus,
  Repeat,
  ShieldCheck,
  Star,
  Ticket,
  UserCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { BookingStatusBadge, TicketStatusBadge } from '../components/StatusBadge';
import { formatCurrency } from '../utils/format';

export function CustomerPortalPage() {
  const { lang, bookings, tickets, rescheduleBooking, updateBookingStatus, addReview } = useApp();
  const [rescheduleId, setRescheduleId] = useState<string | null>(null);
  const [newSlot, setNewSlot] = useState('14:00 - 16:00');
  const [newDate, setNewDate] = useState('پنج‌شنبه ۱۱ دی');
  const [reviewingCode, setReviewingCode] = useState<string | null>(null);
  const [quickComment, setQuickComment] = useState('');

  usePageSeo({
    titleFa: 'پنل مشتری | مدیریت سفارش‌ها، زمان‌بندی دوره‌ای و فاکتورها — تمیزچی',
    titleEn: 'Customer Portal | Manage Bookings, Invoices & Feedback — TamizChi',
    descriptionFa: 'مدیریت سفارش‌های فعال، تغییر زمان اعزام، ثبت بازخورد سریع و مشاهده فاکتورهای دیجیتال در پنل مشتری تمیزچی.',
    descriptionEn: 'Manage active bookings, reschedule dispatch windows, view invoices, and submit verified reviews.',
    path: '/portal',
    lang,
  });

  const activeBookings = bookings.filter((b) => !['completed', 'cancelled'].includes(b.status));
  const pastBookings = bookings.filter((b) => ['completed', 'cancelled'].includes(b.status));

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6">
      {/* Client Profile Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6 surface-card">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent)] text-[var(--accent-foreground)]">
            <UserCircle2 className="h-8 w-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold">
                {lang === 'fa' ? 'پنل مشتری — سارا فرهادی' : 'Client Portal — Sara Farhadi'}
              </h1>
              <span className="rounded-full bg-[var(--success-soft)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--success-ink)]">
                {lang === 'fa' ? 'عضو ویژه باشگاه مشتریان' : 'VIP Member'}
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
              {lang === 'fa'
                ? 'زعفرانیه، تهران • ۰۹۱۲۴۸۲۹۱۰۴ • اعتبار ضمانت ۴۸ ساعته فعال'
                : 'Zafaraniyeh, Tehran • 09124829104 • 48h Warranty Active'}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/booking"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--primary)] px-5 py-2.5 text-xs font-bold text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]"
          >
            <Plus className="h-4 w-4" />
            <span>{lang === 'fa' ? 'ثبت سفارش جدید' : 'New Booking'}</span>
          </Link>
          <Link
            to="/support"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2.5 text-xs font-semibold hover:border-[var(--primary)]"
          >
            <ShieldCheck className="h-4 w-4 text-[var(--primary)]" />
            <span>{lang === 'fa' ? 'درخواست ضمانت ۴۸ ساعته' : '48h Warranty Claim'}</span>
          </Link>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Active & Past Bookings */}
        <div className="space-y-6 lg:col-span-8">
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <CalendarClock className="h-4 w-4 text-[var(--primary)]" />
              <span>{lang === 'fa' ? 'سفارش‌های فعال و زمان‌بندی‌شده' : 'Active & Scheduled Bookings'}</span>
            </h2>

            {activeBookings.map((b) => (
              <div key={b.id} className="space-y-4 rounded-2xl p-5 surface-card">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-extrabold tabular-nums">{b.trackingCode}</span>
                      <BookingStatusBadge status={b.status} />
                      {b.isRecurring && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent-foreground)]">
                          <Repeat className="h-3 w-3" />
                          {lang === 'fa' ? 'سرویس دوره‌ای' : 'Recurring'}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-xs text-[var(--muted-foreground)]">
                      {b.dateLabelFa} • {b.timeSlot} • {b.technicianName}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">{b.address}</div>
                  </div>
                  <div className="text-end">
                    <div className="text-base font-extrabold text-[var(--primary)] tabular-nums">
                      {formatCurrency(b.totalPrice, lang)}
                    </div>
                    <div className="text-[10px] text-[var(--muted-foreground)]">
                      {lang === 'fa' ? 'پرداخت پس از رضایت' : 'Pay after satisfaction'}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {b.items.map((i) => (
                    <span
                      key={i.serviceId}
                      className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 text-[11px]"
                    >
                      {lang === 'fa' ? i.nameFa : i.nameEn} × {i.quantity}
                    </span>
                  ))}
                </div>

                {/* Inline Reschedule Controls */}
                {rescheduleId === b.id ? (
                  <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--primary)]/40 bg-[var(--background)] p-3">
                    <select
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1.5 text-xs"
                    >
                      <option value="چهارشنبه ۱۰ دی">چهارشنبه ۱۰ دی</option>
                      <option value="پنج‌شنبه ۱۱ دی">پنج‌شنبه ۱۱ دی</option>
                      <option value="شنبه ۱۳ دی">شنبه ۱۳ دی</option>
                    </select>
                    <select
                      value={newSlot}
                      onChange={(e) => setNewSlot(e.target.value)}
                      className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1.5 text-xs"
                    >
                      <option value="09:00 - 11:00">09:00 - 11:00</option>
                      <option value="14:00 - 16:00">14:00 - 16:00</option>
                      <option value="16:00 - 18:00">16:00 - 18:00</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        rescheduleBooking(b.id, newDate, '2026-12-31', newSlot);
                        setRescheduleId(null);
                      }}
                      className="rounded-full bg-[var(--primary)] px-3.5 py-1.5 text-xs font-bold text-[var(--primary-foreground)] cursor-pointer"
                    >
                      {lang === 'fa' ? 'ذخیره زمان جدید' : 'Save'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRescheduleId(null)}
                      className="text-xs text-[var(--muted-foreground)] cursor-pointer"
                    >
                      {lang === 'fa' ? 'انصراف' : 'Cancel'}
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2 border-t border-[var(--border)] pt-3">
                    <button
                      type="button"
                      onClick={() => setRescheduleId(b.id)}
                      className="rounded-full border border-[var(--border)] px-3.5 py-1.5 text-xs font-semibold hover:border-[var(--primary)] cursor-pointer"
                    >
                      {lang === 'fa' ? 'تغییر زمان اعزام' : 'Reschedule'}
                    </button>
                    <button
                      type="button"
                      onClick={() => updateBookingStatus(b.id, 'cancelled')}
                      className="rounded-full border border-[var(--border)] px-3.5 py-1.5 text-xs font-semibold text-[var(--destructive-ink)] hover:bg-[var(--destructive-soft)] cursor-pointer"
                    >
                      {lang === 'fa' ? 'لغو سفارش' : 'Cancel'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Completed Orders & Quick Feedback */}
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <FileText className="h-4 w-4 text-[var(--primary)]" />
              <span>{lang === 'fa' ? 'سوابق سفارش‌ها و فاکتورهای دیجیتال' : 'Order History & Digital Invoices'}</span>
            </h2>
            {pastBookings.map((b) => (
              <div key={b.id} className="space-y-3 rounded-2xl p-5 surface-card">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold tabular-nums">{b.trackingCode}</span>
                      <BookingStatusBadge status={b.status} />
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                      {b.dateLabelFa} • {b.technicianName}
                    </div>
                  </div>
                  <div className="text-sm font-bold tabular-nums">{formatCurrency(b.totalPrice, lang)}</div>
                </div>

                {reviewingCode === b.trackingCode ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={quickComment}
                      onChange={(e) => setQuickComment(e.target.value)}
                      placeholder={lang === 'fa' ? 'نظر کوتاه شما درباره کیفیت کار...' : 'Quick feedback...'}
                      className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-xs outline-none focus:border-[var(--primary)]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!quickComment.trim()) return;
                        addReview({
                          customerName: b.customerName,
                          zoneFa: b.zoneNameFa,
                          zoneEn: b.zoneNameEn,
                          serviceFa: b.items[0]?.nameFa ?? 'خدمات تمیزچی',
                          serviceEn: b.items[0]?.nameEn ?? 'TamizChi Service',
                          rating: 5,
                          cleanliness: 5,
                          punctuality: 5,
                          behavior: 5,
                          commentFa: quickComment,
                          commentEn: quickComment,
                          bookingCode: b.trackingCode,
                        });
                        setReviewingCode(null);
                        setQuickComment('');
                      }}
                      className="rounded-xl bg-[var(--primary)] px-4 py-2 text-xs font-bold text-[var(--primary-foreground)] cursor-pointer"
                    >
                      {lang === 'fa' ? 'ارسال' : 'Post'}
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {!b.reviewed && b.status === 'completed' && (
                      <button
                        type="button"
                        onClick={() => setReviewingCode(b.trackingCode)}
                        className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-foreground)] cursor-pointer"
                      >
                        <Star className="h-3.5 w-3.5" />
                        <span>{lang === 'fa' ? 'ثبت امتیاز و بازخورد' : 'Rate & Review'}</span>
                      </button>
                    )}
                    <Link
                      to="/booking"
                      className="rounded-full border border-[var(--border)] px-3.5 py-1.5 text-xs font-semibold hover:border-[var(--primary)]"
                    >
                      {lang === 'fa' ? 'سفارش مجدد' : 'Re-book'}
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar: My Support Tickets & Loyalty */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="space-y-3 rounded-3xl p-5 surface-card">
            <h3 className="flex items-center gap-2 text-sm font-bold">
              <Ticket className="h-4 w-4 text-[var(--primary)]" />
              <span>{lang === 'fa' ? 'تیکت‌های پشتیبانی شما' : 'Your Support Tickets'}</span>
            </h3>
            {tickets.slice(0, 3).map((t) => (
              <div key={t.id} className="space-y-1.5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold">{t.ticketCode}</span>
                  <TicketStatusBadge status={t.status} />
                </div>
                <div className="text-xs font-medium">{t.subject}</div>
              </div>
            ))}
            <Link
              to="/support"
              className="block w-full rounded-full border border-[var(--border)] py-2 text-center text-xs font-semibold hover:border-[var(--primary)]"
            >
              {lang === 'fa' ? 'ثبت تیکت جدید' : 'Open New Ticket'}
            </Link>
          </div>

          <div className="space-y-3 rounded-3xl bg-[var(--accent)] p-5 text-[var(--accent-foreground)]">
            <div className="text-sm font-bold">
              {lang === 'fa' ? 'برنامه شستشوی فصلی فعال' : 'Seasonal Care Plan Active'}
            </div>
            <p className="text-xs leading-6 opacity-90">
              {lang === 'fa'
                ? 'با عضویت در برنامه شستشوی هر ۶ ماه یک‌بار، ۱۰٪ تخفیف وفاداری و اولویت انتخاب متخصص دریافت می‌کنید.'
                : 'Your semi-annual plan unlocks 10% loyalty savings and priority specialist assignment.'}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
