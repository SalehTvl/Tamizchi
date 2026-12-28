import { useState } from 'react';
import {
  Activity,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  DollarSign,
  Globe2,
  Headphones,
  MessageSquare,
  RotateCcw,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { BookingStatusBadge, TicketStatusBadge } from '../components/StatusBadge';
import { formatCurrency, formatNumber } from '../utils/format';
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
    titleFa: 'پنل مدیریت و صاحب کسب‌وکار تمیزچی | داشبورد عملیاتی و سئو',
    titleEn: 'TamizChi Business Owner & Admin Dashboard',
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

  const navItems: { id: AdminTab; fa: string; en: string; icon: typeof BarChart3; badge?: number }[] = [
    { id: 'overview', fa: 'داشبورد و آمار فروش', en: 'Overview & KPIs', icon: BarChart3 },
    { id: 'schedule', fa: 'تقویم اعزام تیم‌ها', en: 'Dispatch Calendar', icon: CalendarDays },
    { id: 'orders', fa: 'مدیریت سفارش‌ها', en: 'Orders CRM', icon: ClipboardList, badge: activeOrdersCount },
    { id: 'team', fa: 'متخصصین و ناوگان', en: 'Specialists', icon: Users },
    { id: 'reviews', fa: 'بازخورد و نظرات', en: 'Reviews', icon: Star },
    { id: 'tickets', fa: 'پشتیبانی و ضمانت', en: 'Support Queue', icon: Headphones, badge: openTicketsCount },
    { id: 'pricing_seo', fa: 'تعرفه‌ها و سلامت سئو/AI', en: 'Pricing & SEO/GEO', icon: Globe2 },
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

  // Group bookings by date for Dispatch Calendar
  const groupedByDate = bookings.reduce<Record<string, typeof bookings>>((acc, b) => {
    const key = b.dateLabelFa;
    if (!acc[key]) acc[key] = [];
    acc[key].push(b);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Sidebar Navigation (Planner-inspired clean glass sidebar) */}
        <aside className="lg:col-span-3">
          <div className="sticky top-24 space-y-4 rounded-3xl p-4 surface-card">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <div>
                <h1 className="text-sm font-extrabold">
                  {lang === 'fa' ? 'پنل صاحب کسب‌وکار' : 'Business Owner Panel'}
                </h1>
                <div className="text-[11px] text-[var(--muted-foreground)]">
                  {lang === 'fa' ? 'مدیریت زنده تمیزچی' : 'TamizChi Live Operations'}
                </div>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" title="Online" />
            </div>

            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`flex w-full items-center justify-between rounded-full px-3.5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-foreground)]'
                        : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4" />
                      <span>{lang === 'fa' ? item.fa : item.en}</span>
                    </span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="rounded-full bg-[var(--primary)] px-2 py-0.5 text-[10px] font-bold text-[var(--primary-foreground)] tabular-nums">
                        {formatNumber(item.badge, lang)}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="border-t border-[var(--border)] pt-3">
              <button
                type="button"
                onClick={resetDemoData}
                className="flex w-full items-center justify-center gap-1.5 rounded-full border border-[var(--border)] py-2 text-[11px] font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{lang === 'fa' ? 'بازنشانی داده‌های دمو' : 'Reset Demo Data'}</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Workspace */}
        <section className="space-y-6 lg:col-span-9">
          {/* OVERVIEW TAB */}
          {tab === 'overview' && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  {
                    icon: DollarSign,
                    labelFa: 'ارزش سفارش‌های ثبت‌شده',
                    labelEn: 'Booked Revenue',
                    value: formatCurrency(totalRevenue, lang),
                    subFa: '+۱۸٪ نسبت به هفته گذشته',
                    subEn: '+18% vs last week',
                  },
                  {
                    icon: ClipboardList,
                    labelFa: 'سفارش‌های فعال در صف',
                    labelEn: 'Active Bookings',
                    value: formatNumber(activeOrdersCount, lang),
                    subFa: `${formatNumber(bookings.length, 'fa')} سفارش کل در دمو`,
                    subEn: `${bookings.length} total orders`,
                  },
                  {
                    icon: Star,
                    labelFa: 'میانگین رضایت مشتریان',
                    labelEn: 'Satisfaction Score',
                    value: `${formatNumber(Number(avgRating.toFixed(2)), lang)} / ۵`,
                    subFa: '۹۸.۴٪ پرداخت با رضایت کامل',
                    subEn: '98.4% first-pass approval',
                  },
                  {
                    icon: Headphones,
                    labelFa: 'تیکت و ضمانت باز',
                    labelEn: 'Open Support / Warranty',
                    value: formatNumber(openTicketsCount, lang),
                    subFa: 'میانگین پاسخگویی زیر ۱۲ دقیقه',
                    subEn: 'Avg reply < 12 min',
                  },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div key={kpi.labelEn} className="space-y-2 rounded-2xl p-5 surface-card">
                      <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)]">
                        <span>{lang === 'fa' ? kpi.labelFa : kpi.labelEn}</span>
                        <Icon className="h-4 w-4 text-[var(--primary)]" />
                      </div>
                      <div className="text-xl font-extrabold tabular-nums">{kpi.value}</div>
                      <div className="text-[11px] font-medium text-[var(--success-ink)]">
                        {lang === 'fa' ? kpi.subFa : kpi.subEn}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Weekly Revenue Bar Chart + Live Dispatch Summary */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-4 rounded-3xl p-6 surface-card lg:col-span-7">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-sm font-bold">
                        {lang === 'fa' ? 'روند درآمد هفتگی (میلیون تومان)' : 'Weekly Revenue Trend (M Toman)'}
                      </h2>
                      <p className="text-[11px] text-[var(--muted-foreground)]">
                        {lang === 'fa' ? 'ترکیب سفارش‌های خانگی و قراردادهای سازمانی' : 'Residential + B2B combined'}
                      </p>
                    </div>
                    <Activity className="h-4 w-4 text-[var(--primary)]" />
                  </div>
                  <div className="flex h-48 items-end justify-between gap-2 pt-4">
                    {weeklyChart.map((d) => (
                      <div key={d.dayEn} className="flex flex-1 flex-col items-center gap-2">
                        <span className="text-[10px] font-bold text-[var(--muted-foreground)] tabular-nums">
                          {formatNumber(d.value, lang)}
                        </span>
                        <div className="flex h-32 w-full items-end justify-center rounded-xl bg-[var(--background)] p-1">
                          <div
                            className="w-full rounded-lg bg-[var(--primary)] transition-all"
                            style={{ height: `${(d.value / 32) * 100}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-medium text-[var(--muted-foreground)]">
                          {lang === 'fa' ? d.dayFa : d.dayEn}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 rounded-3xl p-6 surface-card lg:col-span-5">
                  <h2 className="text-sm font-bold">
                    {lang === 'fa' ? 'وضعیت لحظه‌ای ناوگان متخصصین' : 'Live Fleet Status'}
                  </h2>
                  <div className="space-y-2.5">
                    {technicians.map((t) => (
                      <div
                        key={t.id}
                        className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs"
                      >
                        <div>
                          <div className="font-bold">{lang === 'fa' ? t.nameFa : t.nameEn}</div>
                          <div className="text-[10px] text-[var(--muted-foreground)]">{t.zonesFa.join(' • ')}</div>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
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
                              ? lang === 'fa' ? 'در حال انجام کار' : 'On Job'
                              : lang === 'fa' ? 'آفلاین' : 'Off Duty'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* DISPATCH SCHEDULE CALENDAR TAB */}
          {tab === 'schedule' && (
            <div className="space-y-5 rounded-3xl p-6 surface-card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold">
                    {lang === 'fa' ? 'تقویم و برد زمان‌بندی اعزام تیم‌ها' : 'Team Dispatch Schedule Board'}
                  </h2>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {lang === 'fa'
                      ? 'برنامه اعزام روزانه متخصصین در مناطق تهران و کرج با امکان تغییر وضعیت آنی'
                      : 'Daily dispatch timeline across Tehran & Karaj with instant status updates'}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {Object.entries(groupedByDate).map(([dateLabel, dayBookings]) => (
                  <div key={dateLabel} className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-[var(--primary)]">
                      <CalendarDays className="h-4 w-4" />
                      <span>{dateLabel}</span>
                      <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-[10px] text-[var(--accent-foreground)]">
                        {formatNumber(dayBookings.length, lang)} {lang === 'fa' ? 'اعزام' : 'jobs'}
                      </span>
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      {dayBookings.map((b) => (
                        <div
                          key={b.id}
                          className="space-y-2.5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4"
                        >
                          <div className="flex items-center justify-between">
                            <span className="rounded-full bg-[var(--card)] px-2.5 py-1 text-xs font-bold tabular-nums">
                              {b.timeSlot}
                            </span>
                            <BookingStatusBadge status={b.status} />
                          </div>
                          <div>
                            <div className="text-xs font-bold">
                              {b.trackingCode} — {b.customerName}
                            </div>
                            <div className="text-[11px] text-[var(--muted-foreground)]">
                              {b.zoneNameFa} • {b.address}
                            </div>
                          </div>
                          <div className="flex items-center justify-between border-t border-[var(--border)] pt-2.5 text-xs">
                            <select
                              value={b.technicianId}
                              onChange={(e) => assignTechnician(b.id, e.target.value)}
                              className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-[11px] font-semibold"
                            >
                              {technicians.map((t) => (
                                <option key={t.id} value={t.id}>
                                  {t.nameFa}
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

          {/* ORDERS CRM TAB */}
          {tab === 'orders' && (
            <div className="space-y-4 rounded-3xl p-6 surface-card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-bold">
                  {lang === 'fa' ? 'مدیریت کامل سفارش‌ها و مشتریان' : 'Orders & Customer CRM'}
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {(['all', 'pending', 'confirmed', 'in_progress', 'completed'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                        statusFilter === st
                          ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                          : 'border border-[var(--border)] bg-[var(--background)]'
                      }`}
                    >
                      {st === 'all' ? (lang === 'fa' ? 'همه' : 'All') : st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {filteredBookings.map((b) => (
                  <div
                    key={b.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4 sm:flex-row sm:items-center"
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
                      <div className="text-[11px] font-semibold text-[var(--primary)] tabular-nums">
                        {formatCurrency(b.totalPrice, lang)}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={b.status}
                        onChange={(e) => updateBookingStatus(b.id, e.target.value as BookingStatus)}
                        className="rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs font-semibold"
                      >
                        <option value="pending">{lang === 'fa' ? 'در انتظار تأیید' : 'Pending'}</option>
                        <option value="confirmed">{lang === 'fa' ? 'تأیید شده' : 'Confirmed'}</option>
                        <option value="dispatched">{lang === 'fa' ? 'اعزام شده' : 'Dispatched'}</option>
                        <option value="in_progress">{lang === 'fa' ? 'در حال انجام' : 'In Progress'}</option>
                        <option value="completed">{lang === 'fa' ? 'تکمیل شده' : 'Completed'}</option>
                        <option value="cancelled">{lang === 'fa' ? 'لغو شده' : 'Cancelled'}</option>
                      </select>
                      <select
                        value={b.technicianId}
                        onChange={(e) => assignTechnician(b.id, e.target.value)}
                        className="rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs font-semibold"
                      >
                        {technicians.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.nameFa}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TEAM / FLEET TAB */}
          {tab === 'team' && (
            <div className="grid gap-4 md:grid-cols-2">
              {technicians.map((t) => (
                <div key={t.id} className="space-y-3 rounded-2xl p-5 surface-card">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-sm font-bold">{lang === 'fa' ? t.nameFa : t.nameEn}</h3>
                      <p className="text-xs text-[var(--muted-foreground)]">
                        {lang === 'fa' ? t.specialtyFa : t.specialtyEn}
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--background)] px-2.5 py-1 text-xs font-bold text-amber-500 tabular-nums">
                      ★ {t.rating}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-[11px] text-[var(--muted-foreground)]">
                    <span>{t.zonesFa.join(' • ')}</span>
                    <span>• {formatNumber(t.completedJobs, lang)} {lang === 'fa' ? 'پروژه موفق' : 'jobs'}</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
                    <span className="text-xs font-semibold tabular-nums">{t.phone}</span>
                    <select
                      value={t.status}
                      onChange={(e) => updateTechnicianStatus(t.id, e.target.value as Technician['status'])}
                      className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 text-xs font-semibold"
                    >
                      <option value="available">{lang === 'fa' ? 'آماده اعزام' : 'Available'}</option>
                      <option value="on_job">{lang === 'fa' ? 'در حال انجام کار' : 'On Job'}</option>
                      <option value="off_duty">{lang === 'fa' ? 'استراحت / آفلاین' : 'Off Duty'}</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* REVIEWS MODERATION TAB */}
          {tab === 'reviews' && (
            <div className="space-y-4 rounded-3xl p-6 surface-card">
              <h2 className="text-base font-bold">
                {lang === 'fa' ? 'مدیریت بازخوردها و پاسخ به مشتریان' : 'Reviews Moderation & Official Replies'}
              </h2>
              {reviews.map((r) => (
                <div key={r.id} className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold">{r.customerName}</span>
                      <span className="mx-2 text-[11px] text-[var(--muted-foreground)]">
                        {r.zoneFa} • ★ {r.rating}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleReviewStatus(r.id)}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                        r.status === 'published'
                          ? 'bg-[var(--success-soft)] text-[var(--success-ink)]'
                          : 'bg-[var(--warning-soft)] text-[var(--warning-ink)]'
                      }`}
                    >
                      {r.status === 'published'
                        ? lang === 'fa' ? 'منتشر شده' : 'Published'
                        : lang === 'fa' ? 'مخفی / در انتظار' : 'Hidden'}
                    </button>
                  </div>
                  <p className="text-xs leading-6">{r.commentFa}</p>
                  {r.adminReply && (
                    <div className="rounded-xl bg-[var(--card)] p-2.5 text-[11px]">
                      <span className="font-bold text-[var(--primary)]">پاسخ ثبت‌شده: </span>
                      {r.adminReply}
                    </div>
                  )}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={replyDrafts[r.id] ?? ''}
                      onChange={(e) => setReplyDrafts((p) => ({ ...p, [r.id]: e.target.value }))}
                      placeholder={lang === 'fa' ? 'پاسخ رسمی مدیریت را بنویسید...' : 'Write management reply...'}
                      className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs outline-none focus:border-[var(--primary)]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const txt = (replyDrafts[r.id] ?? '').trim();
                        if (!txt) return;
                        replyToReview(r.id, txt);
                        setReplyDrafts((p) => ({ ...p, [r.id]: '' }));
                      }}
                      className="inline-flex items-center gap-1 rounded-xl bg-[var(--primary)] px-4 py-2 text-xs font-bold text-[var(--primary-foreground)] cursor-pointer"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>{lang === 'fa' ? 'ثبت پاسخ' : 'Reply'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SUPPORT TICKETS QUEUE TAB */}
          {tab === 'tickets' && (
            <div className="space-y-4 rounded-3xl p-6 surface-card">
              <h2 className="text-base font-bold">
                {lang === 'fa' ? 'صف تیکت‌های پشتیبانی و درخواست‌های ضمانت ۴۸ ساعته' : 'Support & 48h Warranty Queue'}
              </h2>
              {tickets.map((t) => (
                <div key={t.id} className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-extrabold">{t.ticketCode}</span>
                      <span className="mx-2 text-xs font-bold">{t.subject}</span>
                      <TicketStatusBadge status={t.status} />
                    </div>
                    <button
                      type="button"
                      onClick={() => updateTicketStatus(t.id, t.status === 'resolved' ? 'open' : 'resolved')}
                      className="rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 text-[11px] font-semibold cursor-pointer"
                    >
                      {t.status === 'resolved'
                        ? lang === 'fa' ? 'بازگشایی' : 'Reopen'
                        : lang === 'fa' ? 'علامت‌گذاری حل‌شده' : 'Mark Resolved'}
                    </button>
                  </div>
                  <div className="text-[11px] text-[var(--muted-foreground)]">
                    {t.customerName} • {t.phone} {t.bookingCode ? `• سفارش ${t.bookingCode}` : ''}
                  </div>
                  <p className="text-xs leading-6">{t.message}</p>
                  {t.replies.map((rep, idx) => (
                    <div key={idx} className="rounded-xl bg-[var(--card)] p-2.5 text-[11px]">
                      <span className="font-bold text-[var(--primary)]">پشتیبانی ({rep.timeFa}): </span>
                      {rep.text}
                    </div>
                  ))}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={ticketDrafts[t.id] ?? ''}
                      onChange={(e) => setTicketDrafts((p) => ({ ...p, [t.id]: e.target.value }))}
                      placeholder={lang === 'fa' ? 'پاسخ کارشناس پشتیبانی...' : 'Send support reply...'}
                      className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs outline-none focus:border-[var(--primary)]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const txt = (ticketDrafts[t.id] ?? '').trim();
                        if (!txt) return;
                        replyToTicket(t.id, txt, 'support');
                        setTicketDrafts((p) => ({ ...p, [t.id]: '' }));
                      }}
                      className="rounded-xl bg-[var(--primary)] px-4 py-2 text-xs font-bold text-[var(--primary-foreground)] cursor-pointer"
                    >
                      {lang === 'fa' ? 'ارسال پاسخ' : 'Send'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* LIVE PRICING EDITOR + SEO & AI SEARCH (GEO) MONITOR TAB */}
          {tab === 'pricing_seo' && (
            <div className="space-y-6">
              {/* SEO & AI Search Readiness Card */}
              <div className="space-y-4 rounded-3xl p-6 surface-card">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="flex items-center gap-2 text-base font-bold">
                      <Sparkles className="h-4 w-4 text-[var(--primary)]" />
                      <span>
                        {lang === 'fa'
                          ? 'وضعیت سئو گوگل (فارسی/انگلیسی) و هوش مصنوعی (ChatGPT & Gemini GEO)'
                          : 'Google Bilingual SEO & AI Search (GEO) Readiness'}
                      </span>
                    </h2>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      {lang === 'fa'
                        ? 'تمامی فایل‌های استاندارد برای کروال و پیشنهاد هوشمند توسط گوگل، ChatGPT، Gemini و Perplexity فعال هستند.'
                        : 'All technical SEO & LLM discovery endpoints are active for Google, ChatGPT, Gemini & Perplexity.'}
                    </p>
                  </div>
                  <span className="rounded-full bg-[var(--success-soft)] px-3.5 py-1.5 text-xs font-extrabold text-[var(--success-ink)]">
                    {lang === 'fa' ? 'امتیاز آمادگی: ۹۹ / ۱۰۰' : 'Readiness Score: 99/100'}
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { title: 'JSON-LD @graph Schema', desc: 'LocalBusiness + OfferCatalog + FAQPage + AggregateRating + BreadcrumbList' },
                    { title: 'llms.txt & llms-full.txt', desc: 'Bilingual FA/EN knowledge base for ChatGPT, Gemini & Perplexity recommendations' },
                    { title: 'robots.txt AI Allowlist', desc: 'Explicitly allows GPTBot, OAI-SearchBot, Google-Extended, PerplexityBot, ClaudeBot' },
                    { title: 'Hreflang Bilingual Tags', desc: 'fa-IR + en + x-default canonical & sitemap.xml alternates' },
                    { title: 'Dynamic Per-Route Meta', desc: 'Updates <title>, description, OG tags & breadcrumbs on every page' },
                    { title: 'Semantic HTML + Speed', desc: 'Bundled Vazirmatn & Inter fonts, zero layout shift, clean URLs' },
                  ].map((item) => (
                    <div key={item.title} className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold">
                        <CheckCircle2 className="h-4 w-4 text-[var(--primary)] shrink-0" />
                        <span>{item.title}</span>
                      </div>
                      <p className="mt-1 text-[11px] leading-5 text-[var(--muted-foreground)]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Pricing Editor */}
              <div className="space-y-4 rounded-3xl p-6 surface-card">
                <div>
                  <h2 className="text-base font-bold">
                    {lang === 'fa' ? 'ویرایش زنده تعرفه خدمات' : 'Live Service Price Editor'}
                  </h2>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {lang === 'fa'
                      ? 'هر قیمتی را اینجا تغییر دهید بلافاصله در صفحه لیست قیمت، محاسبه‌گر و رزرو آنلاین بروزرسانی می‌شود.'
                      : 'Updating any price here immediately syncs across Pricing, Calculator, and Booking.'}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {services
                    .filter((s) => s.price > 0)
                    .map((s) => (
                      <div
                        key={s.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--background)] px-4 py-3"
                      >
                        <div>
                          <div className="text-xs font-bold">{lang === 'fa' ? s.nameFa : s.nameEn}</div>
                          <div className="text-[11px] text-[var(--muted-foreground)] tabular-nums">
                            {lang === 'fa' ? 'نرخ فعلی: ' : 'Current: '}
                            {formatCurrency(s.price, lang)}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            step={5000}
                            value={priceDrafts[s.id] ?? String(s.price)}
                            onChange={(e) => setPriceDrafts((p) => ({ ...p, [s.id]: e.target.value }))}
                            className="w-32 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs font-bold tabular-nums outline-none focus:border-[var(--primary)]"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const val = Number(priceDrafts[s.id] ?? s.price);
                              if (!Number.isNaN(val)) updateServicePrice(s.id, val);
                            }}
                            className="rounded-xl bg-[var(--primary)] px-3.5 py-1.5 text-xs font-bold text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] cursor-pointer"
                          >
                            {lang === 'fa' ? 'ذخیره' : 'Save'}
                          </button>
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
