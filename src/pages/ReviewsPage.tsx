import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { formatNumber } from '../utils/format';
import { Button, Kicker } from '../components/ui/Primitives';

export function ReviewsPage() {
  const { lang, reviews, addReview } = useApp();
  const [customerName, setCustomerName] = useState('');
  const [zone, setZone] = useState('');
  const [service, setService] = useState('مبل‌شویی در محل');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [bookingCode, setBookingCode] = useState('');

  usePageSeo({
    titleFa: 'نظرات مشتریان و ثبت بازخورد کیفیت خدمات | تمیزچی',
    titleEn: 'Verified Client Letters & Feedback | TamizChi',
    descriptionFa:
      'امتیاز ۴.۹ از ۵ بر اساس بیش از ۱۴۸۰ سفارش تأییدشده مبل‌شویی و قالیشویی در تهران و کرج. تجربه خود را با تمیزچی ثبت کنید.',
    descriptionEn:
      '4.9/5 rating across 1,480+ verified bookings in Tehran & Karaj. Read client notes or submit your feedback.',
    path: '/reviews',
    lang,
  });

  const published = reviews.filter((r) => r.status === 'published');
  const avg = (key: 'rating' | 'cleanliness' | 'punctuality' | 'behavior') =>
    published.reduce((s, r) => s + r[key], 0) / Math.max(1, published.length);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !comment.trim()) return;
    addReview({
      customerName: customerName.trim(),
      zoneFa: zone.trim() || 'تهران',
      zoneEn: zone.trim() || 'Tehran',
      serviceFa: service,
      serviceEn: service,
      rating,
      cleanliness: rating,
      punctuality: rating,
      behavior: rating,
      commentFa: comment.trim(),
      commentEn: comment.trim(),
      bookingCode: bookingCode.trim() || undefined,
    });
    setCustomerName('');
    setZone('');
    setComment('');
    setBookingCode('');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:py-16">
      {/* Editorial Rating Ledger */}
      <div className="grid gap-8 border-b border-[var(--border)] pb-10 lg:grid-cols-12 lg:items-end">
        <div className="space-y-3 lg:col-span-5">
          <Kicker>{lang === 'fa' ? 'دفتر بازخورد مشتریان' : 'VERIFIED CLIENT LEDGER'}</Kicker>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            {lang === 'fa' ? 'روایت مشتریان پس از تحویل' : 'Client Letters & Ratings'}
          </h1>
          <div className="flex items-baseline gap-3 pt-2">
            <span className="text-5xl font-extrabold text-[var(--primary)] tabular-nums">
              {formatNumber(Number(avg('rating').toFixed(1)), lang)}
            </span>
            <span className="text-xs text-[var(--muted-foreground)]">
              {lang === 'fa'
                ? 'از ۵.۰ • بر اساس ۱٬۴۸۶ سفارش تأییدشده'
                : 'out of 5.0 • across 1,486 verified orders'}
            </span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
          {[
            { labelFa: 'کیفیت لکه‌بری و نظافت', labelEn: 'Extraction Quality', val: avg('cleanliness') },
            { labelFa: 'وقت‌شناسی اعزام', labelEn: 'Punctuality', val: avg('punctuality') },
            { labelFa: 'آداب حرفه‌ای متخصص', labelEn: 'Specialist Etiquette', val: avg('behavior') },
          ].map((m) => (
            <div key={m.labelEn} className="rounded-2xl p-4 paper-panel">
              <div className="text-xs text-[var(--muted-foreground)]">
                {lang === 'fa' ? m.labelFa : m.labelEn}
              </div>
              <div className="mt-2 text-lg font-extrabold tabular-nums">
                {formatNumber(Number(m.val.toFixed(1)), lang)} / {lang === 'fa' ? '۵' : '5'}
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-[var(--border)]">
                <div
                  className="h-full bg-[var(--primary)]"
                  style={{ width: `${(m.val / 5) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-12">
        {/* Letters Feed */}
        <div className="space-y-4 lg:col-span-7">
          {published.map((rev) => (
            <article key={rev.id} className="space-y-3 rounded-2xl p-6 paper-panel">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] pb-3">
                <div>
                  <h2 className="text-sm font-bold">{rev.customerName}</h2>
                  <div className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                    {lang === 'fa'
                      ? `${rev.zoneFa} • ${rev.serviceFa} • ${rev.dateFa}`
                      : `${rev.zoneEn} • ${rev.serviceEn}`}
                  </div>
                </div>
                <span className="text-xs font-bold text-[var(--brass)] tabular-nums">
                  {formatNumber(rev.rating, lang)} / {lang === 'fa' ? '۵.۰' : '5.0'}
                </span>
              </div>

              <p className="text-xs leading-7 text-[var(--foreground)] sm:text-[13.5px]">
                «{lang === 'fa' ? rev.commentFa : rev.commentEn}»
              </p>

              {rev.adminReply && (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-3.5 text-xs">
                  <span className="font-bold text-[var(--primary)]">
                    {lang === 'fa' ? 'یادداشت مدیریت تمیزچی: ' : 'TamizChi Desk: '}
                  </span>
                  <span className="text-[var(--muted-foreground)]">{rev.adminReply}</span>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Minimalist Feedback Form */}
        <aside className="lg:sticky lg:top-24 lg:col-span-5">
          <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl p-6 paper-panel">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--brass)]">
                {lang === 'fa' ? 'ثبت تجربه جدید' : 'SUBMIT FEEDBACK'}
              </div>
              <h2 className="mt-1 text-base font-bold">
                {lang === 'fa' ? 'ثبت امتیاز و بازخورد خدمات' : 'Share Your Service Experience'}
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
                type="text"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                placeholder={lang === 'fa' ? 'محله (مثلاً: ولنجک)' : 'Neighborhood'}
                className="h-10 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 text-xs outline-none focus:border-[var(--primary)]"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="h-10 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-xs outline-none focus:border-[var(--primary)]"
              >
                <option value="مبل‌شویی در محل">{lang === 'fa' ? 'مبل‌شویی در محل' : 'Upholstery Extraction'}</option>
                <option value="شستشوی فرش دستباف">{lang === 'fa' ? 'شستشوی فرش دستباف' : 'Handwoven Persian Rug'}</option>
                <option value="شستشوی خوشخواب">{lang === 'fa' ? 'شستشوی خوشخواب' : 'Mattress Sanitization'}</option>
                <option value="موکت‌شویی سازمانی">{lang === 'fa' ? 'موکت‌شویی' : 'Moquette Care'}</option>
              </select>
              <input
                type="text"
                value={bookingCode}
                onChange={(e) => setBookingCode(e.target.value)}
                placeholder={lang === 'fa' ? 'کد سفارش (اختیاری)' : 'Order Code (optional)'}
                className="h-10 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 text-xs outline-none focus:border-[var(--primary)]"
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs">
              <span className="font-semibold">{lang === 'fa' ? 'امتیاز شما:' : 'Rating:'}</span>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n)}
                    className={`inline-flex size-7 items-center justify-center rounded-full border text-xs font-bold tabular-nums cursor-pointer ${
                      n <= rating
                        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]'
                        : 'border-[var(--border)] text-[var(--muted-foreground)]'
                    }`}
                  >
                    {formatNumber(n, lang)}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              required
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={lang === 'fa' ? 'دیدگاه خود را درباره کیفیت اجرا، زمان خشک شدن و رفتار متخصص بنویسید...' : 'Describe cleaning quality, drying time, and specialist care...'}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] p-3.5 text-xs outline-none focus:border-[var(--primary)]"
            />

            <Button type="submit" variant="primary" size="lg" className="w-full">
              <span className="btn-label">{lang === 'fa' ? 'ثبت و انتشار بازخورد' : 'Publish Review'}</span>
            </Button>
          </form>
        </aside>
      </div>
    </div>
  );
}
