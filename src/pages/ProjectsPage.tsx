import { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { PROJECTS } from '../data/mockData';
import { ButtonLink, Kicker } from '../components/ui/Primitives';

export function ProjectsPage() {
  const { lang } = useApp();
  const [filter, setFilter] = useState<'all' | 'residential' | 'commercial'>('all');
  const [sliderPos, setSliderPos] = useState(54);
  const DirectionalArrow = lang === 'fa' ? ArrowUpLeft : ArrowUpRight;

  usePageSeo({
    titleFa: 'نمونه‌کارها و آرشیو پروژه‌های شستشوی مبل، فرش و خوشخواب | تمیزچی',
    titleEn: 'Portfolio Lookbook & Before/After Restorations | TamizChi',
    descriptionFa:
      'مشاهده نمونه‌کارهای واقعی مبل‌شویی، شستشوی فرش دستباف، خوشخواب و پروژه‌های سازمانی هتل‌ها و دفاتر تهران و کرج.',
    descriptionEn:
      'Explore residential and commercial upholstery, Persian rug, mattress, and moquette restoration case studies across Tehran & Karaj.',
    path: '/projects',
    lang,
  });

  const visible = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.clientType === filter);

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border)] pb-8">
        <div className="max-w-2xl space-y-3">
          <Kicker>{lang === 'fa' ? 'آرشیو پروژه‌های اجراشده' : 'RESTORATION LOOKBOOK'}</Kicker>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            {lang === 'fa' ? 'نمونه‌کارها و مستندات اجرایی' : 'Selected Case Studies'}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all' as const, fa: 'همه پروژه‌ها', en: 'All Projects' },
            { id: 'residential' as const, fa: 'مسکونی', en: 'Residential' },
            { id: 'commercial' as const, fa: 'هتل و سازمان', en: 'Commercial B2B' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`inline-flex h-9 shrink-0 items-center justify-center rounded-full border px-4 text-xs font-semibold whitespace-nowrap leading-none transition cursor-pointer ${
                filter === f.id
                  ? 'border-transparent bg-[var(--primary)] text-[var(--primary-foreground)]'
                  : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
              }`}
            >
              <span className="btn-label">{lang === 'fa' ? f.fa : f.en}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Comparison Plate */}
      <div className="grid items-center gap-8 rounded-2xl p-6 paper-panel lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--brass)]">
            {lang === 'fa' ? 'مقایسه مستقیم قبل و بعد' : 'FIBER CLARITY INSPECTION'}
          </div>
          <h2 className="text-xl font-bold leading-snug sm:text-2xl">
            {lang === 'fa' ? 'احیای رنگ طبیعی پارچه بدون آسیب به بافت' : 'Restoring natural linen tone without fiber wear'}
          </h2>
          <p className="text-xs leading-7 text-[var(--muted-foreground)]">
            {lang === 'fa'
              ? 'اسلایدر را جابه‌جا کنید تا تفاوت تیرگی جذب‌شده در نشیمن و نتیجه پس از استخراج کم‌رطوبت تمیزچی را ببینید.'
              : 'Slide across the frame to compare embedded cushion darkening against low-moisture vacuum recovery.'}
          </p>
          <input
            type="range"
            min={10}
            max={90}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="w-full accent-[var(--primary)] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] font-semibold text-[var(--muted-foreground)]">
            <span>{lang === 'fa' ? 'قبل از شستشو' : 'Before'}</span>
            <span>{lang === 'fa' ? 'پس از تحویل' : 'After TamizChi'}</span>
          </div>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[var(--border)] lg:col-span-7">
          <img src={`${import.meta.env.BASE_URL}images/hero-sofa.jpg`} alt="After cleaning" className="h-full w-full object-cover" />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img
              src={`${import.meta.env.BASE_URL}images/hero-sofa.jpg`}
              alt="Before cleaning"
              className="h-full w-full object-cover brightness-[0.75] contrast-[0.9] sepia-[0.35]"
            />
          </div>
          <div
            className="pointer-events-none absolute inset-y-0 w-px bg-white"
            style={{ left: `${sliderPos}%` }}
          />
        </div>
      </div>

      {/* Editorial Lookbook Grid */}
      <div className="grid gap-8 md:grid-cols-2">
        {visible.map((proj, idx) => (
          <article key={proj.id} className="group space-y-4">
            <div className="overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--card)]">
              <img
                src={proj.image}
                alt={lang === 'fa' ? proj.titleFa : proj.titleEn}
                className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="space-y-2.5 px-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--muted-foreground)]">
                <span className="font-bold text-[var(--brass)] tabular-nums">
                  0{idx + 1} — {lang === 'fa' ? proj.locationFa : proj.locationEn}
                </span>
                <span>{lang === 'fa' ? proj.durationFa : proj.durationEn}</span>
              </div>
              <h3 className="text-lg font-bold">{lang === 'fa' ? proj.titleFa : proj.titleEn}</h3>
              <p className="text-xs leading-6 text-[var(--muted-foreground)]">
                {lang === 'fa' ? proj.summaryFa : proj.summaryEn}
              </p>
              <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
                <span className="text-[11px] font-medium text-[var(--foreground)]">
                  {lang === 'fa' ? proj.stainTypeFa : proj.stainTypeEn}
                </span>
                <ButtonLink to="/booking" variant="ghost" size="sm">
                  <span className="btn-label">{lang === 'fa' ? 'رزرو مشابه' : 'Book Similar'}</span>
                  <DirectionalArrow className="size-3.5" />
                </ButtonLink>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
