import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Droplets,
  Award,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { BLOG_ARTICLES, COVERAGE_ZONES, FAQ_ITEMS } from '../data/mockData';
import { formatCurrency, formatNumber } from '../utils/format';

export function HomePage() {
  const { lang, services, reviews } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [quickSeats, setQuickSeats] = useState(7);
  const [quickMattress, setQuickMattress] = useState(0);
  const [quickRugM2, setQuickRugM2] = useState(0);

  usePageSeo({
    titleFa: 'تمیزچی | مبل‌شویی، قالیشویی و شستشوی خوشخواب در محل تهران و کرج',
    titleEn: 'TamizChi | On-Site Sofa, Persian Rug & Mattress Cleaning in Tehran & Karaj',
    descriptionFa:
      'رزرو آنلاین مبل‌شویی، قالیشویی ماشینی و دستباف، موکت‌شویی و شستشوی خوشخواب در محل در تهران و کرج با تعرفه شفاف، پرداخت پس از رضایت و ضمانت ۴۸ ساعته.',
    descriptionEn:
      'Book transparent-pricing on-site sofa, handwoven Persian rug, moquette, and mattress cleaning in Tehran & Karaj with pay-after-satisfaction guarantee.',
    path: '/',
    lang,
  });

  const sofaPrice = services.find((s) => s.id === 'sofa-seat')?.price ?? 140000;
  const mattressPrice = services.find((s) => s.id === 'mattress-double')?.price ?? 700000;
  const rugPrice = services.find((s) => s.id === 'carpet-machine')?.price ?? 65000;
  const quickTotal = quickSeats * sofaPrice + quickMattress * mattressPrice + quickRugM2 * rugPrice;

  const publishedReviews = reviews.filter((r) => r.status === 'published');
  const avgRating =
    publishedReviews.reduce((acc, r) => acc + r.rating, 0) / Math.max(1, publishedReviews.length);

  const ArrowIcon = lang === 'fa' ? ArrowLeft : ArrowRight;

  return (
    <div>
      {/* Editorial Hero */}
      <section className="relative overflow-hidden architectural-grid pb-16 pt-10 sm:pt-14">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-foreground)] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
              <span>
                {lang === 'fa'
                  ? 'اعزام متخصص در تهران و کرج • رزرو آنلاین ۲۴ ساعته'
                  : 'On-Site Dispatch across Tehran & Karaj • 24/7 Online Booking'}
              </span>
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.25] tracking-tight sm:text-5xl">
              {lang === 'fa' ? (
                <>
                  مبل‌شویی و قالیشویی در محل،{' '}
                  <span className="text-[var(--primary)]">به تمیزی روز اول</span>
                </>
              ) : (
                <>
                  On-Site Sofa & Persian Rug Care,{' '}
                  <span className="text-[var(--primary)]">Restored Like Day One</span>
                </>
              )}
            </h1>

            <p className="max-w-xl text-sm leading-7 text-[var(--muted-foreground)] sm:text-base">
              {lang === 'fa'
                ? 'تمیزچی با دستگاه‌های نانو-اکسترکشن کم‌رطوبت و شوینده‌های استاندارد، مبلمان، فرش دستباف و ماشینی، موکت و خوشخواب شما را بدون جابه‌جایی و ریخت‌وپاش شستشو می‌دهد. پرداخت تنها پس از تأیید رضایت کامل شما.'
                : 'TamizChi cleans sofas, handwoven & machine-made rugs, moquettes, and mattresses directly in your home or venue using low-moisture extraction. Zero prepayment — pay only after full satisfaction.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3.5 text-sm font-semibold text-[var(--primary-foreground)] shadow-md transition hover:bg-[var(--primary-hover)]"
              >
                <span>{lang === 'fa' ? 'زمان‌بندی و رزرو آنلاین' : 'Schedule Online Now'}</span>
                <ArrowIcon className="h-4 w-4" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-5 py-3.5 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--primary)]"
              >
                <span>{lang === 'fa' ? 'مشاهده تعرفه شفاف' : 'Transparent Pricing'}</span>
              </Link>
              <a
                href="tel:+989127953251"
                className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--primary)] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[var(--primary)]" />
                <span>09127953251</span>
              </a>
            </div>

            {/* Trust Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 border-t border-[var(--border)] pt-6">
              <div>
                <div className="flex items-center gap-1 text-xl font-extrabold tabular-nums">
                  <span>{formatNumber(Number(avgRating.toFixed(1)), lang)}</span>
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                </div>
                <div className="text-xs text-[var(--muted-foreground)]">
                  {lang === 'fa' ? 'از ۱٬۴۸۰+ نظر تأییدشده' : 'From 1,480+ verified reviews'}
                </div>
              </div>
              <div>
                <div className="text-xl font-extrabold tabular-nums">
                  {lang === 'fa' ? '۴ تا ۸ ساعت' : '4–8 hrs'}
                </div>
                <div className="text-xs text-[var(--muted-foreground)]">
                  {lang === 'fa' ? 'خشک شدن کامل الیاف' : 'Fast controlled drying'}
                </div>
              </div>
              <div>
                <div className="text-xl font-extrabold tabular-nums">
                  {lang === 'fa' ? '۴۸ ساعت' : '48 hrs'}
                </div>
                <div className="text-xs text-[var(--muted-foreground)]">
                  {lang === 'fa' ? 'ضمانت شستشوی مجدد رایگان' : 'Free re-clean warranty'}
                </div>
              </div>
            </div>
          </div>

          {/* Hero Visual + Instant Estimator Card */}
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-xl">
              <img
                src="/images/hero-sofa.jpg"
                alt={
                  lang === 'fa'
                    ? 'شستشوی تخصصی مبل در محل توسط متخصص تمیزچی در تهران'
                    : 'TamizChi specialist performing on-site sofa steam extraction in a sunlit living room'
                }
                className="h-72 w-full object-cover sm:h-96"
              />
              {/* Compact Live Estimator Bar */}
              <div className="p-5 sm:p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--primary)]">
                    {lang === 'fa' ? 'محاسبه‌گر سریع برآورد هزینه' : 'Instant Estimate Calculator'}
                  </span>
                  <span className="text-[11px] text-[var(--muted-foreground)]">
                    {lang === 'fa' ? 'تعرفه رسمی ۱۴۰۵' : 'Official Transparent Rates'}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-2.5">
                    <div className="text-[11px] text-[var(--muted-foreground)]">
                      {lang === 'fa' ? 'نشیمن مبل' : 'Sofa Seats'}
                    </div>
                    <div className="mt-1.5 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setQuickSeats((v) => Math.max(0, v - 1))}
                        className="h-6 w-6 rounded-lg border border-[var(--border)] bg-[var(--card)] text-xs font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-sm font-bold tabular-nums">{formatNumber(quickSeats, lang)}</span>
                      <button
                        type="button"
                        onClick={() => setQuickSeats((v) => v + 1)}
                        className="h-6 w-6 rounded-lg border border-[var(--border)] bg-[var(--card)] text-xs font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-2.5">
                    <div className="text-[11px] text-[var(--muted-foreground)]">
                      {lang === 'fa' ? 'خوشخواب ۲ نفره' : 'Double Mattress'}
                    </div>
                    <div className="mt-1.5 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setQuickMattress((v) => Math.max(0, v - 1))}
                        className="h-6 w-6 rounded-lg border border-[var(--border)] bg-[var(--card)] text-xs font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-sm font-bold tabular-nums">{formatNumber(quickMattress, lang)}</span>
                      <button
                        type="button"
                        onClick={() => setQuickMattress((v) => v + 1)}
                        className="h-6 w-6 rounded-lg border border-[var(--border)] bg-[var(--card)] text-xs font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-2.5">
                    <div className="text-[11px] text-[var(--muted-foreground)]">
                      {lang === 'fa' ? 'فرش (متر)' : 'Carpet (m²)'}
                    </div>
                    <div className="mt-1.5 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setQuickRugM2((v) => Math.max(0, v - 6))}
                        className="h-6 w-6 rounded-lg border border-[var(--border)] bg-[var(--card)] text-xs font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-sm font-bold tabular-nums">{formatNumber(quickRugM2, lang)}</span>
                      <button
                        type="button"
                        onClick={() => setQuickRugM2((v) => v + 6)}
                        className="h-6 w-6 rounded-lg border border-[var(--border)] bg-[var(--card)] text-xs font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3.5">
                  <div>
                    <div className="text-[11px] text-[var(--muted-foreground)]">
                      {lang === 'fa' ? 'برآورد کل (پرداخت پس از رضایت)' : 'Estimated Total (Pay after inspection)'}
                    </div>
                    <div className="text-lg font-extrabold text-[var(--primary)] tabular-nums">
                      {formatCurrency(quickTotal, lang)}
                    </div>
                  </div>
                  <Link
                    to="/booking"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--primary)] px-4 py-2 text-xs font-semibold text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]"
                  >
                    <span>{lang === 'fa' ? 'ادامه و انتخاب زمان' : 'Pick Date & Time'}</span>
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-[var(--primary)]">
              {lang === 'fa' ? 'خدمات تخصصی در محل' : 'ON-SITE SPECIALIZED CARE'}
            </span>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {lang === 'fa'
                ? 'هر آنچه برای پاکیزگی خانه و مجموعه شما نیاز است'
                : 'Tailored Fabric Care for Homes & Commercial Venues'}
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)] hover:underline"
          >
            <span>{lang === 'fa' ? 'مشاهده همه خدمات و قراردادهای B2B' : 'Explore all services & B2B'}</span>
            <ArrowIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              img: '/images/hero-sofa.jpg',
              badgeFa: 'پرفروش‌ترین',
              badgeEn: 'Most Popular',
              titleFa: 'مبل‌شویی و خشکشویی مبلمان',
              titleEn: 'Upholstery & Sofa Extraction',
              descFa:
                'شستشوی تخصصی مبل راحتی، استیل، چستر، تخت‌خواب‌شو و صندلی ناهارخوری با شوینده ضدحساسیت و مکش سه‌مرحله‌ای.',
              descEn:
                'Deep low-moisture extraction for linen, velvet, classic sofas, sofa beds, and dining chairs with pH-balanced formulas.',
              priceLabel:
                lang === 'fa'
                  ? `از ${formatCurrency(sofaPrice, 'fa')} / نشیمن`
                  : `From ${formatCurrency(sofaPrice, 'en')} / seat`,
            },
            {
              img: '/images/service-rug.jpg',
              badgeFa: 'ایمن برای دستباف',
              badgeEn: 'Dye-Safe Care',
              titleFa: 'قالیشویی مکانیزه و موکت‌شویی',
              titleEn: 'Persian Rug & Moquette Cleaning',
              descFa:
                'شستشوی فرش ماشینی، فرش نفیس دستباف و ابریشم و موکت‌های چسبیده منازل و ادارات با تست ثبات رنگ رایگان.',
              descEn:
                'On-site machine-made & handwoven Persian rug cleaning plus residential and commercial moquette care with dye testing.',
              priceLabel:
                lang === 'fa'
                  ? `فرش از ${formatCurrency(rugPrice, 'fa')} / متر`
                  : `Rugs from ${formatCurrency(rugPrice, 'en')} / m²`,
            },
            {
              img: '/images/service-mattress.jpg',
              badgeFa: 'ضدآلرژی و مایت',
              badgeEn: 'Hypoallergenic',
              titleFa: 'شستشو و ضدعفونی خوشخواب',
              titleEn: 'Mattress Deep Sanitization',
              descFa:
                'حذف لکه‌های قدیمی، بوگیری عمیق و از بین بردن مایت‌ها و آلرژن‌های خوشخواب یک‌نفره و دونفره در کمتر از یک ساعت.',
              descEn:
                'Eliminate stubborn stains, odors, dust mites, and allergens from single and double mattresses in under 60 minutes.',
              priceLabel:
                lang === 'fa'
                  ? `از ${formatCurrency(600000, 'fa')}`
                  : `From ${formatCurrency(600000, 'en')}`,
            },
          ].map((card) => (
            <div key={card.titleEn} className="overflow-hidden rounded-3xl surface-card surface-card-hover">
              <div className="relative h-52 overflow-hidden">
                <img src={card.img} alt={lang === 'fa' ? card.titleFa : card.titleEn} className="h-full w-full object-cover" />
                <span className="absolute top-3 start-3 rounded-full bg-[var(--card)]/90 px-3 py-1 text-[11px] font-semibold text-[var(--foreground)] backdrop-blur-md">
                  {lang === 'fa' ? card.badgeFa : card.badgeEn}
                </span>
              </div>
              <div className="space-y-3 p-6">
                <h3 className="text-lg font-bold">{lang === 'fa' ? card.titleFa : card.titleEn}</h3>
                <p className="text-xs leading-6 text-[var(--muted-foreground)]">
                  {lang === 'fa' ? card.descFa : card.descEn}
                </p>
                <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
                  <span className="text-xs font-bold text-[var(--primary)] tabular-nums">{card.priceLabel}</span>
                  <Link
                    to="/booking"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--foreground)] hover:text-[var(--primary)]"
                  >
                    <span>{lang === 'fa' ? 'رزرو' : 'Book'}</span>
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why TamizChi — 4 Pillars */}
      <section className="border-y border-[var(--border)] bg-[var(--card)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 max-w-2xl space-y-2">
            <span className="text-xs font-semibold text-[var(--primary)]">
              {lang === 'fa' ? 'استاندارد کیفی تمیزچی' : 'THE TAMIZCHI STANDARD'}
            </span>
            <h2 className="text-2xl font-bold sm:text-3xl">
              {lang === 'fa'
                ? 'چرا بیش از ۱٬۴۸۰ خانواده و مجموعه به ما اعتماد کرده‌اند؟'
                : 'Why 1,480+ Homes, Hotels & Offices Trust TamizChi'}
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                titleFa: 'پرداخت پس از رضایت کامل',
                titleEn: 'Pay After Satisfaction',
                descFa: 'بدون پیش‌پرداخت؛ ابتدا نتیجه شستشو را بررسی و تأیید کنید، سپس دقیقاً مطابق تعرفه پرداخت کنید.',
                descEn: 'Zero upfront charge. Inspect every cushion and fiber first, then pay the exact quoted price.',
              },
              {
                icon: Droplets,
                titleFa: 'خشک شدن سریع ۴ تا ۸ ساعته',
                titleEn: '4–8 Hour Controlled Dry',
                descFa: 'دستگاه‌های استخراج صنعتی بیش از ۹۰٪ رطوبت را همزمان می‌مکند تا بوی نم و آسیب به اسفنج ایجاد نشود.',
                descEn: 'High-vacuum extraction removes over 90% of moisture immediately, protecting inner foam.',
              },
              {
                icon: CalendarClock,
                titleFa: 'زمان‌بندی دقیق + کد پیگیری',
                titleEn: 'Live Scheduling & Tracking',
                descFa: 'بازه زمانی دلخواه را انتخاب کنید، متخصص ثابت بگیرید و از پنل مشتری وضعیت اعزام را ببینید.',
                descEn: 'Pick your exact window, choose your specialist, and track dispatch status in your client portal.',
              },
              {
                icon: Building2,
                titleFa: 'قراردادهای سازمانی و B2B',
                titleEn: 'Commercial B2B Division',
                descFa: 'اعزام شبانه برای هتل‌ها، تالارها، کافه‌ها و دفاتر اداری با ۱۵٪ تخفیف متراژ بالا و فاکتور رسمی.',
                descEn: 'Overnight dispatch for hotels, banquet halls, cafes & offices with 15% bulk discounts and official invoices.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.titleEn} className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-foreground)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-sm font-bold">{lang === 'fa' ? item.titleFa : item.titleEn}</h3>
                  <p className="text-xs leading-6 text-[var(--muted-foreground)]">
                    {lang === 'fa' ? item.descFa : item.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Coverage Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl surface-card p-6 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-[var(--accent-foreground)]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{lang === 'fa' ? 'پوشش کامل تهران و کرج' : 'Full Tehran & Karaj Dispatch'}</span>
              </div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                {lang === 'fa'
                  ? '۲۰ تیم فعال مستقر در شمال، غرب، شرق، مرکز، جنوب تهران و کرج'
                  : '20 Active Teams Stationed Across Tehran & Karaj'}
              </h2>
              <p className="text-xs leading-6 text-[var(--muted-foreground)] sm:text-sm">
                {lang === 'fa'
                  ? 'به دلیل استقرار تیم‌های بومی در هر منطقه، زمان رسیدن متخصص برای سفارش‌های فوری کمتر از ۶۰ دقیقه و بدون هزینه اضافه برون‌شهری در کرج است.'
                  : 'Because our specialists are stationed locally in each district, urgent dispatch arrives in under 60 minutes with zero inter-city surcharge in Karaj.'}
              </p>
              <Link
                to="/coverage"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2.5 text-xs font-semibold hover:border-[var(--primary)]"
              >
                <span>{lang === 'fa' ? 'مشاهده همه محله‌ها و زمان اعزام' : 'View All Districts & ETAs'}</span>
                <ArrowIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {COVERAGE_ZONES.map((z) => (
                <div key={z.id} className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">{lang === 'fa' ? z.regionFa : z.regionEn}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--success-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--success-ink)]">
                      <Clock className="h-3 w-3" />
                      {z.etaMinutes}
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] leading-5 text-[var(--muted-foreground)]">
                    {(lang === 'fa' ? z.neighborhoodsFa : z.neighborhoodsEn).slice(0, 6).join(' • ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verified Reviews Preview */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-[var(--primary)]">
              {lang === 'fa' ? 'صدای مشتریان تمیزچی' : 'VERIFIED CUSTOMER FEEDBACK'}
            </span>
            <h2 className="text-2xl font-bold sm:text-3xl">
              {lang === 'fa' ? 'تجربه واقعی مشتریان پس از تحویل کار' : 'Real Reviews After Inspection'}
            </h2>
          </div>
          <Link
            to="/reviews"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs font-semibold hover:border-[var(--primary)]"
          >
            <span>{lang === 'fa' ? 'ثبت بازخورد و مشاهده همه نظرات' : 'Leave Feedback & Read All'}</span>
            <ArrowIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {publishedReviews.slice(0, 3).map((rev) => (
            <div key={rev.id} className="flex flex-col justify-between rounded-2xl p-5 surface-card">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  {rev.verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--success-ink)]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {lang === 'fa' ? 'سفارش تأییدشده' : 'Verified'}
                    </span>
                  )}
                </div>
                <p className="text-xs leading-6 text-[var(--foreground)]">
                  «{lang === 'fa' ? rev.commentFa : rev.commentEn}»
                </p>
              </div>
              <div className="mt-4 border-t border-[var(--border)] pt-3">
                <div className="text-xs font-bold">{rev.customerName}</div>
                <div className="text-[11px] text-[var(--muted-foreground)]">
                  {lang === 'fa' ? `${rev.zoneFa} • ${rev.serviceFa}` : `${rev.zoneEn} • ${rev.serviceEn}`}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SEO Guides / Blog Preview */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-[var(--primary)]">
              {lang === 'fa' ? 'مجله تخصصی نگهداری منزل' : 'FABRIC CARE GUIDES'}
            </span>
            <h2 className="text-2xl font-bold sm:text-3xl">
              {lang === 'fa' ? 'راهنماهای کاربردی تمیزچی' : 'Expert Care Articles'}
            </h2>
          </div>
          <Link to="/blog" className="text-xs font-semibold text-[var(--primary)] hover:underline">
            {lang === 'fa' ? 'مشاهده همه مقالات' : 'All articles'}
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {BLOG_ARTICLES.map((art) => (
            <Link
              key={art.id}
              to={`/blog?article=${art.slug}`}
              className="group overflow-hidden rounded-2xl surface-card surface-card-hover"
            >
              <img src={art.image} alt={lang === 'fa' ? art.titleFa : art.titleEn} className="h-44 w-full object-cover" />
              <div className="space-y-2.5 p-5">
                <div className="flex items-center justify-between text-[11px] text-[var(--muted-foreground)]">
                  <span className="font-semibold text-[var(--primary)]">
                    {lang === 'fa' ? art.categoryFa : art.categoryEn}
                  </span>
                  <span>{lang === 'fa' ? art.dateFa : art.dateEn}</span>
                </div>
                <h3 className="text-sm font-bold leading-6 group-hover:text-[var(--primary)]">
                  {lang === 'fa' ? art.titleFa : art.titleEn}
                </h3>
                <p className="line-clamp-2 text-xs leading-6 text-[var(--muted-foreground)]">
                  {lang === 'fa' ? art.excerptFa : art.excerptEn}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <div className="mb-8 text-center space-y-2">
          <span className="text-xs font-semibold text-[var(--primary)]">
            {lang === 'fa' ? 'سوالات متداول' : 'FREQUENTLY ASKED QUESTIONS'}
          </span>
          <h2 className="text-2xl font-bold sm:text-3xl">
            {lang === 'fa' ? 'پاسخ شفاف به پرسش‌های شما' : 'Clear Answers Before You Book'}
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.qEn} className="overflow-hidden rounded-2xl surface-card">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-semibold cursor-pointer"
                >
                  <span>{lang === 'fa' ? item.qFa : item.qEn}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-[var(--muted-foreground)] transition ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="border-t border-[var(--border)] px-5 py-4 text-xs leading-7 text-[var(--muted-foreground)]">
                    {lang === 'fa' ? item.aFa : item.aEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-[var(--primary)] px-6 py-10 text-center text-[var(--primary-foreground)] sm:flex-row sm:px-12 sm:text-start">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
              <Award className="h-3.5 w-3.5" />
              <span>{lang === 'fa' ? 'تمیزی را به خانه خود هدیه دهید' : 'Gift Freshness to Your Space'}</span>
            </div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              {lang === 'fa' ? 'آماده رزرو زمان دلخواه خود هستید؟' : 'Ready to Schedule Your Cleaning?'}
            </h2>
            <p className="text-xs opacity-90 sm:text-sm">
              {lang === 'fa'
                ? 'در کمتر از ۶۰ ثانیه آنلاین رزرو کنید یا همین حالا پنل مشتری و پنل مدیریت را امتحان کنید.'
                : 'Book online in under 60 seconds, or explore our interactive Client & Business Owner portals.'}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--card)] px-6 py-3 text-sm font-bold text-[var(--foreground)] shadow-sm transition hover:opacity-95"
            >
              <Sparkles className="h-4 w-4 text-[var(--primary)]" />
              <span>{lang === 'fa' ? 'رزرو آنلاین فوری' : 'Book Online Now'}</span>
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
            >
              <span>{lang === 'fa' ? 'مشاهده پنل مدیریت' : 'Preview Admin Panel'}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
