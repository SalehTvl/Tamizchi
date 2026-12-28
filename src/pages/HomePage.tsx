import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpLeft, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { BLOG_ARTICLES, COVERAGE_ZONES, FAQ_ITEMS } from '../data/mockData';
import { formatCurrency, formatNumber } from '../utils/format';
import { ButtonLink, Kicker } from '../components/ui/Primitives';

export function HomePage() {
  const { lang, services, reviews } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDiscipline, setActiveDiscipline] = useState(0);
  const [sliderPos, setSliderPos] = useState(56);

  // Quick Concierge Estimator state
  const [quickSeats, setQuickSeats] = useState(7);
  const [quickMattress, setQuickMattress] = useState(0);
  const [quickRugM2, setQuickRugM2] = useState(0);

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
  const mattressPrice = services.find((s) => s.id === 'mattress-double')?.price ?? 700000;
  const rugPrice = services.find((s) => s.id === 'carpet-machine')?.price ?? 65000;
  const handwovenPrice = services.find((s) => s.id === 'carpet-handwoven')?.price ?? 110000;
  const moquettePrice = services.find((s) => s.id === 'moquette')?.price ?? 40000;
  const quickTotal = quickSeats * sofaPrice + quickMattress * mattressPrice + quickRugM2 * rugPrice;

  const publishedReviews = reviews.filter((r) => r.status === 'published');
  const avgRating =
    publishedReviews.reduce((acc, r) => acc + r.rating, 0) / Math.max(1, publishedReviews.length);

  const DirectionalArrow = lang === 'fa' ? ArrowUpLeft : ArrowUpRight;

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
      image: '/images/hero-sofa.jpg',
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
      image: '/images/service-rug.jpg',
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
      image: '/images/service-mattress.jpg',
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
      image: '/images/hero-sofa.jpg',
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
      {/* 1. EDITORIAL ASYMMETRIC GALLERY HERO (Zero grid lines, warm architectural calm) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:pb-24 lg:pt-14">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Narrative & Live Estimator (5 columns) */}
          <div className="space-y-8 lg:col-span-5 lg:pt-2">
            <div className="space-y-5">
              <Kicker>
                {lang === 'fa'
                  ? 'تهران و کرج — مراقبت تخصصی در محل'
                  : 'TEHRAN & KARAJ — ON-SITE ATELIER'}
              </Kicker>

              {lang === 'fa' ? (
                <h1 className="text-[2.15rem] font-extrabold leading-[1.24] tracking-tight sm:text-5xl">
                  احیای اصالت مبلمان و فرش،{' '}
                  <span className="text-[var(--primary)]">بدون خروج از خانه.</span>
                </h1>
              ) : (
                <h1 className="text-4xl font-bold leading-[1.12] tracking-tight sm:text-[3.35rem]">
                  Restoring fine upholstery &amp; Persian rugs,{' '}
                  <span className="font-editorial italic font-normal text-[var(--primary)]">
                    right where they live.
                  </span>
                </h1>
              )}

              <p className="text-sm leading-8 text-[var(--muted-foreground)] sm:text-[15px]">
                {lang === 'fa'
                  ? 'شستشوی کم‌رطوبت مبلمان، فرش‌های دستباف و ماشینی، خوشخواب و موکت با دستگاه‌های اکسترکشن آلمانی؛ بدون ریخت‌وپاش و با تسویه کامل پس از تأیید رضایت شما.'
                  : 'Low-moisture extraction for delicate linen sofas, handwoven rugs, mattresses, and commercial venues. Zero floor mess, upfront tariffs, and payment only after your inspection.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <ButtonLink to="/booking" variant="primary" size="lg">
                  <span className="btn-label">
                    {lang === 'fa' ? 'زمان‌بندی و رزرو آنلاین' : 'Schedule Online'}
                  </span>
                  <DirectionalArrow className="size-4" />
                </ButtonLink>
                <ButtonLink to="/pricing" variant="outline" size="lg">
                  <span className="btn-label">
                    {lang === 'fa' ? 'تعرفه شفاف ۱۴۰۵' : 'Transparent Rates'}
                  </span>
                </ButtonLink>
              </div>
            </div>

            {/* Tactile Paper Concierge Estimator */}
            <div className="rounded-2xl p-5 paper-panel">
              <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-3">
                <span className="text-xs font-bold tracking-tight">
                  {lang === 'fa' ? 'برآوردگر فوری هزینه' : 'Instant Tariff Estimator'}
                </span>
                <span className="text-[11px] text-[var(--muted-foreground)]">
                  {lang === 'fa' ? 'بدون پیش‌پرداخت' : 'Zero prepayment'}
                </span>
              </div>

              <div className="divide-y divide-[var(--border)] py-1">
                {[
                  {
                    labelFa: 'نشیمن مبل (راحتی / استیل)',
                    labelEn: 'Sofa seats (linen / classic)',
                    unitRate: sofaPrice,
                    value: quickSeats,
                    step: 1,
                    set: setQuickSeats,
                  },
                  {
                    labelFa: 'تشک خوشخواب دونفره',
                    labelEn: 'Double mattress extraction',
                    unitRate: mattressPrice,
                    value: quickMattress,
                    step: 1,
                    set: setQuickMattress,
                  },
                  {
                    labelFa: 'فرش ماشینی در محل (متر مربع)',
                    labelEn: 'On-site carpet (m²)',
                    unitRate: rugPrice,
                    value: quickRugM2,
                    step: 6,
                    set: setQuickRugM2,
                  },
                ].map((row) => (
                  <div key={row.labelEn} className="flex items-center justify-between py-2.5 text-xs">
                    <div>
                      <div className="font-semibold text-[var(--foreground)]">
                        {lang === 'fa' ? row.labelFa : row.labelEn}
                      </div>
                      <div className="text-[11px] text-[var(--muted-foreground)] tabular-nums">
                        {formatCurrency(row.unitRate, lang)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease"
                        onClick={() => row.set((v) => Math.max(0, v - row.step))}
                        className="inline-flex size-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] transition hover:border-[var(--foreground)] cursor-pointer"
                      >
                        <Minus className="size-3" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold tabular-nums">
                        {formatNumber(row.value, lang)}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase"
                        onClick={() => row.set((v) => v + row.step)}
                        className="inline-flex size-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] transition hover:border-[var(--foreground)] cursor-pointer"
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-2 flex items-center justify-between border-t border-[var(--border)] pt-3.5">
                <div>
                  <div className="text-[11px] text-[var(--muted-foreground)]">
                    {lang === 'fa' ? 'جمع تخمینی قابل پرداخت پس از کار' : 'Estimated total upon approval'}
                  </div>
                  <div className="text-base font-extrabold text-[var(--primary)] tabular-nums">
                    {formatCurrency(quickTotal, lang)}
                  </div>
                </div>
                <ButtonLink to="/booking" variant="subtle" size="sm">
                  <span className="btn-label">{lang === 'fa' ? 'انتخاب ساعت' : 'Pick Slot'}</span>
                  <DirectionalArrow className="size-3.5" />
                </ButtonLink>
              </div>
            </div>
          </div>

          {/* Editorial Photographic Composition (7 columns) */}
          <div className="space-y-3 lg:col-span-7">
            <figure className="group relative overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--card)]">
              <img
                src="/images/hero-sofa.jpg"
                alt={
                  lang === 'fa'
                    ? 'شستشوی کم‌رطوبت مبل لینن در نشیمن روشن توسط متخصص تمیزچی'
                    : 'Sunlit living room linen sofa receiving gentle low-moisture extraction by TamizChi'
                }
                className="aspect-[16/11] w-full object-cover transition duration-700 group-hover:scale-[1.015]"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--card)] px-5 py-3 text-[11px] text-[var(--muted-foreground)]">
                <span className="font-medium text-[var(--foreground)]">
                  {lang === 'fa'
                    ? 'پروژه مسکونی زعفرانیه — احیای مبل ال لینن روشن بدون ریزش آب'
                    : 'Zafaraniyeh Residence — Natural linen L-sofa extraction, zero floor moisture'}
                </span>
                <span className="tabular-nums">
                  {lang === 'fa' ? 'زمان خشک شدن: ۵ ساعت' : 'Dry time: 5 hrs'}
                </span>
              </figcaption>
            </figure>

            {/* Asymmetric Twin Editorial Plates */}
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/services"
                className="group overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--card)]"
              >
                <div className="overflow-hidden">
                  <img
                    src="/images/service-rug.jpg"
                    alt={lang === 'fa' ? 'مراقبت فرش دستباف ایرانی' : 'Handwoven Persian rug care'}
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between px-4 py-2.5 text-xs">
                  <span className="font-semibold">
                    {lang === 'fa' ? 'فرش دستباف و ابریشم' : 'Handwoven & Silk Rugs'}
                  </span>
                  <DirectionalArrow className="size-3.5 text-[var(--muted-foreground)] transition group-hover:text-[var(--primary)]" />
                </div>
              </Link>

              <Link
                to="/services"
                className="group overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--card)]"
              >
                <div className="overflow-hidden">
                  <img
                    src="/images/service-mattress.jpg"
                    alt={lang === 'fa' ? 'ضدعفونی عمقی تشک خوشخواب' : 'Mattress deep sanitization'}
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between px-4 py-2.5 text-xs">
                  <span className="font-semibold">
                    {lang === 'fa' ? 'بهداشت و احیای خوشخواب' : 'Mattress Sanitization'}
                  </span>
                  <DirectionalArrow className="size-3.5 text-[var(--muted-foreground)] transition group-hover:text-[var(--primary)]" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ARCHITECTURAL LEDGER PROOF STRIP (Hairline rules, zero icon boxes) */}
      <section className="border-y border-[var(--border)] bg-[var(--card)]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[var(--border)] px-4 sm:px-6 lg:grid-cols-4 lg:divide-y-0 lg:divide-x lg:rtl:divide-x-reverse">
          {[
            {
              statFa: `${formatNumber(Number(avgRating.toFixed(1)), 'fa')} از ۵`,
              statEn: `${avgRating.toFixed(1)} / 5.0`,
              labelFa: 'میانگین رضایت از ۱٬۴۸۶ سفارش تأییدشده',
              labelEn: 'Verified score across 1,486 completed homes & hotels',
            },
            {
              statFa: '۴ تا ۸ ساعت',
              statEn: '4–8 Hours',
              labelFa: 'خشک شدن کامل الیاف با مکش ۹۰٪ رطوبت',
              labelEn: 'Controlled drying via 90% vacuum moisture recovery',
            },
            {
              statFa: 'پس از رضایت',
              statEn: '0 Upfront',
              labelFa: 'پرداخت وجه تنها پس از تحویل و تأیید شما',
              labelEn: 'Settle the invoice only after inspecting every fiber',
            },
            {
              statFa: '۴۸ ساعت',
              statEn: '48-Hr SLA',
              labelFa: 'ضمانت کتبی شستشوی مجدد رایگان در محل',
              labelEn: 'Written complimentary re-clean guarantee',
            },
          ].map((item, i) => (
            <div
              key={item.statEn}
              className={`py-7 ${i % 2 === 1 ? 'ps-5 lg:px-8' : 'pe-5 lg:px-8'} ${i === 0 ? 'lg:ps-0' : ''} ${i === 3 ? 'lg:pe-0' : ''}`}
            >
              <div className="text-2xl font-extrabold tracking-tight text-[var(--foreground)] tabular-nums sm:text-[1.75rem]">
                {lang === 'fa' ? item.statFa : item.statEn}
              </div>
              <p className="mt-1.5 text-xs leading-5 text-[var(--muted-foreground)]">
                {lang === 'fa' ? item.labelFa : item.labelEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. NUMBERED LOOKBOOK SERVICE INDEX (Interactive Magazine Spread) */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl space-y-3">
            <Kicker>{lang === 'fa' ? 'فهرست تخصصی خدمات' : 'CURATED DISCIPLINES'}</Kicker>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
              {lang === 'fa'
                ? 'پروتکل اختصاصی برای هر بافت و الیاف'
                : 'A dedicated extraction protocol for every textile'}
            </h2>
          </div>
          <ButtonLink to="/services" variant="outline" size="md">
            <span className="btn-label">
              {lang === 'fa' ? 'مشاهده جزئیات فنی و B2B' : 'Full Service Specifications'}
            </span>
            <DirectionalArrow className="size-3.5" />
          </ButtonLink>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Hairline Numbered Index */}
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-7">
            {disciplines.map((d, idx) => {
              const active = activeDiscipline === idx;
              return (
                <div
                  key={d.numEn}
                  onMouseEnter={() => setActiveDiscipline(idx)}
                  onClick={() => setActiveDiscipline(idx)}
                  className={`group cursor-pointer py-6 transition-colors ${
                    active ? 'text-[var(--foreground)]' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-bold tracking-widest text-[var(--brass)] tabular-nums">
                        {lang === 'fa' ? d.numFa : d.numEn}
                      </span>
                      <div>
                        <h3 className="text-lg font-bold tracking-tight sm:text-xl">
                          {lang === 'fa' ? d.titleFa : d.titleEn}
                        </h3>
                        <div className="mt-1 text-xs text-[var(--muted-foreground)]">
                          {lang === 'fa' ? d.subtitleFa : d.subtitleEn}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-[var(--primary)] tabular-nums">
                      {d.rate}
                    </span>
                  </div>

                  {active && (
                    <div className="mt-4 ps-8 sm:ps-10 space-y-4">
                      <p className="text-xs leading-7 text-[var(--muted-foreground)] sm:text-[13px]">
                        {lang === 'fa' ? d.descFa : d.descEn}
                      </p>
                      <div className="flex flex-wrap items-center gap-4">
                        <span className="rounded-full bg-[var(--muted)] px-3 py-1 text-[11px] font-medium text-[var(--foreground)]">
                          {lang === 'fa' ? d.dryFa : d.dryEn}
                        </span>
                        <Link
                          to="/booking"
                          className="inline-flex items-center gap-1 text-xs font-bold text-[var(--primary)] hover:underline"
                        >
                          <span>{lang === 'fa' ? 'رزرو این سرویس' : 'Schedule this service'}</span>
                          <DirectionalArrow className="size-3.5" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Sticky Lookbook Plate */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-[20px] paper-panel">
              <img
                src={disciplines[activeDiscipline].image}
                alt={
                  lang === 'fa'
                    ? disciplines[activeDiscipline].titleFa
                    : disciplines[activeDiscipline].titleEn
                }
                className="aspect-[4/3] w-full object-cover transition-all duration-500"
              />
              <div className="flex items-center justify-between px-5 py-4 text-xs">
                <div>
                  <div className="font-bold">
                    {lang === 'fa'
                      ? disciplines[activeDiscipline].titleFa
                      : disciplines[activeDiscipline].titleEn}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                    {lang === 'fa'
                      ? disciplines[activeDiscipline].dryFa
                      : disciplines[activeDiscipline].dryEn}
                  </div>
                </div>
                <ButtonLink to="/booking" variant="primary" size="sm">
                  <span className="btn-label">{lang === 'fa' ? 'رزرو' : 'Book'}</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE BEFORE / AFTER CLARITY STUDIO */}
      <section className="border-y border-[var(--border)] bg-[var(--muted)]/45 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <Kicker>{lang === 'fa' ? 'آزمایشگاه شفافیت بافت' : 'EXTRACTION CLARITY'}</Kicker>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {lang === 'fa'
                ? 'تفاوت شستشوی سطحی با استخراج عمقی سه‌مرحله‌ای'
                : 'Surface wetting vs. deep three-stage extraction'}
            </h2>
            <p className="text-xs leading-7 text-[var(--muted-foreground)] sm:text-sm">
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
                className="w-full accent-[var(--primary)] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-[var(--border)] pt-5 text-xs">
              <div>
                <div className="font-bold text-[var(--brass)] tabular-nums">01</div>
                <div className="mt-1 font-semibold">{lang === 'fa' ? 'غبارگیری خشک' : 'Dry Vacuum'}</div>
              </div>
              <div>
                <div className="font-bold text-[var(--brass)] tabular-nums">02</div>
                <div className="mt-1 font-semibold">{lang === 'fa' ? 'شوینده pH خنثی' : 'pH-Neutral Mist'}</div>
              </div>
              <div>
                <div className="font-bold text-[var(--brass)] tabular-nums">03</div>
                <div className="mt-1 font-semibold">{lang === 'fa' ? 'مکش خلأ ۹۰٪' : '90% Extraction'}</div>
              </div>
            </div>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--card)] lg:col-span-7">
            <img src="/images/hero-sofa.jpg" alt="After restoration" className="h-full w-full object-cover" />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src="/images/hero-sofa.jpg"
                alt="Before restoration"
                className="h-full w-full object-cover brightness-[0.76] contrast-[0.92] sepia-[0.32]"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-y-0 w-px bg-white/90"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/15 bg-white px-2.5 py-1 text-[10px] font-bold tracking-wider text-neutral-900 shadow-md">
                ↔
              </div>
            </div>
            <span className="absolute bottom-3 left-3 rounded-full bg-black/65 px-3 py-1 text-[11px] font-medium text-white">
              {lang === 'fa' ? 'قبل' : 'Before'}
            </span>
            <span className="absolute bottom-3 right-3 rounded-full bg-[var(--primary)] px-3 py-1 text-[11px] font-medium text-[var(--primary-foreground)]">
              {lang === 'fa' ? 'بعد از تمیزچی' : 'After'}
            </span>
          </div>
        </div>
      </section>

      {/* 5. DEEP CYPRESS ARCHITECTURAL MANIFESTO BAND */}
      <section className="bg-[var(--primary)] py-20 text-[var(--primary-foreground)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-12 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-75">
                {lang === 'fa' ? 'منشور اخلاقی و کیفی تمیزچی' : 'THE TAMIZCHI GUARANTEE'}
              </div>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-4xl">
                {lang === 'fa'
                  ? 'استانداردی که برای خانه‌های حساس و هتل‌های پنج‌ستاره طراحی شده است'
                  : 'Engineered for discerning residences & five-star hospitality'}
              </h2>
            </div>
            <p className="text-xs leading-7 opacity-85 sm:text-sm lg:col-span-6 lg:self-end">
              {lang === 'fa'
                ? 'ما به جای تبلیغات پرهیاهو، روی چهار تعهد قابل اندازه‌گیری ایستاده‌ایم: شفافیت مطلق نرخ‌ها پیش از اعزام، ایمنی شوینده‌ها برای کودکان و حیوانات خانگی، وقت‌شناسی دقیق و تسویه پس از رضایت.'
                : 'No hidden surcharges at your doorstep, no harsh chlorine bleaches, and no vague arrival windows. Just disciplined craftsmanship backed by a written 48-hour warranty.'}
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: 'I',
                titleFa: 'تسویه پس از تحویل',
                titleEn: 'Pay After Inspection',
                descFa: 'ابتدا تمام نشیمن‌ها و لکه‌ها را بررسی کنید؛ تنها در صورت رضایت کامل پرداخت را انجام دهید.',
                descEn: 'Inspect every cushion and rug fringe first. Settle the exact upfront quote once delighted.',
              },
              {
                num: 'II',
                titleFa: 'ضمانت ۴۸ ساعته رایگان',
                titleEn: '48-Hour Re-Clean SLA',
                descFa: 'اگر پس از خشک شدن کامل هاله‌ای باقی مانده باشد، تیم ما بدون دریافت هزینه مجدداً اعزام می‌شود.',
                descEn: 'Should any deep stain resurface as fibers dry, our specialist returns free of charge.',
              },
              {
                num: 'III',
                titleFa: 'ایمن برای کودک و دستباف',
                titleEn: 'Child & Silk-Safe Formulas',
                descFa: 'شوینده‌های بدون کلر و ضدآلرژی؛ بدون بوی تند شیمیایی و کاملاً سازگار با پشم و ابریشم طبیعی.',
                descEn: 'Chlorine-free, hypoallergenic formulas safe for nurseries, pets, and natural vegetable dyes.',
              },
              {
                num: 'IV',
                titleFa: 'ناوگان مقیم تهران و کرج',
                titleEn: '20 Resident Zone Teams',
                descFa: 'استقرار بومی در شمال، غرب، شرق، مرکز، جنوب تهران و تمام مناطق کرج بدون هزینه برون‌شهری.',
                descEn: 'Stationed locally across all Tehran districts and Karaj with zero inter-city travel fees.',
              },
            ].map((p) => (
              <div key={p.num} className="bg-[var(--primary)] p-6 sm:p-7">
                <div className="font-editorial text-lg italic opacity-70">{p.num}</div>
                <h3 className="mt-3 text-sm font-bold">{lang === 'fa' ? p.titleFa : p.titleEn}</h3>
                <p className="mt-2 text-xs leading-6 opacity-80">{lang === 'fa' ? p.descFa : p.descEn}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TEHRAN & KARAJ DISPATCH LEDGER + CLIENT LETTERS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Dispatch Table (5 cols) */}
          <div className="space-y-5 lg:col-span-5">
            <Kicker>{lang === 'fa' ? 'شبکه اعزام شهری' : 'DISPATCH NETWORK'}</Kicker>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {lang === 'fa' ? 'پوشش مستقیم تهران و کرج' : 'Direct dispatch across Tehran & Karaj'}
            </h2>
            <div className="divide-y divide-[var(--border)] rounded-2xl paper-panel">
              {COVERAGE_ZONES.map((z) => (
                <div key={z.id} className="flex items-center justify-between px-4 py-3.5 text-xs">
                  <div>
                    <div className="font-bold">{lang === 'fa' ? z.regionFa : z.regionEn}</div>
                    <div className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                      {(lang === 'fa' ? z.neighborhoodsFa : z.neighborhoodsEn)
                        .slice(0, 4)
                        .join(lang === 'fa' ? '، ' : ', ')}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[var(--muted)] px-2.5 py-1 text-[11px] font-semibold tabular-nums">
                    {lang === 'fa' ? z.etaMinutes : etaEnMap[z.id] ?? '45–60 min'}
                  </span>
                </div>
              ))}
            </div>
            <ButtonLink to="/coverage" variant="outline" size="sm">
              <span className="btn-label">
                {lang === 'fa' ? 'جستجوی محله شما' : 'Search Your Neighborhood'}
              </span>
              <DirectionalArrow className="size-3.5" />
            </ButtonLink>
          </div>

          {/* Editorial Client Voices (7 cols) */}
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Kicker>{lang === 'fa' ? 'روایت مشتریان' : 'CLIENT LETTERS'}</Kicker>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {lang === 'fa' ? 'تجربه ثبت‌شده پس از خشک شدن کار' : 'Verified notes after inspection'}
                </h2>
              </div>
              <ButtonLink to="/reviews" variant="ghost" size="sm">
                <span className="btn-label">
                  {lang === 'fa' ? 'همه نظرات و ثبت بازخورد' : 'All Reviews & Feedback'}
                </span>
                <DirectionalArrow className="size-3.5" />
              </ButtonLink>
            </div>

            <div className="space-y-4">
              {publishedReviews.slice(0, 3).map((rev) => (
                <blockquote key={rev.id} className="rounded-2xl p-6 paper-panel">
                  <p className="text-xs leading-7 text-[var(--foreground)] sm:text-[13.5px]">
                    {lang === 'fa' ? `«${rev.commentFa}»` : `“${rev.commentEn}”`}
                  </p>
                  <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-xs">
                    <div>
                      <span className="font-bold">
                        {lang === 'fa'
                          ? rev.customerName
                          : rev.bookingCode
                            ? `Verified Client (${rev.bookingCode})`
                            : 'Verified Commercial Partner'}
                      </span>
                      <span className="mx-2 text-[var(--muted-foreground)]">—</span>
                      <span className="text-[var(--muted-foreground)]">
                        {lang === 'fa' ? `${rev.zoneFa} • ${rev.serviceFa}` : `${rev.zoneEn} • ${rev.serviceEn}`}
                      </span>
                    </div>
                    <span className="font-bold text-[var(--brass)] tabular-nums">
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
      <section className="mx-auto max-w-7xl space-y-20 px-4 pt-4 sm:px-6">
        {/* Journal Trio */}
        <div>
          <div className="mb-8 flex items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
            <div>
              <Kicker>{lang === 'fa' ? 'مجله مراقبت از خانه' : 'CARE JOURNAL'}</Kicker>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
                {lang === 'fa' ? 'یادداشت‌های فنی نگهداری پارچه و فرش' : 'Technical Guides on Textile Longevity'}
              </h2>
            </div>
            <Link to="/blog" className="text-xs font-bold text-[var(--primary)] hover:underline whitespace-nowrap">
              {lang === 'fa' ? 'آرشیو مقالات' : 'Read Journal'}
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {BLOG_ARTICLES.map((art) => (
              <Link
                key={art.id}
                to={`/blog?article=${art.slug}`}
                className="group space-y-3"
              >
                <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
                  <img
                    src={art.image}
                    alt={lang === 'fa' ? art.titleFa : art.titleEn}
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="text-[11px] font-semibold text-[var(--brass)]">
                  {lang === 'fa' ? `${art.categoryFa} • ${art.dateFa}` : `${art.categoryEn} • ${art.dateEn}`}
                </div>
                <h3 className="text-sm font-bold leading-6 group-hover:text-[var(--primary)]">
                  {lang === 'fa' ? art.titleFa : art.titleEn}
                </h3>
              </Link>
            ))}
          </div>
        </div>

        {/* Hairline Minimalist FAQ */}
        <div className="grid gap-10 border-t border-[var(--border)] pt-16 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <Kicker>{lang === 'fa' ? 'پرسش‌های متداول' : 'COMMON QUESTIONS'}</Kicker>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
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
