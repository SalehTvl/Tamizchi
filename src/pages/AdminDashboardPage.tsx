import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { BookingStatusBadge, TicketStatusBadge } from '../components/StatusBadge';
import { formatCurrency, formatNumber } from '../utils/format';
import { Button } from '../components/ui/Primitives';
import type { BookingStatus, Technician } from '../types';

type AdminTab = 'overview' | 'schedule' | 'orders' | 'team' | 'reviews' | 'tickets' | 'pricing_seo';

export function AdminDashboardPage() {
  const {
    lang,
    bookings,
    updateBookingStatus,
    assignTechnician,
    technicians,
    updateTechnicianStatus,
    reviews,
    replyToReview,
    toggleReviewStatus,
    tickets,
    replyToTicket,
    updateTicketStatus,
    services,
    updateServicePrice,
    resetDemoData,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [statusFilter, setStatusFilter] = useState<'all' | BookingStatus>('all');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [ticketDrafts, setTicketDrafts] = useState<Record<string, string>>({});
  const [priceDrafts, setPriceDrafts] = useState<Record<string, string>>({});

  usePageSeo({
    titleFa: 'پنل مدیریت و صاحب کسب‌وکار تمیزچی | عملیات، اعزام و سئو',
    titleEn: 'TamizChi Business Owner Workspace',
    descriptionFa: 'مدیریت سفارش‌ها، تقویم اعزام تیم‌ها، نظرات، تیکت‌های پشتیبانی، تعرفه‌ها و سلامت سئو گوگل و هوش مصنوعی.',
    descriptionEn: 'Manage bookings, dispatch calendar, fleet, reviews, support tickets, live pricing, and SEO/GEO health.',
    path: '/admin',
    lang,
  });

  const totalRevenue = bookings
    .filter((b) => b.status !== 'cancelled')
    .reduce((s, b) => s + b.totalPrice, 0);
  const activeOrdersCount = bookings.filter((b) => !['completed', 'cancelled'].includes(b.status)).length;
  const openTicketsCount = tickets.filter((t) => t.status !== 'resolved').length;
  const avgRating =
    reviews.reduce((s, r) => s + r.rating, 0) / Math.max(1, reviews.length);

  const navItems: { id: AdminTab; num: string; fa: string; en: string; badge?: number }[] = [
    { id: 'overview', num: '01', fa: 'خلاصه عملکرد و فروش', en: 'Executive Overview' },
    { id: 'schedule', num: '02', fa: 'تقویم اعزام تیم‌ها', en: 'Dispatch Schedule' },
    { id: 'orders', num: '03', fa: 'مدیریت سفارش‌ها', en: 'Orders Ledger', badge: activeOrdersCount },
    { id: 'team', num: '04', fa: 'ناوگان متخصصین', en: 'Specialist Fleet' },
    { id: 'reviews', num: '05', fa: 'نظرات و پاسخ‌گویی', en: 'Client Reviews' },
    { id: 'tickets', num: '06', fa: 'پشتیبانی و ضمانت', en: 'Support & Warranty', badge: openTicketsCount },
    { id: 'pricing_seo', num: '07', fa: 'تعرفه زنده و سئو / AI', en: 'Tariffs & SEO / GEO' },
  ];

  const weeklyChart = [
    { dayFa: 'شنبه', dayEn: 'Sat', value: 14.2 },
    { dayFa: 'یکشنبه', dayEn: 'Sun', value: 18.6 },
    { dayFa: 'دوشنبه', dayEn: 'Mon', value: 16.4 },
    { dayFa: 'سه‌شنبه', dayEn: 'Tue', value: 24.8 },
    { dayFa: 'چهارشنبه', dayEn: 'Wed', value: 21.5 },
    { dayFa: 'پنج‌شنبه', dayEn: 'Thu', value: 29.4 },
    { dayFa: 'جمعه', dayEn: 'Fri', value: 19.8 },
  ];

  const filteredBookings =
    statusFilter === 'all' ? bookings : bookings.filter((b) => b.status === statusFilter);

  const groupedByDate = bookings.reduce<Record<string, typeof bookings>>((acc, b) => {
    const key = b.dateLabelFa;
    if (!acc[key]) acc[key] = [];
    acc[key].push(b);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Clean Workspace Sidebar */}
        <aside className="lg:sticky lg:top-24 lg:col-span-3">
          <div className="space-y-4 rounded-2xl p-4 paper-panel">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-1 pb-3.5">
              <div>
                <h1 className="text-sm font-extrabold">
                  {lang === 'fa' ? 'پنل صاحب کسب‌وکار' : 'Owner Workspace'}
                </h1>
                <div className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                  {lang === 'fa' ? 'کنترل عملیات زنده تمیزچی' : 'TamizChi Live Operations'}
                </div>
              </div>
              <span className="size-2 rounded-full bg-[var(--success)]" title="Live" />
            </div>

            <nav className="space-y-1">
              {navItems.map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`flex h-10 w-full items-center justify-between rounded-xl px-3 text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                      active
                        ? 'bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold'
                        : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-[10px] opacity-65 tabular-nums">{item.num}</span>
                      <span className="btn-label">{lang === 'fa' ? item.fa : item.en}</span>
                    </span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span
                        className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold tabular-nums ${
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-[var(--muted)] text-[var(--foreground)]'
                        }`}
                      >
                        {formatNumber(item.badge, lang)}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="border-t border-[var(--border)] pt-3">
              <Button variant="outline" size="sm" onClick={resetDemoData} className="w-full">
                <RotateCcw className="size-3.5" />
                <span className="btn-label">
                  {lang === 'fa' ? 'بازنشانی داده‌های دمو' : 'Reset Demo State'}
                </span>
              </Button>
            </div>
          </div>
        </aside>

        {/* Workspace Main Content */}
        <section className="space-y-6 lg:col-span-9">
          {/* 01 OVERVIEW */}
          {tab === 'overview' && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  {
                    labelFa: 'ارزش سفارش‌های فعال و ثبت‌شده',
                    labelEn: 'Booked Gross Volume',
                    value: formatCurrency(totalRevenue, lang),
                    subFa: '+۱۸.۴٪ رشد هفتگی',
                    subEn: '+18.4% week-over-week',
                  },
                  {
                    labelFa: 'سفارش‌های در جریان اعزام',
                    labelEn: 'Active Dispatch Queue',
                    value: formatNumber(activeOrdersCount, lang),
                    subFa: `از مجموع ${formatNumber(bookings.length, 'fa')} پرونده`,
                    subEn: `Out of ${bookings.length} total orders`,
                  },
                  {
                    labelFa: 'شاخص رضایت پس از تحویل',
                    labelEn: 'Post-Inspection CSAT',
                    value: `${formatNumber(Number(avgRating.toFixed(2)), lang)} / ${lang === 'fa' ? '۵' : '5'}`,
                    subFa: '۹۸.۴٪ تأیید در بازدید اول',
                    subEn: '98.4% first-pass approval',
                  },
                  {
                    labelFa: 'تیکت و ضمانت در انتظار',
                    labelEn: 'Open Support Queue',
                    value: formatNumber(openTicketsCount, lang),
                    subFa: 'پاسخگویی زیر ۱۲ دقیقه',
                    subEn: 'SLA response < 12 min',
                  },
                ].map((kpi) => (
                  <div key={kpi.labelEn} className="space-y-2 rounded-2xl p-5 paper-panel">
                    <div className="text-[11px] font-medium text-[var(--muted-foreground)]">
                      {lang === 'fa' ? kpi.labelFa : kpi.labelEn}
                    </div>
                    <div className="text-xl font-extrabold tabular-nums">{kpi.value}</div>
                    <div className="text-[11px] font-semibold text-[var(--success-ink)]">
                      {lang === 'fa' ? kpi.subFa : kpi.subEn}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-4 rounded-2xl p-6 paper-panel lg:col-span-7">
                  <div>
                    <h2 className="text-sm font-bold">
                      {lang === 'fa' ? 'فروش هفتگی (میلیون تومان)' : 'Weekly Revenue (M Toman)'}
                    </h2>
                    <p className="text-[11px] text-[var(--muted-foreground)]">
                      {lang === 'fa' ? 'تجمیع سفارش‌های مسکونی و قراردادهای سازمانی' : 'Residential + B2B combined volume'}
                    </p>
                  </div>
                  <div className="flex h-48 items-end justify-between gap-2.5 pt-4">
                    {weeklyChart.map((d) => (
                      <div key={d.dayEn} className="flex flex-1 flex-col items-center gap-2">
                        <span className="text-[10px] font-bold text-[var(--muted-foreground)] tabular-nums">
                          {formatNumber(d.value, lang)}
                        </span>
                        <div className="flex h-32 w-full items-end rounded-lg bg-[var(--muted)] p-1">
                          <div
                            className="w-full rounded-md bg-[var(--primary)]"
                            style={{ height: `${(d.value / 32) * 100}%` }}
                          />
                        </div>
                        <span className="text-[11px] text-[var(--muted-foreground)]">
                          {lang === 'fa' ? d.dayFa : d.dayEn}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 rounded-2xl p-6 paper-panel lg:col-span-5">
                  <h2 className="text-sm font-bold">
                    {lang === 'fa' ? 'وضعیت لحظه‌ای ناوگان' : 'Live Specialist Availability'}
                  </h2>
                  <div className="divide-y divide-[var(--border)]">
                    {technicians.map((t) => (
                      <div key={t.id} className="flex items-center justify-between py-2.5 text-xs">
                        <div>
                          <div className="font-bold">{lang === 'fa' ? t.nameFa : t.nameEn}</div>
                          <div className="text-[11px] text-[var(--muted-foreground)]">{t.zonesFa.join(' • ')}</div>
                        </div>
                        <span
                          className={`inline-flex h-6 items-center rounded-full px-2.5 text-[10px] font-bold whitespace-nowrap ${
                            t.status === 'available'
                              ? 'bg-[var(--success-soft)] text-[var(--success-ink)]'
                              : t.status === 'on_job'
                                ? 'bg-[var(--info-soft)] text-[var(--info-ink)]'
                                : 'bg-[var(--muted)] text-[var(--muted-foreground)]'
                          }`}
                        >
                          {t.status === 'available'
                            ? lang === 'fa' ? 'آماده اعزام' : 'Available'
                            : t.status === 'on_job'
                              ? lang === 'fa' ? 'در محل مشتری' : 'On Site'
                              : lang === 'fa' ? 'آفلاین' : 'Off Duty'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* 02 SCHEDULE */}
          {tab === 'schedule' && (
            <div className="space-y-6 rounded-2xl p-6 paper-panel">
              <div>
                <h2 className="text-base font-bold">
                  {lang === 'fa' ? 'برد زمان‌بندی اعزام تیم‌ها' : 'Team Dispatch Schedule'}
                </h2>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {lang === 'fa'
                    ? 'تخصیص زنده متخصص به نوبت‌های ثبت‌شده در تهران و کرج'
                    : 'Live specialist assignment across Tehran & Karaj time windows'}
                </p>
              </div>

              <div className="space-y-6">
                {Object.entries(groupedByDate).map(([dateLabel, dayBookings]) => (
                  <div key={dateLabel} className="space-y-3">
                    <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2 text-xs font-extrabold">
                      <span>{dateLabel}</span>
                      <span className="rounded-full bg-[var(--muted)] px-2 py-0.5 text-[10px] font-semibold">
                        {formatNumber(dayBookings.length, lang)}
                      </span>
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      {dayBookings.map((b) => (
                        <div key={b.id} className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold tabular-nums">{b.timeSlot}</span>
                            <BookingStatusBadge status={b.status} />
                          </div>
                          <div>
                            <div className="text-xs font-bold">
                              {b.trackingCode} — {b.customerName}
                            </div>
                            <div className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                              {b.zoneNameFa} • {b.address}
                            </div>
                          </div>
                          <div className="flex items-center justify-between border-t border-[var(--border)] pt-2.5 text-xs">
                            <select
                              value={b.technicianId}
                              onChange={(e) => assignTechnician(b.id, e.target.value)}
                              className="h-8 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2 text-xs font-medium"
                            >
                              {technicians.map((t) => (
                                <option key={t.id} value={t.id}>
                                  {lang === 'fa' ? t.nameFa : t.nameEn}
                                </option>
                              ))}
                            </select>
                            <span className="font-bold text-[var(--primary)] tabular-nums">
                              {formatCurrency(b.totalPrice, lang)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 03 ORDERS */}
          {tab === 'orders' && (
            <div className="space-y-4 rounded-2xl p-6 paper-panel">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-bold">
                  {lang === 'fa' ? 'دفتر سفارش‌ها و تغییر وضعیت' : 'Orders & CRM Ledger'}
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {(['all', 'pending', 'confirmed', 'in_progress', 'completed'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`inline-flex h-8 items-center rounded-full border px-3 text-[11px] font-semibold whitespace-nowrap leading-none cursor-pointer ${
                        statusFilter === st
                          ? 'border-transparent bg-[var(--primary)] text-[var(--primary-foreground)]'
                          : 'border-[var(--border)] bg-[var(--background)]'
                      }`}
                    >
                      <span className="btn-label">{st === 'all' ? (lang === 'fa' ? 'همه' : 'All') : st}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[var(--border)]">
                {filteredBookings.map((b) => (
                  <div
                    key={b.id}
                    className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-extrabold tabular-nums">{b.trackingCode}</span>
                        <span className="text-xs font-bold">{b.customerName}</span>
                        <BookingStatusBadge status={b.status} />
                      </div>
                      <div className="text-[11px] text-[var(--muted-foreground)]">
                        {b.phone} • {b.zoneNameFa} • {b.dateLabelFa} ({b.timeSlot})
                      </div>
                      <div className="text-xs font-bold text-[var(--primary)] tabular-nums">
                        {formatCurrency(b.totalPrice, lang)}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={b.status}
                        onChange={(e) => updateBookingStatus(b.id, e.target.value as BookingStatus)}
                        className="h-9 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-xs font-medium"
                      >
                        <option value="pending">{lang === 'fa' ? 'در انتظار تأیید' : 'Pending'}</option>
                        <option value="confirmed">{lang === 'fa' ? 'تأیید شده' : 'Confirmed'}</option>
                        <option value="dispatched">{lang === 'fa' ? 'در مسیر' : 'Dispatched'}</option>
                        <option value="in_progress">{lang === 'fa' ? 'در حال اجرا' : 'In Progress'}</option>
                        <option value="completed">{lang === 'fa' ? 'تحویل شده' : 'Completed'}</option>
                        <option value="cancelled">{lang === 'fa' ? 'لغو شده' : 'Cancelled'}</option>
                      </select>
                      <select
                        value={b.technicianId}
                        onChange={(e) => assignTechnician(b.id, e.target.value)}
                        className="h-9 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-xs font-medium"
                      >
                        {technicians.map((t) => (
                          <option key={t.id} value={t.id}>
                            {lang === 'fa' ? t.nameFa : t.nameEn}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 04 TEAM */}
          {tab === 'team' && (
            <div className="grid gap-4 md:grid-cols-2">
              {technicians.map((t) => (
                <div key={t.id} className="space-y-3 rounded-2xl p-5 paper-panel">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-sm font-bold">{lang === 'fa' ? t.nameFa : t.nameEn}</h3>
                      <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                        {lang === 'fa' ? t.specialtyFa : t.specialtyEn}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[var(--brass)] tabular-nums">
                      {formatNumber(t.rating, lang)} ★
                    </span>
                  </div>
                  <div className="text-[11px] text-[var(--muted-foreground)]">
                    {t.zonesFa.join(' • ')} — {formatNumber(t.completedJobs, lang)} {lang === 'fa' ? 'ماموریت موفق' : 'completed'}
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
                    <span className="text-xs font-semibold tabular-nums" dir="ltr">{t.phone}</span>
                    <select
                      value={t.status}
                      onChange={(e) => updateTechnicianStatus(t.id, e.target.value as Technician['status'])}
                      className="h-8 rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 text-xs font-medium"
                    >
                      <option value="available">{lang === 'fa' ? 'آماده اعزام' : 'Available'}</option>
                      <option value="on_job">{lang === 'fa' ? 'در محل مشتری' : 'On Site'}</option>
                      <option value="off_duty">{lang === 'fa' ? 'آفلاین' : 'Off Duty'}</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 05 REVIEWS */}
          {tab === 'reviews' && (
            <div className="space-y-4 rounded-2xl p-6 paper-panel">
              <h2 className="text-base font-bold">
                {lang === 'fa' ? 'مدیریت بازخورد مشتریان' : 'Client Reviews & Official Responses'}
              </h2>
              <div className="divide-y divide-[var(--border)]">
                {reviews.map((r) => (
                  <div key={r.id} className="space-y-3 py-4 first:pt-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-bold">{r.customerName}</span>
                        <span className="mx-2 text-[11px] text-[var(--muted-foreground)]">
                          {r.zoneFa} • {r.rating}/5
                        </span>
                      </div>
                      <Button
                        variant={r.status === 'published' ? 'subtle' : 'outline'}
                        size="sm"
                        onClick={() => toggleReviewStatus(r.id)}
                      >
                        <span className="btn-label">
                          {r.status === 'published'
                            ? lang === 'fa' ? 'منتشر شده' : 'Published'
                            : lang === 'fa' ? 'مخفی' : 'Hidden'}
                        </span>
                      </Button>
                    </div>
                    <p className="text-xs leading-6">{r.commentFa}</p>
                    {r.adminReply && (
                      <div className="rounded-xl bg-[var(--background)] p-3 text-[11px]">
                        <span className="font-bold text-[var(--primary)]">پاسخ ثبت‌شده: </span>
                        {r.adminReply}
                      </div>
                    )}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={replyDrafts[r.id] ?? ''}
                        onChange={(e) => setReplyDrafts((p) => ({ ...p, [r.id]: e.target.value }))}
                        placeholder={lang === 'fa' ? 'پاسخ رسمی مدیریت...' : 'Write official response...'}
                        className="h-9 flex-1 rounded-full border border-[var(--border)] bg-[var(--background)] px-3.5 text-xs outline-none focus:border-[var(--primary)]"
                      />
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => {
                          const txt = (replyDrafts[r.id] ?? '').trim();
                          if (!txt) return;
                          replyToReview(r.id, txt);
                          setReplyDrafts((p) => ({ ...p, [r.id]: '' }));
                        }}
                      >
                        <span className="btn-label">{lang === 'fa' ? 'ثبت پاسخ' : 'Reply'}</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 06 SUPPORT TICKETS */}
          {tab === 'tickets' && (
            <div className="space-y-4 rounded-2xl p-6 paper-panel">
              <h2 className="text-base font-bold">
                {lang === 'fa' ? 'صف پشتیبانی و ضمانت ۴۸ ساعته' : 'Support & 48h Warranty Queue'}
              </h2>
              <div className="divide-y divide-[var(--border)]">
                {tickets.map((t) => (
                  <div key={t.id} className="space-y-3 py-4 first:pt-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-extrabold tabular-nums">{t.ticketCode}</span>
                        <span className="text-xs font-bold">{t.subject}</span>
                        <TicketStatusBadge status={t.status} />
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateTicketStatus(t.id, t.status === 'resolved' ? 'open' : 'resolved')}
                      >
                        <span className="btn-label">
                          {t.status === 'resolved'
                            ? lang === 'fa' ? 'بازگشایی' : 'Reopen'
                            : lang === 'fa' ? 'بستن پرونده' : 'Resolve'}
                        </span>
                      </Button>
                    </div>
                    <div className="text-[11px] text-[var(--muted-foreground)]">
                      {t.customerName} • {t.phone} {t.bookingCode ? `• ${t.bookingCode}` : ''}
                    </div>
                    <p className="text-xs leading-6">{t.message}</p>
                    {t.replies.map((rep, idx) => (
                      <div key={idx} className="rounded-xl bg-[var(--background)] p-3 text-[11px]">
                        <span className="font-bold text-[var(--primary)]">پشتیبانی ({rep.timeFa}): </span>
                        {rep.text}
                      </div>
                    ))}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={ticketDrafts[t.id] ?? ''}
                        onChange={(e) => setTicketDrafts((p) => ({ ...p, [t.id]: e.target.value }))}
                        placeholder={lang === 'fa' ? 'پاسخ کارشناس پشتیبانی...' : 'Type support reply...'}
                        className="h-9 flex-1 rounded-full border border-[var(--border)] bg-[var(--background)] px-3.5 text-xs outline-none focus:border-[var(--primary)]"
                      />
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => {
                          const txt = (ticketDrafts[t.id] ?? '').trim();
                          if (!txt) return;
                          replyToTicket(t.id, txt, 'support');
                          setTicketDrafts((p) => ({ ...p, [t.id]: '' }));
                        }}
                      >
                        <span className="btn-label">{lang === 'fa' ? 'ارسال' : 'Send'}</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 07 LIVE PRICING + SEO / GEO */}
          {tab === 'pricing_seo' && (
            <div className="space-y-6">
              <div className="space-y-4 rounded-2xl p-6 paper-panel">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                  <div>
                    <h2 className="text-base font-bold">
                      {lang === 'fa'
                        ? 'سلامت فنی سئو گوگل (FA/EN) و نمایه‌سازی هوش مصنوعی (GEO)'
                        : 'Bilingual Search & Generative AI Indexing Health'}
                    </h2>
                    <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                      {lang === 'fa'
                        ? 'آماده کروال و پیشنهاد مستقیم توسط Google، ChatGPT، Gemini و Perplexity'
                        : 'Verified machine-readable endpoints for Google, ChatGPT, Gemini & Perplexity'}
                    </p>
                  </div>
                  <span className="inline-flex h-7 items-center rounded-full bg-[var(--success-soft)] px-3 text-xs font-extrabold text-[var(--success-ink)] tabular-nums">
                    99 / 100
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { title: 'JSON-LD @graph', desc: 'HomeAndConstructionBusiness, OfferCatalog, FAQPage, AggregateRating' },
                    { title: '/llms.txt & /llms-full.txt', desc: 'Structured bilingual entity & tariff reference for LLM citations' },
                    { title: 'AI Crawler Allowlist', desc: 'GPTBot, OAI-SearchBot, Google-Extended, PerplexityBot, ClaudeBot' },
                    { title: 'Hreflang Alternates', desc: 'fa-IR, en, and x-default across HTML head & sitemap.xml' },
                    { title: 'Route-Level Metadata', desc: 'Dynamic <title>, meta description & BreadcrumbList schema' },
                    { title: 'Zero External Font Block', desc: 'Self-hosted Vazirmatn, Inter & Instrument Serif WOFF2' },
                  ].map((item) => (
                    <div key={item.title} className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-3.5">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span>{item.title}</span>
                        <Check className="size-3.5 text-[var(--success)]" />
                      </div>
                      <p className="mt-1.5 text-[11px] leading-5 text-[var(--muted-foreground)]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 rounded-2xl p-6 paper-panel">
                <div>
                  <h2 className="text-base font-bold">
                    {lang === 'fa' ? 'ویرایشگر زنده تعرفه‌های سایت' : 'Live Tariff Editor'}
                  </h2>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {lang === 'fa'
                      ? 'تغییر هر ردیف بلافاصله در صفحه تعرفه‌ها، ماشین‌حساب و فرم رزرو اعمال می‌شود.'
                      : 'Changes propagate immediately to the Rate Card, Estimator, and Booking flow.'}
                  </p>
                </div>

                <div className="divide-y divide-[var(--border)]">
                  {services
                    .filter((s) => s.price > 0)
                    .map((s) => (
                      <div
                        key={s.id}
                        className="flex flex-wrap items-center justify-between gap-3 py-3"
                      >
                        <div>
                          <div className="text-xs font-bold">{lang === 'fa' ? s.nameFa : s.nameEn}</div>
                          <div className="text-[11px] text-[var(--muted-foreground)] tabular-nums">
                            {formatCurrency(s.price, lang)}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            dir="ltr"
                            step={5000}
                            value={priceDrafts[s.id] ?? String(s.price)}
                            onChange={(e) => setPriceDrafts((p) => ({ ...p, [s.id]: e.target.value }))}
                            className="h-9 w-32 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-xs font-bold tabular-nums outline-none focus:border-[var(--primary)]"
                          />
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => {
                              const val = Number(priceDrafts[s.id] ?? s.price);
                              if (!Number.isNaN(val)) updateServicePrice(s.id, val);
                            }}
                          >
                            <span className="btn-label">{lang === 'fa' ? 'ذخیره' : 'Save'}</span>
                          </Button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
