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
      className="bg-[var(--background)] pb-14 pt-6 sm:pb-16 sm:pt-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Atmospheric Framed Hero Banner — Airy, Sunlit, Confident Modern Persian Typography */}
        <div className="relative overflow-hidden rounded-[24px] bg-[#EFECE6]">
          {/* Background Living Room Photography */}
          <img
            src={`${import.meta.env.BASE_URL}images/hero-sofa.jpg`}
            alt={
              lang === 'fa'
                ? 'شست‌وشوی تخصصی مبل در منزل با دستگاه اکسترکشن تمیزچی'
                : 'On-site sofa extraction in a bright sunlit living room by TamizChi'
            }
            className="h-[460px] w-full object-cover object-left sm:h-[510px] lg:h-[550px]"
          />

          {/* Clean Sunlit Paper Readability Fade on Start Side (Zero Purple/Blue Gradient) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                lang === 'fa'
                  ? 'linear-gradient(270deg, rgba(250,249,246,0.96) 0%, rgba(250,249,246,0.86) 38%, rgba(250,249,246,0.18) 68%, rgba(250,249,246,0) 100%)'
                  : 'linear-gradient(90deg, rgba(250,249,246,0.96) 0%, rgba(250,249,246,0.86) 38%, rgba(250,249,246,0.18) 68%, rgba(250,249,246,0) 100%)',
            }}
          />

          {/* Foreground Narrative & Rectangular CTAs */}
          <div className="absolute inset-0 flex items-center">
            <div className="w-full px-7 py-10 sm:px-12 lg:px-16">
              <div className="max-w-xl space-y-6">
                <h1 className="font-display text-[2rem] font-extrabold leading-[1.3] tracking-tight text-[#111111] sm:text-[2.75rem] lg:text-[3.2rem]">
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

                <p className="max-w-md text-[14.5px] leading-8 text-[#3a3a38] sm:text-[15.5px]">
                  {lang === 'fa'
                    ? 'مبل‌شویی، قالیشویی و شست‌وشوی خوشخواب در محل تهران و کرج؛ بدون جابه‌جایی، با تعرفه‌ی شفاف و پرداخت پس از رضایت.'
                    : 'On-site sofa, Persian rug, and mattress care across Tehran & Karaj—zero pickup hassle, upfront rates, and payment only after inspection.'}
                </p>

                {/* Crisp Rectangular Action Buttons (Jet Black Primary + Sharp Black Outline) */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <ButtonLink to="/booking" variant="ink" size="lg">
                    <span className="btn-label">
                      {lang === 'fa' ? 'رزرو آنلاین خدمات' : 'Book On-Site Service'}
                    </span>
                  </ButtonLink>

                  <ButtonLink
                    to="/pricing"
                    variant="outline"
                    size="lg"
                    className="border-[#111111] bg-white/75 text-[#111111] hover:bg-[#111111] hover:text-white"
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
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
          {highlights.map((item) => (
            <div
              key={item.titleEn}
              className="rounded-[10px] bg-[var(--surface)] px-5 py-4"
            >
              <div className="font-display text-[15px] font-extrabold text-[var(--foreground)] tabular-nums sm:text-base">
                {lang === 'fa' ? item.titleFa : item.titleEn}
              </div>
              <div className="mt-1 text-xs text-[var(--muted-foreground)]">
                {lang === 'fa' ? item.subFa : item.subEn}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
