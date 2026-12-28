import { Link } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  FileText,
  Hotel,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { formatCurrency } from '../utils/format';

export function ServicesPage() {
  const { lang, services } = useApp();

  usePageSeo({
    titleFa: 'خدمات مبل‌شویی، قالیشویی، خوشخواب و قراردادهای سازمانی | تمیزچی',
    titleEn: 'Residential & Commercial B2B Cleaning Services | TamizChi',
    descriptionFa:
      'شستشوی تخصصی مبلمان استیل و راحتی، فرش دستباف و ماشینی، خوشخواب، موکت و قراردادهای سازمانی هتل‌ها، تالارها، کافه‌ها و دفاتر اداری در تهران و کرج.',
    descriptionEn:
      'On-site sofa, Persian rug, mattress, and moquette cleaning plus recurring B2B maintenance contracts for Tehran & Karaj hotels, offices, and banquet halls.',
    path: '/services',
    lang,
  });

  const categories = [
    {
      key: 'sofa',
      titleFa: 'مبل‌شویی تخصصی در محل',
      titleEn: 'On-Site Sofa & Upholstery Cleaning',
      descFa: 'مناسب برای مبلمان استیل، راحتی، ال، چستر، پارچه‌های لینن، مخمل، شانل، مبل تخت‌خواب‌شو و صندلی ناهارخوری.',
      descEn: 'Tailored extraction for classic, modern L-shaped, velvet, linen, bouclé sofas, sofa beds, and dining chairs.',
      img: '/images/hero-sofa.jpg',
      bulletsFa: ['شوینده آلمانی با pH خنثی بدون آسیب به رنگ و بافت', 'مکش ۹۰٪ رطوبت بدون ریزش آب روی پارکت', 'ضدعفونی نانو و بوگیری عمیق الیاف'],
      bulletsEn: ['German pH-neutral shampoos safe for delicate fabrics', '90% moisture extraction with zero floor mess', 'Optional nano-antibacterial deodorizing'],
    },
    {
      key: 'carpet',
      titleFa: 'قالیشویی در محل (ماشینی و دستباف)',
      titleEn: 'On-Site Machine & Handwoven Persian Rug Care',
      descFa: 'شستشوی فرش‌های ماشینی، دستباف نفیس، ابریشم، گلیم و تابلوفرش بدون جابه‌جایی و با ضمانت عدم تداخل رنگ.',
      descEn: 'Gentle on-site cleaning for machine-made carpets, silk/wool Persian rugs, kilims, and tapestries with pre-wash dye tests.',
      img: '/images/service-rug.jpg',
      bulletsFa: ['تست ثبات رنگ پیش از شستشوی فرش دستباف', 'روشن‌سازی ریشه‌ها و رفع تیرگی مسیر تردد', 'مناسب آپارتمان‌ها بدون نیاز به جمع کردن خانه'],
      bulletsEn: ['Mandatory colorfastness test for handwoven rugs', 'Fringe brightening & traffic-lane restoration', 'Zero pickup hassle — cleaned right in your apartment'],
    },
    {
      key: 'mattress',
      titleFa: 'شستشو، لکه‌بری و ضدعفونی خوشخواب',
      titleEn: 'Mattress Deep Cleaning & Sanitization',
      descFa: 'پاک‌سازی کامل تشک خوشخواب یک‌نفره و دونفره از لکه‌های زردی، تعریق، مایت‌ها و عوامل حساسیت‌زا.',
      descEn: 'Deep extraction of single and double mattresses removing moisture stains, odors, dust mites, and allergens.',
      img: '/images/service-mattress.jpg',
      bulletsFa: ['ایمن برای اتاق کودک، نوزاد و افراد دارای آلرژی', 'گزینه لکه‌بری موضعی یا شستشوی کامل دوطرفه', 'خشک شدن کامل تا شب همان روز'],
      bulletsEn: ['100% safe for nurseries, children & allergy sufferers', 'Spot stain treatment or full two-sided deep clean', 'Dry and ready to sleep on by evening'],
    },
  ];

  const b2bVenues = [
    { icon: Hotel, fa: 'هتل‌ها و هتل‌آپارتمان‌ها', en: 'Hotels & Boutique Suites' },
    { icon: Sparkles, fa: 'تالارهای پذیرایی و مراسم', en: 'Banquet & Wedding Halls' },
    { icon: Store, fa: 'کافه‌ها و رستوران‌ها', en: 'Cafes & Fine Dining' },
    { icon: Building2, fa: 'دفاتر اداری و سالن کنفرانس', en: 'Corporate Offices & Halls' },
    { icon: Users, fa: 'سینماها و سالن‌های همایش', en: 'Cinemas & Auditoriums' },
    { icon: FileText, fa: 'فاکتور رسمی و قرارداد دوره‌ای', en: 'Official Invoicing & SLAs' },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6">
      <div className="max-w-3xl space-y-3">
        <span className="text-xs font-semibold text-[var(--primary)]">
          {lang === 'fa' ? 'خدمات خانگی و سازمانی' : 'RESIDENTIAL & COMMERCIAL SERVICES'}
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          {lang === 'fa'
            ? 'خدمات تخصصی شستشو در محل با تجهیزات صنعتی'
            : 'Industrial-Grade On-Site Cleaning Tailored to Every Fiber'}
        </h1>
        <p className="text-sm leading-7 text-[var(--muted-foreground)]">
          {lang === 'fa'
            ? 'از مبلمان ظریف منزلتان تا قراردادهای ماهانه هتل‌ها و دفاتر اداری در تهران و کرج، هر سرویس با چک‌لیست کیفی اختصاصی و ضمانت ۴۸ ساعته اجرا می‌شود.'
            : 'From delicate residential linen sofas to monthly contracts for hotels and corporate offices across Tehran & Karaj, every job follows a strict quality checklist.'}
        </p>
      </div>

      {/* Category Showcases */}
      <div className="space-y-8">
        {categories.map((cat, idx) => {
          const catItems = services.filter((s) => s.category === cat.key);
          return (
            <div
              key={cat.key}
              className="grid overflow-hidden rounded-3xl surface-card lg:grid-cols-12"
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={cat.img}
                  alt={lang === 'fa' ? cat.titleFa : cat.titleEn}
                  className="h-64 w-full object-cover lg:h-full"
                />
              </div>
              <div className="flex flex-col justify-between space-y-6 p-6 sm:p-8 lg:col-span-7">
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold">{lang === 'fa' ? cat.titleFa : cat.titleEn}</h2>
                  <p className="text-xs leading-6 text-[var(--muted-foreground)] sm:text-sm">
                    {lang === 'fa' ? cat.descFa : cat.descEn}
                  </p>
                  <ul className="space-y-2">
                    {(lang === 'fa' ? cat.bulletsFa : cat.bulletsEn).map((b) => (
                      <li key={b} className="flex items-center gap-2 text-xs font-medium">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 border-t border-[var(--border)] pt-5">
                  <div className="grid gap-2 sm:grid-cols-2">
                    {catItems.slice(0, 4).map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-xs"
                      >
                        <span className="font-medium">{lang === 'fa' ? item.nameFa : item.nameEn}</span>
                        <span className="shrink-0 font-bold text-[var(--primary)] tabular-nums">
                          {formatCurrency(item.price, lang)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/booking"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2.5 text-xs font-semibold text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]"
                    >
                      {lang === 'fa' ? 'رزرو آنلاین این خدمت' : 'Book This Service'}
                    </Link>
                    <Link
                      to="/pricing"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2.5 text-xs font-semibold hover:border-[var(--primary)]"
                    >
                      {lang === 'fa' ? 'محاسبه دقیق قیمت' : 'Open Calculator'}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Commercial B2B Section */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-[var(--accent-foreground)]">
              <Building2 className="h-3.5 w-3.5" />
              {lang === 'fa' ? 'واحد قراردادهای سازمانی (B2B)' : 'COMMERCIAL B2B CONTRACTS'}
            </span>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              {lang === 'fa'
                ? 'شستشوی دوره‌ای و شبانه برای هتل‌ها، تالارها و سازمان‌ها'
                : 'Overnight & Recurring Care for Hotels, Halls & Offices'}
            </h2>
            <p className="text-xs leading-7 text-[var(--muted-foreground)] sm:text-sm">
              {lang === 'fa'
                ? 'تمیزچی با تیم اختصاصی سازمانی، امکان اعزام چند تیم همزمان در ساعات غیراداری (شبانه یا پنج‌شنبه و جمعه)، ۱۵٪ تخفیف خودکار برای موکت بالای ۲۰۰ متر مربع و صدور فاکتور رسمی را فراهم کرده است.'
                : 'Our dedicated B2B teams operate overnight or on weekends with parallel crews, automatic 15% discounts on moquette over 200 m², and official corporate invoicing.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/booking"
                className="rounded-full bg-[var(--primary)] px-5 py-2.5 text-xs font-semibold text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]"
              >
                {lang === 'fa' ? 'ثبت سفارش سازمانی' : 'Schedule Commercial Job'}
              </Link>
              <Link
                to="/support"
                className="rounded-full border border-[var(--border)] px-5 py-2.5 text-xs font-semibold hover:border-[var(--primary)]"
              >
                {lang === 'fa' ? 'درخواست پیش‌فاکتور رسمی' : 'Request Formal Quote'}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-6">
            {b2bVenues.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.en}
                  className="flex flex-col items-start gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-foreground)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="text-xs font-semibold leading-5">
                    {lang === 'fa' ? v.fa : v.en}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[var(--background)] px-5 py-4 text-xs">
          <div className="flex items-center gap-2 font-medium">
            <ShieldCheck className="h-4 w-4 text-[var(--primary)]" />
            <span>
              {lang === 'fa'
                ? 'تمامی قراردادهای سازمانی شامل ضمانت کیفیت کتبی و مدیر پروژه اختصاصی هستند.'
                : 'All B2B contracts include written quality guarantees and a dedicated account manager.'}
            </span>
          </div>
          <a href="tel:+989127953251" className="font-bold text-[var(--primary)] tabular-nums">
            09127953251
          </a>
        </div>
      </section>
    </div>
  );
}
