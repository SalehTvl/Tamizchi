import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Sparkles, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { PROJECTS } from '../data/mockData';

export function ProjectsPage() {
  const { lang } = useApp();
  const [filter, setFilter] = useState<'all' | 'residential' | 'commercial'>('all');
  const [sliderPos, setSliderPos] = useState(54);

  usePageSeo({
    titleFa: 'نمونه‌کارها و پروژه‌های شستشوی مبل، فرش و خوشخواب | تمیزچی',
    titleEn: 'Portfolio & Before/After Cleaning Projects | TamizChi',
    descriptionFa:
      'مشاهده نمونه‌کارهای واقعی مبل‌شویی، شستشوی فرش دستباف، خوشخواب و پروژه‌های سازمانی هتل‌ها و دفاتر تهران و کرج.',
    descriptionEn:
      'Explore real residential and commercial upholstery, Persian rug, mattress, and moquette restoration projects across Tehran & Karaj.',
    path: '/projects',
    lang,
  });

  const visible = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.clientType === filter);

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2.5">
          <span className="text-xs font-semibold text-[var(--primary)]">
            {lang === 'fa' ? 'گزارش پروژه‌های اجراشده' : 'COMPLETED PROJECTS & RESULTS'}
          </span>
          <h1 className="text-3xl font-extrabold sm:text-4xl">
            {lang === 'fa' ? 'نمونه‌کارها و مقایسه تعاملی قبل و بعد' : 'Real Results & Interactive Before/After'}
          </h1>
        </div>
        <div className="flex gap-2">
          {[
            { id: 'all' as const, fa: 'همه پروژه‌ها', en: 'All' },
            { id: 'residential' as const, fa: 'منازل مسکونی', en: 'Residential' },
            { id: 'commercial' as const, fa: 'سازمانی و هتل‌ها', en: 'Commercial B2B' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer ${
                filter === f.id
                  ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                  : 'border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)]'
              }`}
            >
              {lang === 'fa' ? f.fa : f.en}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Before / After Slider */}
      <div className="grid items-center gap-8 rounded-3xl p-6 surface-card lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-[var(--accent-foreground)]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {lang === 'fa' ? 'مقایسه زنده قبل و بعد' : 'Interactive Before / After'}
          </span>
          <h2 className="text-xl font-bold">
            {lang === 'fa' ? 'اسلایدر را بکشید و تفاوت شفافیت الیاف را ببینید' : 'Drag to Compare Extraction Clarity'}
          </h2>
          <p className="text-xs leading-6 text-[var(--muted-foreground)]">
            {lang === 'fa'
              ? 'در شستشوی سه‌مرحله‌ای تمیزچی، علاوه بر حذف لکه‌های سطحی، تیرگی عمقی نشیمن و چربی جذب‌شده در تار و پود پارچه به‌طور کامل خارج می‌شود.'
              : 'Our 3-stage extraction lifts both surface stains and deep embedded darkening without dulling linen or velvet fibers.'}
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
            <span>{lang === 'fa' ? 'پس از شستشوی تمیزچی' : 'After TamizChi'}</span>
          </div>
        </div>

        <div className="relative h-72 overflow-hidden rounded-2xl border border-[var(--border)] sm:h-80 lg:col-span-7">
          {/* Clean After Image */}
          <img src="/images/hero-sofa.jpg" alt="After cleaning" className="h-full w-full object-cover" />
          {/* Before Layer (simulated dull/stained overlay clipped) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img
              src="/images/hero-sofa.jpg"
              alt="Before cleaning"
              className="h-full w-full object-cover brightness-75 sepia-[0.35] contrast-90"
            />
          </div>
          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-lg"
            style={{ left: `${sliderPos}%` }}
          />
          <span className="absolute top-3 left-3 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white">
            {lang === 'fa' ? 'قبل از شستشو' : 'Before'}
          </span>
          <span className="absolute top-3 right-3 rounded-full bg-[var(--primary)] px-2.5 py-1 text-[11px] font-semibold text-white">
            {lang === 'fa' ? 'بعد از تمیزچی' : 'After'}
          </span>
        </div>
      </div>

      {/* Project Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((proj) => (
          <div key={proj.id} className="overflow-hidden rounded-3xl surface-card surface-card-hover">
            <img src={proj.image} alt={lang === 'fa' ? proj.titleFa : proj.titleEn} className="h-56 w-full object-cover" />
            <div className="space-y-3 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--muted-foreground)]">
                <span className="inline-flex items-center gap-1 font-semibold text-[var(--primary)]">
                  <MapPin className="h-3.5 w-3.5" />
                  {lang === 'fa' ? proj.locationFa : proj.locationEn}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {lang === 'fa' ? proj.durationFa : proj.durationEn}
                </span>
              </div>
              <h3 className="text-lg font-bold">{lang === 'fa' ? proj.titleFa : proj.titleEn}</h3>
              <p className="text-xs leading-6 text-[var(--muted-foreground)]">
                {lang === 'fa' ? proj.summaryFa : proj.summaryEn}
              </p>
              <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
                <span className="rounded-full bg-[var(--muted)] px-3 py-1 text-[11px] font-medium">
                  {lang === 'fa' ? proj.stainTypeFa : proj.stainTypeEn}
                </span>
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary)] hover:underline"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{lang === 'fa' ? 'رزرو سرویس مشابه' : 'Book Similar'}</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
