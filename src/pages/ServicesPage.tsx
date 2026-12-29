import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { formatCurrency } from '../utils/format';
import { ButtonLink, Kicker } from '../components/ui/Primitives';

export function ServicesPage() {
  const { lang, services } = useApp();
  const DirectionalArrow = lang === 'fa' ? ArrowUpLeft : ArrowUpRight;

  usePageSeo({
    titleFa: 'خدمات مبل‌شویی، قالیشویی دستباف، خوشخواب و قراردادهای سازمانی | تمیزچی',
    titleEn: 'Residential & Commercial B2B Cleaning Disciplines | TamizChi',
    descriptionFa:
      'شستشوی تخصصی مبلمان استیل و راحتی، فرش دستباف و ماشینی، خوشخواب، موکت و قراردادهای سازمانی هتل‌ها، تالارها، کافه‌ها و دفاتر اداری در تهران و کرج.',
    descriptionEn:
      'On-site sofa, Persian rug, mattress, and moquette extraction plus recurring B2B maintenance contracts for Tehran & Karaj hotels, offices, and banquet halls.',
    path: '/services',
    lang,
  });

  const chapters = [
    {
      num: '01',
      key: 'sofa',
      titleFa: 'مبل‌شویی و مراقبت پارچه‌های نفیس در محل',
      titleEn: 'Upholstery & Delicate Sofa Extraction',
      descFa:
        'طراحی‌شده برای مبلمان راحتی، استیل، چستر، مبل‌های ال و تخت‌خواب‌شو با پارچه‌های لینن، بوکله، مخمل و شانل. استخراج همزمان رطوبت مانع نفوذ آب به اسفنج و چوب کلاف می‌شود.',
      descEn:
        'Engineered for linen, bouclé, velvet, classic wood-framed sofas, sofa beds, and dining chairs. Simultaneous vacuum recovery keeps inner foam and hardwood floors bone-dry.',
      img: `${import.meta.env.BASE_URL}images/hero-sofa.jpg`,
      specsFa: ['شوینده آلمانی با pH خنثی و بدون سفیدکننده', 'خشک شدن کنترل‌شده ۴ تا ۶ ساعته', 'بدون جابه‌جایی مبلمان یا چکه‌ریزی روی پارکت'],
      specsEn: ['German pH-neutral non-bleaching solutions', 'Controlled 4–6 hour dry window', 'Zero furniture moving or floor moisture'],
    },
    {
      num: '02',
      key: 'carpet',
      titleFa: 'فرش دستباف، ابریشم و ماشینی در منزل',
      titleEn: 'On-Site Persian Handwoven & Machine Rug Care',
      descFa:
        'پاک‌سازی فرش‌های نفیس دستباف، ابریشم، گل‌ابریشم، گلیم و فرش ماشینی دقیقاً در محل سکونت شما؛ همراه با تست اجباری ثبات رنگ پیش از شروع شستشو.',
      descEn:
        'Eliminate factory transport risks. Every handwoven Persian carpet undergoes a discreet colorfastness test before gentle low-moisture brushing and fringe brightening.',
      img: `${import.meta.env.BASE_URL}images/service-rug.jpg`,
      specsFa: ['تست ثبات رنگ گیاهی پیش از اجرا', 'سفیدسازی و احیای ریشه‌ها در محل', 'تضمین کتبی سلامت چله و تار و پود'],
      specsEn: ['Mandatory pre-wash vegetable dye test', 'On-site fringe brightening & grooming', 'Written warp & fiber integrity guarantee'],
    },
    {
      num: '03',
      key: 'mattress',
      titleFa: 'شستشوی عمقی و بهداشت تشک خوشخواب',
      titleEn: 'Mattress Deep Extraction & Allergen Hygiene',
      descFa:
        'استخراج کامل مایت‌های گردوغبار، آلرژن‌ها، بوی رطوبت و لکه‌های زرد قدیمی از تشک‌های یک‌نفره و دونفره با مواد کاملاً ضدحساسیت.',
      descEn:
        'Removes dust mites, allergens, moisture marks, and odors from single and double mattresses using nursery-safe hypoallergenic extraction.',
      img: `${import.meta.env.BASE_URL}images/service-mattress.jpg`,
      specsFa: ['ایمن برای اتاق کودک و افراد دارای حساسیت', 'پاک‌سازی دوطرفه در کمتر از ۶۰ دقیقه', 'خشک و آماده استفاده تا شب همان روز'],
      specsEn: ['100% safe for nurseries & allergy sufferers', 'Two-sided extraction in under 60 minutes', 'Dry and ready to sleep on by evening'],
    },
  ];

  const b2bSectors = [
    { num: 'I', fa: 'هتل‌ها و مجموعه اقامتگاه‌های لوکس', en: 'Boutique & Five-Star Hotels' },
    { num: 'II', fa: 'تالارهای پذیرایی و سالن‌های مراسم', en: 'Banquet & Event Venues' },
    { num: 'III', fa: 'دفاتر مرکزی، بانک‌ها و اتاق‌های کنفرانس', en: 'Corporate Offices & Boardrooms' },
    { num: 'IV', fa: 'کافه‌رستوران‌ها، سینماها و آمفی‌تئاترها', en: 'Fine Dining, Cafes & Auditoriums' },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-20 px-4 py-12 sm:px-6 lg:py-16">
      {/* Editorial Header */}
      <div className="max-w-3xl space-y-4">
        <Kicker>{lang === 'fa' ? 'فهرست تخصصی خدمات' : 'SERVICE SPECIFICATIONS'}</Kicker>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          {lang === 'fa'
            ? 'مراقبت تخصصی پارچه و فرش در محل، با استاندارد هتلی'
            : 'Hospitality-grade fabric & rug care, performed on-site'}
        </h1>
        <p className="text-sm leading-8 text-[var(--muted-foreground)] sm:text-[15px]">
          {lang === 'fa'
            ? 'از مبلمان لینن ظریف منزلتان تا قراردادهای شبانه هتل‌ها و دفاتر اداری در تهران و کرج؛ هر سرویس با پروتکل اختصاصی و ضمانت ۴۸ ساعته اجرا می‌شود.'
            : 'From residential linen sofas to overnight maintenance contracts for Tehran & Karaj hotels and offices, every assignment follows a strict fiber-safe protocol.'}
        </p>
      </div>

      {/* Editorial Service Chapters */}
      <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
        {chapters.map((ch, idx) => {
          const catItems = services.filter((s) => s.category === ch.key);
          return (
            <section key={ch.key} className="grid gap-10 py-14 lg:grid-cols-12 lg:items-start">
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--card)]">
                  <img
                    src={ch.img}
                    alt={lang === 'fa' ? ch.titleFa : ch.titleEn}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-6 lg:col-span-7">
                <div className="space-y-3">
                  <span className="text-xs font-bold tracking-widest text-[var(--brass)] tabular-nums">
                    {ch.num}
                  </span>
                  <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {lang === 'fa' ? ch.titleFa : ch.titleEn}
                  </h2>
                  <p className="text-xs leading-7 text-[var(--muted-foreground)] sm:text-sm">
                    {lang === 'fa' ? ch.descFa : ch.descEn}
                  </p>
                </div>

                <ul className="grid gap-2 border-y border-[var(--border)] py-4 sm:grid-cols-3">
                  {(lang === 'fa' ? ch.specsFa : ch.specsEn).map((sp) => (
                    <li key={sp} className="text-xs font-medium leading-5 text-[var(--foreground)]">
                      — {sp}
                    </li>
                  ))}
                </ul>

                {/* Hairline Rate Excerpt */}
                <div className="divide-y divide-[var(--border)] rounded-2xl paper-panel">
                  {catItems.slice(0, 4).map((item) => (
                    <div key={item.id} className="flex items-center justify-between px-4 py-3 text-xs">
                      <span className="font-medium">{lang === 'fa' ? item.nameFa : item.nameEn}</span>
                      <span className="shrink-0 font-bold text-[var(--primary)] tabular-nums">
                        {formatCurrency(item.price, lang)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <ButtonLink to="/booking" variant="primary" size="md">
                    <span className="btn-label">
                      {lang === 'fa' ? 'زمان‌بندی و رزرو' : 'Schedule Service'}
                    </span>
                    <DirectionalArrow className="size-3.5" />
                  </ButtonLink>
                  <ButtonLink to="/pricing" variant="outline" size="md">
                    <span className="btn-label">
                      {lang === 'fa' ? 'ماشین‌حساب تعرفه' : 'Tariff Calculator'}
                    </span>
                  </ButtonLink>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Commercial B2B Architectural Spread */}
      <section className="rounded-[24px] bg-[var(--primary)] p-8 text-[var(--primary-foreground)] sm:p-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-75">
              {lang === 'fa' ? 'واحد قراردادهای سازمانی (B2B)' : 'COMMERCIAL & HOSPITALITY B2B'}
            </div>
            <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
              {lang === 'fa'
                ? 'اعزام شبانه چندتیمی برای هتل‌ها، تالارها و دفاتر مرکزی'
                : 'Overnight multi-crew maintenance for hotels, halls & offices'}
            </h2>
            <p className="text-xs leading-7 opacity-85 sm:text-sm">
              {lang === 'fa'
                ? 'اجرای بی‌وقفه در ساعات غیراداری، تخفیف خودکار ۱۵٪ برای موکت بالای ۲۰۰ متر مربع، مدیر پروژه اختصاصی و صدور فاکتور رسمی شرکتی.'
                : 'Zero disruption to your daytime operations, automatic 15% discount on moquette above 200 m², dedicated account manager, and official corporate tax invoicing.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink to="/booking" variant="light" size="md">
                <span className="btn-label">
                  {lang === 'fa' ? 'ثبت سفارش سازمانی' : 'Book Commercial Crew'}
                </span>
                <DirectionalArrow className="size-3.5" />
              </ButtonLink>
              <ButtonLink
                to="/support"
                variant="outline"
                size="md"
                className="!border-white/30 !bg-transparent !text-white hover:!bg-white/10"
              >
                <span className="btn-label">
                  {lang === 'fa' ? 'درخواست پیش‌فاکتور رسمی' : 'Request Formal Quote'}
                </span>
              </ButtonLink>
            </div>
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 sm:grid-cols-2 lg:col-span-6">
            {b2bSectors.map((sec) => (
              <div key={sec.num} className="bg-[var(--primary)] p-6">
                <div className="font-editorial text-base italic opacity-70">{sec.num}</div>
                <div className="mt-2 text-sm font-bold leading-6">
                  {lang === 'fa' ? sec.fa : sec.en}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
