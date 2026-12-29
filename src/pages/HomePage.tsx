import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpLeft, ArrowUpRight, ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { BLOG_ARTICLES, COVERAGE_ZONES, FAQ_ITEMS } from '../data/mockData';
import { formatCurrency, formatNumber } from '../utils/format';
import { ButtonLink } from '../components/ui/Primitives';
import { SwissHero } from '../components/SwissHero';

export function HomePage() {
  const { lang, services, reviews } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDiscipline, setActiveDiscipline] = useState(0);
  const [sliderPos, setSliderPos] = useState(56);

  usePageSeo({
    titleFa: 'تمیزچی | مبل‌شویی، قالیشویی دستباف و شستشوی خوشخواب در محل تهران و کرج',
    titleEn: 'TamizChi | On-Site Sofa, Persian Rug & Mattress Care in Tehran & Karaj',
    descriptionFa:
      'مراقبت تخصصی و شستشوی کم‌رطوبت مبلمان، فرش دستباف و ماشینی، موکت و خوشخواب در محل در تهران و کرج. تعرفه شفاف، رزرو آنلاین، تسویه پس از رضایت و ضمانت ۴۸ ساعته.',
    descriptionEn:
      'Architectural-grade on-site sofa, handwoven Persian rug, moquette, and mattress extraction across Tehran & Karaj. Upfront pricing and pay-after-inspection guarantee.',
    path: '/',
    lang,
  });

  const sofaPrice = services.find((s) => s.id === 'sofa-seat')?.price ?? 140000;
  const mattressSinglePrice = services.find((s) => s.id === 'mattress-single')?.price ?? 600000;
  const mattressPrice = services.find((s) => s.id === 'mattress-double')?.price ?? 700000;
  const handwovenPrice = services.find((s) => s.id === 'carpet-handwoven')?.price ?? 110000;
  const moquettePrice = services.find((s) => s.id === 'moquette')?.price ?? 40000;

  const publishedReviews = reviews.filter((r) => r.status === 'published');
  const avgRating =
    publishedReviews.reduce((acc, r) => acc + r.rating, 0) / Math.max(1, publishedReviews.length);

  const DirectionalArrow = lang === 'fa' ? ArrowUpLeft : ArrowUpRight;
  const DirectionalChevron = lang === 'fa' ? ChevronLeft : ChevronRight;

  const disciplines = [
    {
      numFa: '۰۱',
      numEn: '01',
      titleFa: 'مبل‌شویی و پارچه‌های نفیس',
      titleEn: 'Fine Upholstery & Linen Sofas',
      subtitleFa: 'لینن، بوکله، مخمل نانو، مبل استیل و تخت‌خواب‌شو',
      subtitleEn: 'Linen, bouclé, velvet, classic frames & sofa beds',
      descFa:
        'استخراج کم‌رطوبت سه‌مرحله‌ای با شوینده‌های خنثی آلمانی؛ بدون نفوذ آب به کلاف چوبی یا اسفنج و بدون کوچک‌ترین چکه‌ریزی روی پارکت.',
      descEn:
        'Three-stage low-moisture extraction with pH-neutral European formulas — protecting inner foam and wooden frames with zero drips on oak floors.',
      rate: `${formatCurrency(sofaPrice, lang)} / ${lang === 'fa' ? 'نشیمن' : 'seat'}`,
      dryFa: 'خشک شدن ۴ تا ۶ ساعت',
      dryEn: '4–6 hr dry window',
      image: `${import.meta.env.BASE_URL}images/hero-sofa.jpg`,
    },
    {
      numFa: '۰۲',
      numEn: '02',
      titleFa: 'فرش دستباف، ابریشم و ماشینی در محل',
      titleEn: 'Handwoven Persian & Silk Rug Care',
      subtitleFa: 'تست ثبات رنگ پیش از اجرا • سفیدسازی ریشه در منزل',
      subtitleEn: 'Mandatory pre-wash dye test • On-site fringe restoration',
      descFa:
        'بدون دردسر لول کردن و ارسال به کارخانه؛ شستشوی کنترل‌شده فرش‌های نفیس تبریز، کاشان، ابریشم و ماشینی با تضمین ۱۰۰٪ عدم تداخل رنگ.',
      descEn:
        'Skip factory pickup risks. Controlled low-moisture foam and soft natural bristles lift embedded grit while keeping vegetable dyes intact.',
      rate: `${formatCurrency(handwovenPrice, lang)} / ${lang === 'fa' ? 'متر دستباف' : 'm² handwoven'}`,
      dryFa: 'تثبیت رنگ ۱۰۰٪',
      dryEn: '100% dye-safe protocol',
      image: `${import.meta.env.BASE_URL}images/service-rug.jpg`,
    },
    {
      numFa: '۰۳',
      numEn: '03',
      titleFa: 'شستشوی عمقی و بهداشت خوشخواب',
      titleEn: 'Mattress Deep Extraction & Hygiene',
      subtitleFa: 'حذف مایت، آلرژن و لکه‌های قدیمی در کمتر از ۶۰ دقیقه',
      subtitleEn: 'Dust-mite, allergen & moisture ring removal in 60 min',
      descFa:
        'پاک‌سازی دوطرفه تشک‌های یک‌نفره و دونفره با بخار کنترل‌شده و شوینده ضدحساسیت؛ کاملاً ایمن برای اتاق نوزاد و افراد دارای حساسیت تنفسی.',
      descEn:
        'Hypoallergenic deep vacuum sanitization removing invisible allergens and old stains — dry and ready for sleep the very same evening.',
      rate: `${formatCurrency(mattressPrice, lang)} / ${lang === 'fa' ? 'دونفره' : 'double'}`,
      dryFa: 'آماده خواب در همان روز',
      dryEn: 'Ready by evening',
      image: `${import.meta.env.BASE_URL}images/service-mattress.jpg`,
    },
    {
      numFa: '۰۴',
      numEn: '04',
      titleFa: 'موکت‌شویی و قراردادهای هتل و سازمان',
      titleEn: 'Commercial Moquette & Hospitality B2B',
      subtitleFa: 'اعزام شبانه • ۱۵٪ تخفیف متراژ بالای ۲۰۰ متر • فاکتور رسمی',
      subtitleEn: 'Overnight crews • 15% off over 200 m² • Official invoicing',
      descFa:
        'اجرای بی‌صدا در ساعات غیراداری برای هتل‌ها، تالارهای پذیرایی، کافه‌رستوران‌ها، سالن‌های کنفرانس و دفاتر مرکزی با تحویل خشک تا صبح روز بعد.',
      descEn:
        'Overnight rotary extraction for hotels, banquet halls, offices, and auditoriums — delivered dry before your morning operations begin.',
      rate: `${formatCurrency(moquettePrice, lang)} / ${lang === 'fa' ? 'متر مربع' : 'm²'}`,
      dryFa: '۱۵٪ تخفیف بالای ۲۰۰ متر',
      dryEn: '15% discount > 200 m²',
      image: `${import.meta.env.BASE_URL}images/hero-sofa.jpg`,
    },
  ];

  const etaEnMap: Record<string, string> = {
    'north-tehran': '45–60 min',
    'west-tehran': '45–75 min',
    'center-tehran': '40–60 min',
    'east-tehran': '50–80 min',
    'south-tehran': '60–90 min',
    karaj: '50–75 min',
  };

  return (
    <div>
      {/* 1. SWISS UTILITY & SPEC-SHEET HERO */}
      <SwissHero
        lang={lang}
        sofaPrice={sofaPrice}
        mattressSinglePrice={mattressSinglePrice}
        avgRating={avgRating}
      />

      {/* 2. SERVICES ACCORDION SHOWCASE — Floating White Cards on Soft #F5F5F5 Band */}
      <section className="bg-[var(--surface)] py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
            {/* Start Column: Standalone Title + Elevated White Expandable Cards */}
            <div className="space-y-5 sm:space-y-7 lg:col-span-7">
              <h2 className="font-display text-xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-2xl lg:text-[2rem]">
                {lang === 'fa' ? 'سرویس‌های تخصصی تمیزچی' : 'TamizChi Specialist Services'}
              </h2>

              <div className="space-y-3 sm:space-y-3.5">
                {disciplines.map((d, idx) => {
                  const active = activeDiscipline === idx;
                  return (
                    <article
                      key={d.numEn}
                      onClick={() => setActiveDiscipline(idx)}
                      className={`cursor-pointer rounded-[12px] bg-[var(--card)] px-4 py-4 transition-all sm:px-6 sm:py-5 ${
                        active
                          ? 'shadow-[0_6px_28px_rgba(0,0,0,0.07)] ring-1 ring-black/[0.08]'
                          : 'shadow-[0_2px_12px_rgba(0,0,0,0.035)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 sm:gap-4">
                        <div className="min-w-0 space-y-1">
                          <h3 className="font-display text-[15px] font-extrabold text-[var(--foreground)] sm:text-[17px]">
                            {lang === 'fa' ? d.titleFa : d.titleEn}
                          </h3>
                          {!active && (
                            <p className="text-xs leading-5 text-[var(--muted-foreground)]">
                              {lang === 'fa' ? d.subtitleFa : d.subtitleEn}
                            </p>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                          <span className="hidden text-xs font-bold text-[var(--foreground)] tabular-nums sm:inline-block">
                            {d.rate}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`inline-flex size-8 items-center justify-center rounded-[6px] transition-colors sm:size-9 ${
                              active
                                ? 'bg-[var(--ink-action)] text-[var(--ink-action-foreground)]'
                                : 'bg-[var(--surface)] text-[var(--foreground)]'
                            }`}
                          >
                            {active ? <Minus className="size-4" /> : <Plus className="size-4" />}
                          </span>
                        </div>
                      </div>

                      {active && (
                        <div className="mt-4 space-y-4 border-t border-[var(--border)]/70 pt-4">
                          {/* Inline Photo Preview on Mobile & Tablet (< lg) */}
                          <div className="overflow-hidden rounded-[10px] lg:hidden">
                            <img
                              src={d.image}
                              alt={lang === 'fa' ? d.titleFa : d.titleEn}
                              className="aspect-[16/9] w-full object-cover"
                            />
                          </div>

                          <p className="text-[13px] leading-7 text-[var(--muted-foreground)] sm:text-[13.5px]">
                            {lang === 'fa' ? d.descFa : d.descEn}
                          </p>
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-xs font-semibold text-[var(--foreground)]">
                              {lang === 'fa' ? d.dryFa : d.dryEn} • <span className="tabular-nums text-[var(--primary)]">{d.rate}</span>
                            </span>
                            <ButtonLink to="/booking" variant="ink" size="sm" className="w-full sm:w-auto">
                              <span className="btn-label">
                                {lang === 'fa' ? 'رزرو این سرویس' : 'Book This Service'}
                              </span>
                            </ButtonLink>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>

            {/* End Column: Clean Framed Visual Showcase (Desktop lg+) */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="overflow-hidden rounded-[20px] bg-[var(--card)] shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
                <img
                  src={disciplines[activeDiscipline].image}
                  alt={
                    lang === 'fa'
                      ? disciplines[activeDiscipline].titleFa
                      : disciplines[activeDiscipline].titleEn
                  }
                  className="aspect-[4/3] w-full object-cover transition-all duration-300"
                />
                <div className="flex items-center justify-between gap-4 px-6 py-5">
                  <div>
                    <div className="font-display text-[15px] font-extrabold text-[var(--foreground)]">
                      {lang === 'fa'
                        ? disciplines[activeDiscipline].titleFa
                        : disciplines[activeDiscipline].titleEn}
                    </div>
                    <div className="mt-1 text-xs text-[var(--muted-foreground)]">
                      {lang === 'fa'
                        ? disciplines[activeDiscipline].dryFa
                        : disciplines[activeDiscipline].dryEn}
                    </div>
                  </div>
                  <ButtonLink to="/booking" variant="primary" size="sm">
                    <span className="btn-label">{lang === 'fa' ? 'ثبت سفارش' : 'Book'}</span>
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CLEAN 50/50 EDITORIAL SPLIT — Business & Hospitality Services */}
      <section className="bg-[var(--background)] py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 space-y-5 lg:order-1 lg:col-span-6 lg:space-y-6">
              <h2 className="font-display text-xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-2xl lg:text-[2.1rem]">
                {lang === 'fa' ? 'خدمات ویژه هتل‌ها و کسب‌وکارها' : 'Dedicated Care for Hotels & Offices'}
              </h2>
              <p className="max-w-lg text-[13.5px] leading-7 text-[var(--muted-foreground)] sm:text-[14.5px] sm:leading-8">
                {lang === 'fa'
                  ? 'شما می‌توانید از امکانات سازمانی تمیزچی برای شست‌وشوی دوره‌ای مبلمان لابی، موکت‌های اداری، تالارها و خوشخواب‌های هتلی با اعزام شبانه، فاکتور رسمی و ۱۵٪ تخفیف متراژ بالا استفاده کنید.'
                  : 'Schedule overnight commercial extraction for hotel rooms, executive lounges, offices, and banquet halls with official invoicing and automatic 15% volume discounts over 200 m².'}
              </p>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 sm:pt-2">
                <ButtonLink to="/booking" variant="ink" size="md" className="w-full sm:w-auto">
                  <span className="btn-label">
                    {lang === 'fa' ? 'درخواست قرارداد سازمانی' : 'Corporate Inquiry'}
                  </span>
                </ButtonLink>
                <Link
                  to="/pricing"
                  className="inline-flex h-10 items-center justify-center gap-1 text-sm font-bold text-[var(--foreground)] transition-colors hover:text-[var(--primary)] sm:justify-start"
                >
                  <span>{lang === 'fa' ? 'مشاهده تعرفه متراژ بالا' : 'View commercial rates'}</span>
                  <DirectionalChevron className="size-4" />
                </Link>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="overflow-hidden rounded-[16px] sm:rounded-[20px]">
                <img
                  src={`${import.meta.env.BASE_URL}images/service-rug.jpg`}
                  alt={lang === 'fa' ? 'خدمات شست‌وشوی سازمانی و هتل‌ها' : 'Commercial & hospitality fabric care'}
                  className="aspect-[16/10] w-full object-cover sm:aspect-[16/11]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE BEFORE / AFTER CLARITY STUDIO */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="space-y-5 lg:col-span-5 lg:space-y-6">
            <h2 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl lg:text-3xl">
              {lang === 'fa'
                ? 'تفاوت شستشوی سطحی با استخراج عمقی سه‌مرحله‌ای'
                : 'Surface wetting vs. deep three-stage extraction'}
            </h2>
            <p className="text-[13px] leading-7 text-[var(--muted-foreground)] sm:text-sm">
              {lang === 'fa'
                ? 'در روش‌های سنتی، کف و چرک به لایه زیرین اسفنج رانده می‌شود و پس از خشک شدن دوباره به‌صورت هاله تیره برمی‌گردد. تمیزچی آلودگی را همزمان از عمق تار و پود بیرون می‌کشد.'
                : 'Conventional shampooing pushes dissolved soil deeper into cushion foam, causing stains to wick back days later. Our simultaneous vacuum nozzle extracts soil completely.'}
            </p>

            <div className="space-y-2 pt-1">
              <div className="flex justify-between text-[11px] font-semibold text-[var(--muted-foreground)]">
                <span>{lang === 'fa' ? 'پیش از احیا' : 'Before extraction'}</span>
                <span>{lang === 'fa' ? 'پس از شستشوی تمیزچی' : 'After TamizChi'}</span>
              </div>
              <input
                type="range"
                min={12}
                max={88}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Compare before and after"
                className="h-6 w-full accent-[var(--primary)] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-[var(--border)] pt-4 text-xs sm:gap-3 sm:pt-5">
              <div>
                <div className="font-bold text-[var(--foreground)]">{lang === 'fa' ? 'غبارگیری خشک' : 'Dry Vacuum'}</div>
              </div>
              <div>
                <div className="font-bold text-[var(--foreground)]">{lang === 'fa' ? 'شوینده pH خنثی' : 'pH-Neutral Mist'}</div>
              </div>
              <div>
                <div className="font-bold text-[var(--foreground)]">{lang === 'fa' ? 'مکش خلأ ۹۰٪' : '90% Extraction'}</div>
              </div>
            </div>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] border border-[var(--border)] bg-[var(--card)] sm:rounded-[20px] lg:col-span-7">
            <img src={`${import.meta.env.BASE_URL}images/hero-sofa.jpg`} alt="After restoration" className="h-full w-full object-cover" />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src={`${import.meta.env.BASE_URL}images/hero-sofa.jpg`}
                alt="Before restoration"
                className="h-full w-full object-cover brightness-[0.76] contrast-[0.92] sepia-[0.32]"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-y-0 w-px bg-white/90"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[4px] border border-black/15 bg-white px-2 py-1 text-[10px] font-bold tracking-wider text-neutral-900 shadow-md">
                ↔
              </div>
            </div>
            <span className="absolute bottom-3 left-3 rounded-[4px] bg-black/75 px-2.5 py-1 text-[11px] font-semibold text-white">
              {lang === 'fa' ? 'قبل' : 'Before'}
            </span>
            <span className="absolute bottom-3 right-3 rounded-[4px] bg-[var(--primary)] px-2.5 py-1 text-[11px] font-semibold text-[var(--primary-foreground)]">
              {lang === 'fa' ? 'بعد از تمیزچی' : 'After'}
            </span>
          </div>
        </div>
      </section>

      {/* 5. GUARANTEE COMMITMENTS — Clean Neutral Surface Cards */}
      <section className="bg-[var(--background)] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl space-y-3 sm:mb-10">
            <h2 className="font-display text-xl font-extrabold leading-tight text-[var(--foreground)] sm:text-2xl lg:text-3xl">
              {lang === 'fa'
                ? 'چهار تعهد قطعی در تمام سفارش‌های تمیزچی'
                : 'Four non-negotiable guarantees on every visit'}
            </h2>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {[
              {
                titleFa: 'تسویه پس از تحویل',
                titleEn: 'Pay After Inspection',
                descFa: 'ابتدا تمام نشیمن‌ها و لکه‌ها را بررسی کنید؛ تنها در صورت رضایت کامل پرداخت را انجام دهید.',
                descEn: 'Inspect every cushion and rug fringe first. Settle the exact upfront quote once delighted.',
              },
              {
                titleFa: 'ضمانت ۴۸ ساعته رایگان',
                titleEn: '48-Hour Re-Clean SLA',
                descFa: 'اگر پس از خشک شدن کامل هاله‌ای باقی مانده باشد، تیم ما بدون دریافت هزینه مجدداً اعزام می‌شود.',
                descEn: 'Should any deep stain resurface as fibers dry, our specialist returns free of charge.',
              },
              {
                titleFa: 'ایمن برای کودک و دستباف',
                titleEn: 'Child & Silk-Safe Formulas',
                descFa: 'شوینده‌های بدون کلر و ضدآلرژی؛ بدون بوی تند شیمیایی و کاملاً سازگار با پشم و ابریشم طبیعی.',
                descEn: 'Chlorine-free, hypoallergenic formulas safe for nurseries, pets, and natural vegetable dyes.',
              },
              {
                titleFa: 'ناوگان مقیم تهران و کرج',
                titleEn: '20 Resident Zone Teams',
                descFa: 'استقرار بومی در شمال، غرب، شرق، مرکز، جنوب تهران و تمام مناطق کرج بدون هزینه برون‌شهری.',
                descEn: 'Stationed locally across all Tehran districts and Karaj with zero inter-city travel fees.',
              },
            ].map((p) => (
              <div key={p.titleEn} className="rounded-[12px] bg-[var(--surface)] p-5 sm:p-6">
                <h3 className="font-display text-[15px] font-extrabold text-[var(--foreground)]">
                  {lang === 'fa' ? p.titleFa : p.titleEn}
                </h3>
                <p className="mt-2 text-xs leading-7 text-[var(--muted-foreground)] sm:mt-2.5">
                  {lang === 'fa' ? p.descFa : p.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TEHRAN & KARAJ DISPATCH LEDGER + CLIENT LETTERS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Dispatch Table (5 cols) */}
          <div className="space-y-4 sm:space-y-5 lg:col-span-5">
            <h2 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl lg:text-3xl">
              {lang === 'fa' ? 'پوشش مستقیم تهران و کرج' : 'Direct dispatch across Tehran & Karaj'}
            </h2>
            <div className="divide-y divide-[var(--border)] rounded-[12px] paper-panel">
              {COVERAGE_ZONES.map((z) => (
                <div key={z.id} className="flex items-center justify-between gap-3 px-4 py-3.5 text-xs">
                  <div className="min-w-0">
                    <div className="font-bold">{lang === 'fa' ? z.regionFa : z.regionEn}</div>
                    <div className="mt-0.5 truncate text-[11px] text-[var(--muted-foreground)]">
                      {(lang === 'fa' ? z.neighborhoodsFa : z.neighborhoodsEn)
                        .slice(0, 4)
                        .join(lang === 'fa' ? '، ' : ', ')}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-[4px] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold tabular-nums">
                    {lang === 'fa' ? z.etaMinutes : etaEnMap[z.id] ?? '45–60 min'}
                  </span>
                </div>
              ))}
            </div>
            <ButtonLink to="/coverage" variant="outline" size="sm" className="w-full sm:w-auto">
              <span className="btn-label">
                {lang === 'fa' ? 'جستجوی محله شما' : 'Search Your Neighborhood'}
              </span>
              <DirectionalArrow className="size-3.5" />
            </ButtonLink>
          </div>

          {/* Editorial Client Voices (7 cols) */}
          <div className="space-y-4 sm:space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl lg:text-3xl">
                {lang === 'fa' ? 'تجربه ثبت‌شده پس از خشک شدن کار' : 'Verified notes after inspection'}
              </h2>
              <ButtonLink to="/reviews" variant="ghost" size="sm">
                <span className="btn-label">
                  {lang === 'fa' ? 'همه نظرات' : 'All Reviews'}
                </span>
                <DirectionalArrow className="size-3.5" />
              </ButtonLink>
            </div>

            <div className="space-y-3.5 sm:space-y-4">
              {publishedReviews.slice(0, 3).map((rev) => (
                <blockquote key={rev.id} className="rounded-[12px] p-5 paper-panel sm:p-6">
                  <p className="text-xs leading-7 text-[var(--foreground)] sm:text-[13.5px]">
                    {lang === 'fa' ? `«${rev.commentFa}»` : `“${rev.commentEn}”`}
                  </p>
                  <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-xs">
                    <div className="min-w-0">
                      <span className="font-bold">
                        {lang === 'fa'
                          ? rev.customerName
                          : rev.bookingCode
                            ? `Verified Client (${rev.bookingCode})`
                            : 'Verified Commercial Partner'}
                      </span>
                      <span className="mx-1.5 text-[var(--muted-foreground)]">•</span>
                      <span className="text-[var(--muted-foreground)]">
                        {lang === 'fa' ? `${rev.zoneFa} • ${rev.serviceFa}` : `${rev.zoneEn} • ${rev.serviceEn}`}
                      </span>
                    </div>
                    <span className="shrink-0 font-bold text-[var(--foreground)] tabular-nums">
                      {formatNumber(rev.rating, lang)} / {lang === 'fa' ? '۵.۰' : '5.0'}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. EDITORIAL JOURNAL & FAQ */}
      <section className="mx-auto max-w-7xl space-y-14 px-4 pt-4 sm:space-y-20 sm:px-6 lg:px-8">
        {/* Journal Trio */}
        <div>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border)] pb-4 sm:mb-8">
            <h2 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
              {lang === 'fa' ? 'یادداشت‌های فنی نگهداری پارچه و فرش' : 'Technical Guides on Textile Longevity'}
            </h2>
            <Link to="/blog" className="text-xs font-bold text-[var(--primary)] hover:underline whitespace-nowrap">
              {lang === 'fa' ? 'آرشیو مقالات' : 'Read Journal'}
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BLOG_ARTICLES.map((art) => (
              <Link
                key={art.id}
                to={`/blog?article=${art.slug}`}
                className="group space-y-3"
              >
                <div className="overflow-hidden rounded-[12px] border border-[var(--border)]">
                  <img
                    src={art.image}
                    alt={lang === 'fa' ? art.titleFa : art.titleEn}
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="text-[11px] font-semibold text-[var(--muted-foreground)]">
                  {lang === 'fa' ? `${art.categoryFa} • ${art.dateFa}` : `${art.categoryEn} • ${art.dateEn}`}
                </div>
                <h3 className="text-sm font-bold leading-6 group-hover:text-[var(--primary)]">
                  {lang === 'fa' ? art.titleFa : art.titleEn}
                </h3>
              </Link>
            ))}
          </div>
        </div>

        {/* Clean Responsive FAQ */}
        <div className="grid gap-8 border-t border-[var(--border)] pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-3 lg:col-span-4">
            <h2 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl lg:text-3xl">
              {lang === 'fa' ? 'پاسخ‌های شفاف پیش از رزرو' : 'Everything to know before we arrive'}
            </h2>
            <p className="text-xs leading-6 text-[var(--muted-foreground)]">
              {lang === 'fa'
                ? 'پاسخ پرسش خود را نیافتید؟ از بخش پشتیبانی یا خط مستقیم ۰۹۱۲۷۹۵۳۲۵۱ با ما در ارتباط باشید.'
                : 'Need bespoke advice for an antique carpet or hotel contract? Visit our Support desk.'}
            </p>
          </div>

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.qEn}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-start text-sm font-bold cursor-pointer"
                  >
                    <span>{lang === 'fa' ? item.qFa : item.qEn}</span>
                    <span className="shrink-0 text-base font-normal text-[var(--muted-foreground)]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-xs leading-7 text-[var(--muted-foreground)] sm:text-[13px]">
                      {lang === 'fa' ? item.aFa : item.aEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
