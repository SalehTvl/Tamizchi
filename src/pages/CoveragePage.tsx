import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Search, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { COVERAGE_ZONES } from '../data/mockData';
import { formatNumber } from '../utils/format';

export function CoveragePage() {
  const { lang } = useApp();
  const [query, setQuery] = useState('');

  usePageSeo({
    titleFa: 'مناطق تحت پوشش مبل‌شویی و قالیشویی در تهران و کرج | تمیزچی',
    titleEn: 'Tehran & Karaj Service Coverage Areas | TamizChi',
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
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl space-y-2.5">
          <span className="text-xs font-semibold text-[var(--primary)]">
            {lang === 'fa' ? 'اعزام سریع در استان تهران و البرز' : 'TEHRAN & KARAJ DISPATCH NETWORK'}
          </span>
          <h1 className="text-3xl font-extrabold sm:text-4xl">
            {lang === 'fa' ? 'مناطق تحت پوشش تمیزچی' : 'Areas We Serve Across Tehran & Karaj'}
          </h1>
          <p className="text-sm leading-7 text-[var(--muted-foreground)]">
            {lang === 'fa'
              ? 'نام محله خود را جستجو کنید تا نزدیک‌ترین تیم فعال و زمان تقریبی رسیدن متخصص را ببینید.'
              : 'Search your neighborhood to see resident team availability and estimated dispatch time.'}
          </p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'fa' ? 'جستجوی محله (مثلاً: پونک، مهرشهر، نیاوران)...' : 'Search district (e.g. Niavaran, Karaj)...'}
            className="w-full rounded-full border border-[var(--border)] bg-[var(--card)] py-2.5 ps-10 pe-4 text-xs outline-none focus:border-[var(--primary)]"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((zone) => (
          <div key={zone.id} className="flex flex-col justify-between space-y-5 rounded-3xl p-6 surface-card">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-foreground)]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold">{lang === 'fa' ? zone.regionFa : zone.regionEn}</h2>
                    <div className="flex items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
                      <Users className="h-3 w-3" />
                      <span>
                        {lang === 'fa'
                          ? `${formatNumber(zone.activeTeams, 'fa')} تیم فعال مستقر`
                          : `${zone.activeTeams} active local teams`}
                      </span>
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--success-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--success-ink)]">
                  <Clock className="h-3 w-3" />
                  {zone.etaMinutes}
                </span>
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

            <div className="space-y-3 border-t border-[var(--border)] pt-4">
              <p className="text-[11px] text-[var(--muted-foreground)]">
                {lang === 'fa' ? zone.dispatchFeeNoteFa : zone.dispatchFeeNoteEn}
              </p>
              <Link
                to="/booking"
                className="inline-flex w-full items-center justify-center rounded-full bg-[var(--primary)] py-2 text-xs font-semibold text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)]"
              >
                {lang === 'fa' ? `رزرو تیم در ${zone.regionFa}` : `Book in ${zone.regionEn}`}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
