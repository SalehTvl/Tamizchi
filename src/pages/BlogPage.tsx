import { useSearchParams, Link } from 'react-router-dom';
import { BookOpen, Clock, Tag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { BLOG_ARTICLES } from '../data/mockData';

export function BlogPage() {
  const { lang } = useApp();
  const [params, setParams] = useSearchParams();
  const activeSlug = params.get('article');
  const activeArticle = BLOG_ARTICLES.find((a) => a.slug === activeSlug) ?? BLOG_ARTICLES[0];

  usePageSeo({
    titleFa: 'مجله تمیزچی | راهنمای تخصصی مبل‌شویی، قالیشویی و نگهداری منزل',
    titleEn: 'TamizChi Fabric Care Guides & Articles (Tehran & Karaj)',
    descriptionFa:
      'مقالات تخصصی نگهداری از مبلمان لینن و مخمل، اصول شستشوی فرش دستباف بدون رنگ‌دهی و بهداشت تشک خوشخواب در تمیزچی.',
    descriptionEn:
      'Expert guides on linen & velvet sofa care, dye-safe Persian handwoven rug cleaning, and mattress sanitization.',
    path: '/blog',
    lang,
  });

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6">
      <div className="max-w-3xl space-y-2.5">
        <span className="text-xs font-semibold text-[var(--primary)]">
          {lang === 'fa' ? 'دانشنامه تخصصی سئو و هوش مصنوعی' : 'EXPERT KNOWLEDGE BASE'}
        </span>
        <h1 className="text-3xl font-extrabold sm:text-4xl">
          {lang === 'fa' ? 'مجله تخصصی مراقبت از مبل، فرش و خانه' : 'TamizChi Care Journal'}
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Featured / Selected Article Reader */}
        <article className="overflow-hidden rounded-3xl surface-card lg:col-span-8">
          <img
            src={activeArticle.image}
            alt={lang === 'fa' ? activeArticle.titleFa : activeArticle.titleEn}
            className="h-64 w-full object-cover sm:h-80"
          />
          <div className="space-y-5 p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--muted-foreground)]">
              <span className="rounded-full bg-[var(--accent)] px-3 py-1 font-semibold text-[var(--accent-foreground)]">
                {lang === 'fa' ? activeArticle.categoryFa : activeArticle.categoryEn}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {lang === 'fa' ? `${activeArticle.readTimeMinutes} دقیقه مطالعه` : `${activeArticle.readTimeMinutes} min read`}
              </span>
              <span>{lang === 'fa' ? activeArticle.dateFa : activeArticle.dateEn}</span>
            </div>

            <h2 className="text-2xl font-extrabold leading-9">
              {lang === 'fa' ? activeArticle.titleFa : activeArticle.titleEn}
            </h2>

            <div className="space-y-4 text-sm leading-8 text-[var(--foreground)]/90">
              {(lang === 'fa' ? activeArticle.contentFa : activeArticle.contentEn).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-5">
              <Tag className="h-3.5 w-3.5 text-[var(--muted-foreground)]" />
              {activeArticle.seoKeywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 text-[11px] text-[var(--muted-foreground)]"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* Article Sidebar */}
        <aside className="space-y-4 lg:col-span-4">
          <h3 className="flex items-center gap-2 text-sm font-bold">
            <BookOpen className="h-4 w-4 text-[var(--primary)]" />
            <span>{lang === 'fa' ? 'سایر راهنماهای تخصصی' : 'More Care Guides'}</span>
          </h3>
          {BLOG_ARTICLES.map((art) => (
            <button
              key={art.id}
              type="button"
              onClick={() => setParams({ article: art.slug })}
              className={`w-full rounded-2xl border p-4 text-start transition cursor-pointer ${
                art.slug === activeArticle.slug
                  ? 'border-[var(--primary)] bg-[var(--accent)]/50'
                  : 'border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)]/50'
              }`}
            >
              <div className="text-[11px] font-semibold text-[var(--primary)]">
                {lang === 'fa' ? art.categoryFa : art.categoryEn}
              </div>
              <div className="mt-1 text-xs font-bold leading-6">
                {lang === 'fa' ? art.titleFa : art.titleEn}
              </div>
              <div className="mt-1 text-[11px] text-[var(--muted-foreground)]">
                {lang === 'fa' ? art.dateFa : art.dateEn}
              </div>
            </button>
          ))}

          <div className="rounded-2xl bg-[var(--primary)] p-5 text-[var(--primary-foreground)]">
            <div className="text-sm font-bold">
              {lang === 'fa' ? 'نیاز به مشاوره تخصصی پارچه دارید؟' : 'Need Fabric Advice?'}
            </div>
            <p className="mt-1.5 text-xs opacity-90">
              {lang === 'fa'
                ? 'پیش از رزرو می‌توانید با کارشناسان تمیزچی مشورت کنید یا آنلاین زمان‌بندی کنید.'
                : 'Consult our fabric specialists or schedule directly online.'}
            </p>
            <Link
              to="/booking"
              className="mt-4 inline-block rounded-full bg-white px-4 py-2 text-xs font-bold text-[#177A71]"
            >
              {lang === 'fa' ? 'رزرو آنلاین' : 'Book Now'}
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
