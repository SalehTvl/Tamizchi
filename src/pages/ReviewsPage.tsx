import { useState } from 'react';
import { CheckCircle2, MessageSquarePlus, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { formatNumber } from '../utils/format';

export function ReviewsPage() {
  const { lang, reviews, addReview } = useApp();
  const [customerName, setCustomerName] = useState('');
  const [zone, setZone] = useState('');
  const [service, setService] = useState(lang === 'fa' ? 'مبل‌شویی ۷ نفره در محل' : '7-Seater Sofa Cleaning');
  const [rating, setRating] = useState(5);
  const [cleanliness, setCleanliness] = useState(5);
  const [punctuality, setPunctuality] = useState(5);
  const [behavior, setBehavior] = useState(5);
  const [comment, setComment] = useState('');
  const [bookingCode, setBookingCode] = useState('');

  usePageSeo({
    titleFa: 'نظرات مشتریان و ثبت بازخورد کیفیت خدمات | تمیزچی',
    titleEn: 'Verified Customer Reviews & Feedback | TamizChi',
    descriptionFa:
      'امتیاز ۴.۹ از ۵ بر اساس بیش از ۱۴۸۰ سفارش تأییدشده مبل‌شویی و قالیشویی در تهران و کرج. تجربه خود را با تمیزچی ثبت کنید.',
    descriptionEn:
      '4.9/5 rating across 1,480+ verified bookings in Tehran & Karaj. Read authentic reviews or submit your feedback.',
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
      cleanliness,
      punctuality,
      behavior,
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
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6">
      {/* Header & Score Summary */}
      <div className="grid gap-8 rounded-3xl p-6 sm:p-8 surface-card lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <span className="text-xs font-semibold text-[var(--primary)]">
            {lang === 'fa' ? 'شفافیت و نظرسنجی واقعی' : 'VERIFIED SATISFACTION SCORE'}
          </span>
          <h1 className="text-3xl font-extrabold">
            {lang === 'fa' ? 'نظرات مشتریان و ثبت بازخورد' : 'Customer Reviews & Feedback'}
          </h1>
          <div className="flex items-center gap-3 pt-2">
            <span className="text-5xl font-extrabold text-[var(--primary)] tabular-nums">
              {formatNumber(Number(avg('rating').toFixed(1)), lang)}
            </span>
            <div>
              <div className="flex items-center gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <div className="mt-1 text-xs text-[var(--muted-foreground)]">
                {lang === 'fa'
                  ? `بر اساس ۱٬۴۸۰+ سفارش و ${formatNumber(published.length, 'fa')} نظر منتخب اخیر`
                  : `Based on 1,480+ jobs & ${published.length} recent verified reviews`}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
          {[
            { labelFa: 'کیفیت لکه‌بری و نظافت', labelEn: 'Cleaning Quality', val: avg('cleanliness') },
            { labelFa: 'خوش‌قولی و حضور به‌موقع', labelEn: 'Punctuality', val: avg('punctuality') },
            { labelFa: 'برخورد حرفه‌ای متخصص', labelEn: 'Specialist Etiquette', val: avg('behavior') },
          ].map((m) => (
            <div key={m.labelEn} className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
              <div className="text-xs font-medium text-[var(--muted-foreground)]">
                {lang === 'fa' ? m.labelFa : m.labelEn}
              </div>
              <div className="mt-3 space-y-1.5">
                <div className="text-xl font-extrabold tabular-nums">
                  {formatNumber(Number(m.val.toFixed(1)), lang)} / {lang === 'fa' ? '۵' : '5'}
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[var(--border)]">
                  <div
                    className="h-full rounded-full bg-[var(--primary)]"
                    style={{ width: `${(m.val / 5) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Reviews List */}
        <div className="space-y-4 lg:col-span-7">
          {published.map((rev) => (
            <article key={rev.id} className="space-y-3 rounded-2xl p-5 surface-card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold">{rev.customerName}</h2>
                    {rev.verified && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--success-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--success-ink)]">
                        <CheckCircle2 className="h-3 w-3" />
                        {lang === 'fa' ? 'مشتری تأییدشده' : 'Verified Client'}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-[var(--muted-foreground)]">
                    {lang === 'fa'
                      ? `${rev.zoneFa} • ${rev.serviceFa} • ${rev.dateFa}`
                      : `${rev.zoneEn} • ${rev.serviceEn}`}
                  </div>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-[var(--background)] px-2.5 py-1 text-xs font-bold text-amber-500 tabular-nums">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <span>{formatNumber(rev.rating, lang)}</span>
                </div>
              </div>

              <p className="text-xs leading-7 text-[var(--foreground)]">
                {lang === 'fa' ? rev.commentFa : rev.commentEn}
              </p>

              {rev.adminReply && (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-3 text-xs">
                  <span className="font-bold text-[var(--primary)]">
                    {lang === 'fa' ? 'پاسخ مدیریت تمیزچی: ' : 'TamizChi Management Reply: '}
                  </span>
                  <span className="text-[var(--muted-foreground)]">{rev.adminReply}</span>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Interactive Feedback Form */}
        <aside className="lg:col-span-5">
          <form onSubmit={handleSubmit} className="sticky top-24 space-y-4 rounded-3xl p-6 surface-card">
            <div className="flex items-center gap-2">
              <MessageSquarePlus className="h-5 w-5 text-[var(--primary)]" />
              <h2 className="text-base font-bold">
                {lang === 'fa' ? 'ثبت بازخورد و امتیازدهی' : 'Submit Your Review'}
              </h2>
            </div>
            <p className="text-xs text-[var(--muted-foreground)]">
              {lang === 'fa'
                ? 'بازخورد شما بلافاصله در این صفحه و در پنل مدیریت نمایش داده می‌شود.'
                : 'Your feedback publishes immediately and syncs to the Business Owner panel.'}
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder={lang === 'fa' ? 'نام شما *' : 'Your Name *'}
                className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs outline-none focus:border-[var(--primary)]"
              />
              <input
                type="text"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                placeholder={lang === 'fa' ? 'محله (مثلاً: سعادت‌آباد)' : 'District (e.g. Saadat Abad)'}
                className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs outline-none focus:border-[var(--primary)]"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-xs outline-none focus:border-[var(--primary)]"
              >
                <option value="مبل‌شویی ۷ نفره در محل">{lang === 'fa' ? 'مبل‌شویی در محل' : 'On-Site Sofa Cleaning'}</option>
                <option value="شستشوی فرش دستباف">{lang === 'fa' ? 'شستشوی فرش دستباف' : 'Persian Rug Cleaning'}</option>
                <option value="شستشو و ضدعفونی خوشخواب">{lang === 'fa' ? 'شستشوی خوشخواب' : 'Mattress Sanitization'}</option>
                <option value="موکت‌شویی سازمانی">{lang === 'fa' ? 'موکت‌شویی اداری/منزل' : 'Moquette Cleaning'}</option>
              </select>
              <input
                type="text"
                value={bookingCode}
                onChange={(e) => setBookingCode(e.target.value)}
                placeholder={lang === 'fa' ? 'کد سفارش (اختیاری، مثلاً TC-4082)' : 'Order Code (optional)'}
                className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs outline-none focus:border-[var(--primary)]"
              />
            </div>

            {/* Star Rating Selector */}
            <div className="space-y-2 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold">{lang === 'fa' ? 'امتیاز کلی شما:' : 'Overall Rating:'}</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        setRating(n);
                        setCleanliness(n);
                        setPunctuality(n);
                        setBehavior(n);
                      }}
                      className="cursor-pointer"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          n <= rating ? 'fill-amber-400 text-amber-400' : 'text-[var(--border)]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <textarea
              required
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={lang === 'fa' ? 'تجربه خود از کیفیت لکه‌بری، زمان خشک شدن و برخورد متخصص را بنویسید...' : 'Share your experience with cleaning quality, drying time, and punctuality...'}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs outline-none focus:border-[var(--primary)]"
            />

            <button
              type="submit"
              className="w-full rounded-full bg-[var(--primary)] py-3 text-xs font-bold text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] cursor-pointer"
            >
              {lang === 'fa' ? 'انتشار بازخورد' : 'Publish Verified Review'}
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}
