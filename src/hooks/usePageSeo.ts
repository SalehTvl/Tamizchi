import { useEffect } from 'react';
import type { Lang } from '../types';

interface PageSeoOptions {
  titleFa: string;
  titleEn: string;
  descriptionFa: string;
  descriptionEn: string;
  path: string;
  lang: Lang;
}

export function usePageSeo({
  titleFa,
  titleEn,
  descriptionFa,
  descriptionEn,
  path,
  lang,
}: PageSeoOptions) {
  useEffect(() => {
    const title = lang === 'fa' ? titleFa : titleEn;
    const description = lang === 'fa' ? descriptionFa : descriptionEn;

    document.title = title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `https://tamizchi.com${path}`);
    }

    // Inject dynamic BreadcrumbList JSON-LD for Google & AI Search
    const scriptId = 'tamizchi-breadcrumb-ld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const items = [
      {
        '@type': 'ListItem',
        position: 1,
        name: lang === 'fa' ? 'تمیزچی' : 'TamizChi',
        item: 'https://tamizchi.com/',
      },
    ];
    if (path !== '/') {
      items.push({
        '@type': 'ListItem',
        position: 2,
        name: title.split('|')[0].trim(),
        item: `https://tamizchi.com${path}`,
      });
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items,
    });
  }, [titleFa, titleEn, descriptionFa, descriptionEn, path, lang]);
}
