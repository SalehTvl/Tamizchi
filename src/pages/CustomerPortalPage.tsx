import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { BookingStatusBadge, TicketStatusBadge } from '../components/StatusBadge';
import { formatCurrency } from '../utils/format';
import { Button, ButtonLink } from '../components/ui/Primitives';

export function CustomerPortalPage() {
  const { lang, bookings, tickets, rescheduleBooking, updateBookingStatus, addReview } = useApp();
  const [rescheduleId, setRescheduleId] = useState<string | null>(null);
  const [newSlot, setNewSlot] = useState('14:00 - 16:00');
  const [newDate, setNewDate] = useState('پنج‌شنبه ۱۱ دی');
  const [reviewingCode, setReviewingCode] = useState<string | null>(null);
  const [quickComment, setQuickComment] = useState('');

  usePageSeo({
    titleFa: 'پنل مشتری | مدیریت سفارش‌ها، تغییر زمان و فاکتورها — تمیزچی',
    titleEn: 'Client Portal | Appointments, Invoices & Feedback — TamizChi',
    descriptionFa: 'مدیریت سفارش‌های فعال، تغییر زمان اعزام، ثبت بازخورد سریع و مشاهده فاکتورهای دیجیتال در پنل مشتری تمیزچی.',
    descriptionEn: 'Manage active appointments, reschedule arrival windows, inspect invoices, and submit verified reviews.',
    path: '/portal',
    lang,
  });

  const activeBookings = bookings.filter((b) => !['completed', 'cancelled'].includes(b.status));
  const pastBookings = bookings.filter((b) => ['completed', 'cancelled'].includes(b.status));

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:space-y-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
            {lang === 'fa' ? 'پنل مشتری — سارا فرهادی' : 'Client Portal — Sara Farhadi'}
          </h1>
          <p className="text-xs text-[var(--muted-foreground)]">
            {lang === 'fa'
              ? 'زعفرانیه، تهران • ۰۹۱۲۴۸۲۹۱۰۴ • اشتراک نگهداری فصلی فعال'
              : 'Zafaraniyeh, Tehran • 09124829104 • Seasonal Care Plan Active'}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
          <ButtonLink to="/booking" variant="primary" size="md" className="w-full sm:w-auto">
            <Plus className="size-4" />
            <span className="btn-label">{lang === 'fa' ? 'رزرو نوبت جدید' : 'New Appointment'}</span>
          </ButtonLink>
          <ButtonLink to="/support" variant="outline" size="md" className="w-full sm:w-auto">
            <span className="btn-label">{lang === 'fa' ? 'ضمانت ۴۸ ساعته' : '48h Warranty'}</span>
          </ButtonLink>
        </div>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          {/* Active Appointments */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
              {lang === 'fa' ? 'نوبت‌های فعال و زمان‌بندی‌شده' : 'Active & Upcoming Appointments'}
            </h2>

            {activeBookings.map((b) => (
              <div key={b.id} className="space-y-4 rounded-2xl p-6 paper-panel">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-extrabold tabular-nums">{b.trackingCode}</span>
                      <BookingStatusBadge status={b.status} />
                      {b.isRecurring && (
                        <span className="inline-flex h-6 items-center rounded-full bg-[var(--muted)] px-2.5 text-[11px] font-medium">
                          {lang === 'fa' ? 'دوره‌ای' : 'Recurring'}
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 text-xs font-medium">
                      {b.dateLabelFa} • <span className="tabular-nums">{b.timeSlot}</span> • {b.technicianName}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--muted-foreground)]">{b.address}</div>
                  </div>
                  <div className="text-end">
                    <div className="text-base font-extrabold text-[var(--primary)] tabular-nums">
                      {formatCurrency(b.totalPrice, lang)}
                    </div>
                    <div className="text-[11px] text-[var(--muted-foreground)]">
                      {lang === 'fa' ? 'تسویه پس از رضایت' : 'Pay upon inspection'}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {b.items.map((i) => (
                    <span
                      key={i.serviceId}
                      className="rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 text-[11px]"
                    >
                      {lang === 'fa' ? i.nameFa : i.nameEn} × {i.quantity}
                    </span>
                  ))}
                </div>

                {rescheduleId === b.id ? (
                  <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] p-3">
                    <select
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      className="h-9 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 text-xs"
                    >
                      <option value="چهارشنبه ۱۰ دی">چهارشنبه ۱۰ دی</option>
                      <option value="پنج‌شنبه ۱۱ دی">پنج‌شنبه ۱۱ دی</option>
                      <option value="شنبه ۱۳ دی">شنبه ۱۳ دی</option>
                    </select>
                    <select
                      value={newSlot}
                      onChange={(e) => setNewSlot(e.target.value)}
                      className="h-9 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 text-xs tabular-nums"
                    >
                      <option value="09:00 - 11:00">09:00 - 11:00</option>
                      <option value="14:00 - 16:00">14:00 - 16:00</option>
                      <option value="16:00 - 18:00">16:00 - 18:00</option>
                    </select>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        rescheduleBooking(b.id, newDate, '2026-12-31', newSlot);
                        setRescheduleId(null);
                      }}
                    >
                      <span className="btn-label">{lang === 'fa' ? 'ذخیره نوبت' : 'Save'}</span>
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setRescheduleId(null)}>
                      <span className="btn-label">{lang === 'fa' ? 'انصراف' : 'Cancel'}</span>
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2 border-t border-[var(--border)] pt-3.5">
                    <Button variant="outline" size="sm" onClick={() => setRescheduleId(b.id)}>
                      <span className="btn-label">{lang === 'fa' ? 'تغییر زمان اعزام' : 'Reschedule'}</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="!text-[var(--destructive-ink)] hover:!bg-[var(--destructive-soft)]"
                      onClick={() => updateBookingStatus(b.id, 'cancelled')}
                    >
                      <span className="btn-label">{lang === 'fa' ? 'لغو نوبت' : 'Cancel Order'}</span>
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Past Orders */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
              {lang === 'fa' ? 'سوابق و فاکتورهای پیشین' : 'Completed Appointments & Invoices'}
            </h2>
            {pastBookings.map((b) => (
              <div key={b.id} className="space-y-3 rounded-2xl p-5 paper-panel">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold tabular-nums">{b.trackingCode}</span>
                      <BookingStatusBadge status={b.status} />
                    </div>
                    <div className="mt-1 text-xs text-[var(--muted-foreground)]">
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
                      placeholder={lang === 'fa' ? 'ثبت نظر کوتاه درباره کیفیت کار...' : 'Write your review...'}
                      className="h-9 flex-1 rounded-full border border-[var(--border)] bg-[var(--background)] px-3.5 text-xs outline-none focus:border-[var(--primary)]"
                    />
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        if (!quickComment.trim()) return;
                        addReview({
                          customerName: b.customerName,
                          zoneFa: b.zoneNameFa,
                          zoneEn: b.zoneNameEn,
                          serviceFa: b.items[0]?.nameFa ?? 'خدمات تمیزچی',
                          serviceEn: b.items[0]?.nameEn ?? 'TamizChi Care',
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
                    >
                      <span className="btn-label">{lang === 'fa' ? 'ثبت' : 'Post'}</span>
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {!b.reviewed && b.status === 'completed' && (
                      <Button variant="subtle" size="sm" onClick={() => setReviewingCode(b.trackingCode)}>
                        <span className="btn-label">{lang === 'fa' ? 'ثبت بازخورد' : 'Leave Review'}</span>
                      </Button>
                    )}
                    <ButtonLink to="/booking" variant="outline" size="sm">
                      <span className="btn-label">{lang === 'fa' ? 'تکرار سفارش' : 'Book Again'}</span>
                    </ButtonLink>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
          <div className="space-y-3 rounded-2xl p-5 paper-panel">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
              {lang === 'fa' ? 'تیکت‌های پشتیبانی شما' : 'Support Requests'}
            </h3>
            <div className="divide-y divide-[var(--border)]">
              {tickets.slice(0, 3).map((t) => (
                <div key={t.id} className="space-y-1.5 py-3 first:pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tabular-nums">{t.ticketCode}</span>
                    <TicketStatusBadge status={t.status} />
                  </div>
                  <div className="text-xs text-[var(--muted-foreground)]">{t.subject}</div>
                </div>
              ))}
            </div>
            <ButtonLink to="/support" variant="outline" size="sm" className="w-full">
              <span className="btn-label">{lang === 'fa' ? 'ثبت درخواست جدید' : 'New Request'}</span>
            </ButtonLink>
          </div>

          <div className="space-y-2 rounded-2xl bg-[var(--primary)] p-6 text-[var(--primary-foreground)]">
            <div className="text-xs font-semibold uppercase tracking-wider opacity-75">
              {lang === 'fa' ? 'طرح نگهداری فصلی' : 'LOYALTY CARE'}
            </div>
            <div className="text-sm font-bold">
              {lang === 'fa' ? '۱۰٪ تخفیف وفاداری فعال' : '10% Recurring Care Privilege'}
            </div>
            <p className="text-xs leading-6 opacity-85">
              {lang === 'fa'
                ? 'اولویت تخصیص متخصص ثابت و تخفیف خودکار برای شستشوی هر ۶ ماه یک‌بار مبلمان و خوشخواب.'
                : 'Priority specialist matching and 10% loyalty savings on semi-annual visits.'}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
