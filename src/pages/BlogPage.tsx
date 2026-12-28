import { useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { BLOG_ARTICLES } from '../data/mockData';
import { ButtonLink, Kicker } from '../components/ui/Primitives';

export function BlogPage() {
  const { lang } = useApp();
  const [params, setParams] = useSearchParams();
  const activeSlug = params.get('article');
  const activeArticle = BLOG_ARTICLES.find((a) => a.slug === activeSlug) ?? BLOG_ARTICLES[0];

  usePageSeo({
    titleFa: 'مجله تمیزچی | یادداشت‌های تخصصی مراقبت از مبل، فرش دستباف و خوشخواب',
    titleEn: 'TamizChi Fabric Care Journal (Tehran & Karaj)',
    descriptionFa:
      'مقالات تخصصی نگهداری از مبلمان لینن و مخمل، اصول شستشوی فرش دستباف بدون رنگ‌دهی و بهداشت تشک خوشخواب در تمیزچی.',
    descriptionEn:
      'Editorial guides on linen & velvet sofa care, dye-safe Persian handwoven rug cleaning, and mattress sanitization.',
    path: '/blog',
    lang,
  });

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:py-16">
      <div className="max-w-3xl space-y-3 border-b border-[var(--border)] pb-8">
        <Kicker>{lang === 'fa' ? 'نشریه تخصصی نگهداری پارچه' : 'THE FABRIC CARE JOURNAL'}</Kicker>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          {lang === 'fa' ? 'مجله مراقبت از مبل، فرش و خانه' : 'Editorial Notes on Textile Care'}
        </h1>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-12">
        <article className="overflow-hidden rounded-2xl paper-panel lg:col-span-8">
          <img
            src={activeArticle.image}
            alt={lang === 'fa' ? activeArticle.titleFa : activeArticle.titleEn}
            className="aspect-[16/9] w-full object-cover"
          />
          <div className="space-y-5 p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--brass)] font-semibold">
              <span>{lang === 'fa' ? activeArticle.categoryFa : activeArticle.categoryEn}</span>
              <span>•</span>
              <span>{lang === 'fa' ? `${activeArticle.readTimeMinutes} دقیقه مطالعه` : `${activeArticle.readTimeMinutes} min read`}</span>
              <span>•</span>
              <span>{lang === 'fa' ? activeArticle.dateFa : activeArticle.dateEn}</span>
            </div>

            <h2 className="text-2xl font-extrabold leading-9 sm:text-3xl">
              {lang === 'fa' ? activeArticle.titleFa : activeArticle.titleEn}
            </h2>

            <div className="space-y-5 text-sm leading-8 text-[var(--foreground)]/90">
              {(lang === 'fa' ? activeArticle.contentFa : activeArticle.contentEn).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 border-t border-[var(--border)] pt-5">
              {activeArticle.seoKeywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 text-[11px] text-[var(--muted-foreground)]"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </article>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
          <div className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
            {lang === 'fa' ? 'فهرست یادداشت‌ها' : 'Journal Index'}
          </div>
          <div className="divide-y divide-[var(--border)] rounded-2xl paper-panel">
            {BLOG_ARTICLES.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => setParams({ article: art.slug })}
                className={`w-full p-4 text-start transition cursor-pointer ${
                  art.slug === activeArticle.slug ? 'bg-[var(--accent)]/50' : 'hover:bg-[var(--muted)]/50'
                }`}
              >
                <div className="text-[11px] font-semibold text-[var(--brass)]">
                  {lang === 'fa' ? art.categoryFa : art.categoryEn}
                </div>
                <div className="mt-1 text-xs font-bold leading-6">
                  {lang === 'fa' ? art.titleFa : art.titleEn}
                </div>
              </button>
            ))}
          </div>

          <div className="space-y-3 rounded-2xl bg-[var(--primary)] p-6 text-[var(--primary-foreground)]">
            <div className="text-sm font-bold">
              {lang === 'fa' ? 'مشاوره پیش از شستشوی پارچه حساس' : 'Delicate Fabric Consultation'}
            </div>
            <p className="text-xs leading-6 opacity-85">
              {lang === 'fa'
                ? 'برای فرش‌های ابریشم یا پارچه‌های لینن دست‌بافت، پیش از رزرو آنلاین با کارشناسان ما مشورت کنید.'
                : 'Unsure about an antique silk rug or bouclé sofa? Schedule an assessment online.'}
            </p>
            <ButtonLink to="/booking" variant="light" size="sm">
              <span className="btn-label">{lang === 'fa' ? 'رزرو آنلاین' : 'Schedule Now'}</span>
            </ButtonLink>
          </div>
        </aside>
      </div>
    </div>
  );
}
