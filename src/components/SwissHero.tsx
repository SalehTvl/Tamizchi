import { formatCurrency } from '../utils/format';
import { ButtonLink } from './ui/Primitives';

interface SwissHeroProps {
  lang: 'fa' | 'en';
  sofaPrice: number;
  mattressSinglePrice: number;
  avgRating: number;
}

export function SwissHero({
  lang,
  sofaPrice,
}: SwissHeroProps) {
  const highlights = [
    {
      titleFa: `از ${formatCurrency(sofaPrice, 'fa')}`,
      titleEn: `From ${formatCurrency(sofaPrice, 'en')}`,
      subFa: 'تعرفه شفاف هر نشیمن مبل',
      subEn: 'Upfront per-seat rate',
    },
    {
      titleFa: '۴ تا ۸ ساعت',
      titleEn: '4–8 Hours',
      subFa: 'خشک شدن کامل بدون رطوبت',
      subEn: 'Fast low-moisture drying',
    },
    {
      titleFa: 'پرداخت در پایان',
      titleEn: 'Pay After Work',
      subFa: 'تسویه پس از تأیید رضایت شما',
      subEn: 'Zero prepayment required',
    },
    {
      titleFa: 'ضمانت ۴۸ ساعته',
      titleEn: '48-Hour SLA',
      subFa: 'شست‌وشوی مجدد رایگان',
      subEn: 'Free re-clean warranty',
    },
  ];

  return (
    <section
      aria-label={lang === 'fa' ? 'معرفی تمیزچی' : 'TamizChi Hero'}
      className="bg-[var(--background)] pb-10 pt-4 sm:pb-14 sm:pt-6 lg:pb-16 lg:pt-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Responsive Framed Hero: Stacked Crisp Card on Mobile (< md), Atmospheric Full-Bleed Canvas on Tablet & Desktop (md+) */}
        <div className="relative overflow-hidden rounded-[18px] bg-[#F5F4F0] sm:rounded-[24px]">
          {/* Photo Layer: Inline Top Plate on Mobile, Full-Bleed Background on md+ */}
          <img
            src={`${import.meta.env.BASE_URL}images/hero-sofa.jpg`}
            alt={
              lang === 'fa'
                ? 'شست‌وشوی تخصصی مبل در منزل با دستگاه اکسترکشن تمیزچی'
                : 'On-site sofa extraction in a bright sunlit living room by TamizChi'
            }
            className="aspect-[16/10] w-full object-cover object-left md:aspect-auto md:h-[470px] lg:h-[550px]"
          />

          {/* Sunlit Paper Readability Fade — Tablet & Desktop Only (Mobile uses clean stacked panel below image) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden md:block"
            style={{
              background:
                lang === 'fa'
                  ? 'linear-gradient(270deg, rgba(250,249,246,0.96) 0%, rgba(250,249,246,0.88) 42%, rgba(250,249,246,0.2) 72%, rgba(250,249,246,0) 100%)'
                  : 'linear-gradient(90deg, rgba(250,249,246,0.96) 0%, rgba(250,249,246,0.88) 42%, rgba(250,249,246,0.2) 72%, rgba(250,249,246,0) 100%)',
            }}
          />

          {/* Narrative & Rectangular CTAs */}
          <div className="md:absolute md:inset-0 md:flex md:items-center">
            <div className="w-full px-5 py-7 sm:px-8 sm:py-9 md:px-12 lg:px-16">
              <div className="max-w-xl space-y-4 sm:space-y-5 lg:space-y-6">
                <h1 className="font-display text-[1.8rem] font-extrabold leading-[1.3] tracking-tight text-[#111111] sm:text-[2.35rem] md:text-[2.65rem] lg:text-[3.2rem]">
                  {lang === 'fa' ? (
                    <>
                      با تمیزچی،
                      <br />
                      خانه‌ات دوباره نفس می‌کشد.
                    </>
                  ) : (
                    <>
                      With TamizChi,
                      <br />
                      your home breathes again.
                    </>
                  )}
                </h1>

                <p className="max-w-md text-[13.5px] leading-7 text-[#3a3a38] sm:text-[15px] sm:leading-8">
                  {lang === 'fa'
                    ? 'مبل‌شویی، قالیشویی و شست‌وشوی خوشخواب در محل تهران و کرج؛ بدون جابه‌جایی، با تعرفه‌ی شفاف و پرداخت پس از رضایت.'
                    : 'On-site sofa, Persian rug, and mattress care across Tehran & Karaj—zero pickup hassle, upfront rates, and payment only after inspection.'}
                </p>

                {/* Crisp Rectangular Action Buttons — Full-Width Side-by-Side on Mobile, Natural Width on sm+ */}
                <div className="grid grid-cols-1 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5 sm:pt-2">
                  <ButtonLink to="/booking" variant="ink" size="lg" className="w-full sm:w-auto">
                    <span className="btn-label">
                      {lang === 'fa' ? 'رزرو آنلاین خدمات' : 'Book On-Site Service'}
                    </span>
                  </ButtonLink>

                  <ButtonLink
                    to="/pricing"
                    variant="outline"
                    size="lg"
                    className="w-full border-[#111111] bg-white/85 text-[#111111] hover:bg-[#111111] hover:text-white sm:w-auto"
                  >
                    <span className="btn-label">
                      {lang === 'fa' ? 'مشاهده تعرفه‌ها' : 'View Rate Card'}
                    </span>
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Airy Key Guarantees Strip Below Hero */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-4 lg:grid-cols-4 lg:gap-6">
          {highlights.map((item) => (
            <div
              key={item.titleEn}
              className="rounded-[10px] bg-[var(--surface)] px-4 py-3.5 sm:px-5 sm:py-4"
            >
              <div className="font-display text-[13.5px] font-extrabold text-[var(--foreground)] tabular-nums sm:text-base">
                {lang === 'fa' ? item.titleFa : item.titleEn}
              </div>
              <div className="mt-1 text-[11px] leading-5 text-[var(--muted-foreground)] sm:text-xs">
                {lang === 'fa' ? item.subFa : item.subEn}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
