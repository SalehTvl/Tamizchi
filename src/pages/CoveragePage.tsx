import { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { COVERAGE_ZONES } from '../data/mockData';
import { formatNumber } from '../utils/format';
import { ButtonLink, Kicker } from '../components/ui/Primitives';

const ETA_EN: Record<string, string> = {
  'north-tehran': '45–60 min',
  'west-tehran': '45–75 min',
  'center-tehran': '40–60 min',
  'east-tehran': '50–80 min',
  'south-tehran': '60–90 min',
  karaj: '50–75 min',
};

export function CoveragePage() {
  const { lang } = useApp();
  const [query, setQuery] = useState('');
  const DirectionalArrow = lang === 'fa' ? ArrowUpLeft : ArrowUpRight;

  usePageSeo({
    titleFa: 'مناطق تحت پوشش مبل‌شویی و قالیشویی در تهران و کرج | تمیزچی',
    titleEn: 'Tehran & Karaj Service Coverage Directory | TamizChi',
    descriptionFa:
      'پوشش کامل ۲۲ منطقه تهران (زعفرانیه، نیاوران، شهرک غرب، پونک، تهرانپارس، نارمک، چیتگر، پردیس) و تمام مناطق کرج (عظیمیه، مهرشهر، گوهردشت) با اعزام سریع.',
    descriptionEn:
      'Full coverage across all 22 Tehran districts (Zafaraniyeh, Niavaran, Shahrak-e Gharb, Punak, Tehranpars, Chitgar) and all of Karaj with resident teams.',
    path: '/coverage',
    lang,
  });

  const q = query.trim().toLowerCase();
  const filtered = COVERAGE_ZONES.filter(
    (z) =>
      !q ||
      z.regionFa.toLowerCase().includes(q) ||
      z.regionEn.toLowerCase().includes(q) ||
      z.neighborhoodsFa.some((n) => n.toLowerCase().includes(q)) ||
      z.neighborhoodsEn.some((n) => n.toLowerCase().includes(q))
  );

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border)] pb-8">
        <div className="max-w-2xl space-y-3">
          <Kicker>{lang === 'fa' ? 'ناوگان مقیم تهران و البرز' : 'TEHRAN & KARAJ DISPATCH'}</Kicker>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            {lang === 'fa' ? 'مناطق تحت پوشش و زمان اعزام' : 'Resident Teams Across Tehran & Karaj'}
          </h1>
          <p className="text-sm leading-7 text-[var(--muted-foreground)]">
            {lang === 'fa'
              ? 'نام محله خود را جستجو کنید تا تعداد تیم‌های مقیم و زمان رسیدن متخصص را مشاهده فرمایید.'
              : 'Filter by neighborhood to inspect resident crew count and standard arrival windows.'}
          </p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 size-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'fa' ? 'جستجوی محله (نیاوران، پونک، مهرشهر...)' : 'Search neighborhood (Niavaran, Karaj...)'}
            className="h-10 w-full rounded-full border border-[var(--border)] bg-[var(--card)] ps-10 pe-4 text-xs outline-none focus:border-[var(--primary)]"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((zone, idx) => (
          <div key={zone.id} className="flex flex-col justify-between space-y-6 rounded-2xl p-6 paper-panel">
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-3 border-b border-[var(--border)] pb-3">
                <div>
                  <span className="text-[11px] font-bold tracking-widest text-[var(--brass)] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h2 className="mt-1 text-lg font-bold">{lang === 'fa' ? zone.regionFa : zone.regionEn}</h2>
                </div>
                <span className="rounded-full bg-[var(--muted)] px-3 py-1 text-[11px] font-semibold tabular-nums">
                  {lang === 'fa' ? zone.etaMinutes : ETA_EN[zone.id] ?? '45–60 min'}
                </span>
              </div>

              <div className="text-xs text-[var(--muted-foreground)]">
                {lang === 'fa'
                  ? `${formatNumber(zone.activeTeams, 'fa')} تیم متخصص مقیم در منطقه`
                  : `${zone.activeTeams} resident specialist crews`}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(lang === 'fa' ? zone.neighborhoodsFa : zone.neighborhoodsEn).map((n) => (
                  <span
                    key={n}
                    className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 text-[11px] font-medium"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4 border-t border-[var(--border)] pt-4">
              <p className="text-[11px] leading-5 text-[var(--muted-foreground)]">
                {lang === 'fa' ? zone.dispatchFeeNoteFa : zone.dispatchFeeNoteEn}
              </p>
              <ButtonLink to="/booking" variant="outline" size="sm" className="w-full">
                <span className="btn-label">
                  {lang === 'fa' ? `رزرو نوبت در ${zone.regionFa}` : `Schedule in ${zone.regionEn}`}
                </span>
                <DirectionalArrow className="size-3.5" />
              </ButtonLink>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
