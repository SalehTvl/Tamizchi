import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Check, Menu, Moon, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SupportChatDrawer } from './SupportChatDrawer';
import { BrandMark, ButtonLink } from './ui/Primitives';

export function Layout({ children }: { children: React.ReactNode }) {
  const { lang, toggleLang, theme, toggleTheme, toastMessage } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  const navItems = [
    { to: '/services', fa: 'خدمات', en: 'Services' },
    { to: '/pricing', fa: 'تعرفه‌ها', en: 'Pricing' },
    { to: '/coverage', fa: 'مناطق پوشش', en: 'Coverage' },
    { to: '/projects', fa: 'نمونه‌کارها', en: 'Portfolio' },
    { to: '/blog', fa: 'وبلاگ', en: 'Journal' },
    { to: '/support', fa: 'پشتیبانی', en: 'Support' },
  ];

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--background)] text-[var(--foreground)]">
      {/* Clean Minimal Consumer Header — Pure White, Generous Spacing, Rectangular Orange CTA */}
      <header className="sticky top-0 z-40 border-b border-[var(--nav-edge)] bg-[var(--nav-bg)]">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          {/* Brand Signature */}
          <Link to="/" className="flex shrink-0 items-center gap-2.5 text-[var(--foreground)]">
            <span className="font-display text-[22px] font-extrabold leading-none tracking-tight whitespace-nowrap">
              {lang === 'fa' ? 'تمیزچی' : 'TAMIZCHI'}
            </span>
            <BrandMark className="h-4 w-6 text-[var(--foreground)]" />
          </Link>

          {/* Primary Single-Row Navigation — Airy, Uncluttered, Zero Dividers */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-[14px] whitespace-nowrap transition-colors ${
                    isActive
                      ? 'font-bold text-[var(--foreground)]'
                      : 'font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                  }`
                }
              >
                {lang === 'fa' ? item.fa : item.en}
              </NavLink>
            ))}
          </nav>

          {/* End Actions — Rectangular Signal Orange Primary CTA */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLang}
              title={lang === 'fa' ? 'Switch to English' : 'تغییر به فارسی'}
              className="inline-flex h-9 shrink-0 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--card)] px-2.5 font-mono-tech text-[11px] font-semibold leading-none text-[var(--muted-foreground)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--foreground)] cursor-pointer"
            >
              <span className="btn-label">{lang === 'fa' ? 'EN' : 'FA'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color mode"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--foreground)] cursor-pointer"
            >
              {theme === 'light' ? <Moon className="size-4" /> : <Sun className="size-4" />}
            </button>

            <ButtonLink to="/booking" variant="primary" size="sm" className="hidden sm:inline-flex h-10 px-5 text-[13.5px]">
              <span className="btn-label">{lang === 'fa' ? 'رزرو آنلاین' : 'Book Online'}</span>
            </ButtonLink>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="inline-flex lg:hidden size-9 shrink-0 items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Sheet */}
        {mobileMenuOpen && (
          <div className="border-t border-[var(--border)] bg-[var(--card)] px-4 py-5 lg:hidden">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `inline-flex h-10 items-center rounded-[4px] px-3.5 text-xs font-medium whitespace-nowrap ${
                      isActive
                        ? 'bg-[var(--surface)] text-[var(--foreground)] font-bold'
                        : 'text-[var(--muted-foreground)] hover:bg-[var(--surface)]'
                    }`
                  }
                >
                  <span className="btn-label">{lang === 'fa' ? item.fa : item.en}</span>
                </NavLink>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
              <ButtonLink
                to="/booking"
                variant="primary"
                size="md"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1"
              >
                <span className="btn-label">{lang === 'fa' ? 'رزرو آنلاین' : 'Book Online'}</span>
              </ButtonLink>
              <ButtonLink
                to="/portal"
                variant="outline"
                size="md"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1"
              >
                <span className="btn-label">{lang === 'fa' ? 'پنل مشتری' : 'Client Portal'}</span>
              </ButtonLink>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Confident Pure Black Footer */}
      {!isAdminRoute && (
        <footer className="mt-20 bg-[#000000] text-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              {/* Brand Summary */}
              <div className="space-y-4 lg:col-span-3">
                <div className="flex items-center gap-2.5 text-white">
                  <span className="font-display text-2xl font-extrabold tracking-tight">
                    {lang === 'fa' ? 'تمیزچی' : 'TAMIZCHI'}
                  </span>
                  <BrandMark className="h-4 w-6 text-white" />
                </div>
                <p className="text-xs font-semibold text-neutral-300">
                  {lang === 'fa'
                    ? 'سامانه آنلاین مبل‌شویی، قالیشویی و شست‌وشوی در محل'
                    : 'On-site upholstery, Persian rug & mattress care'}
                </p>
                <p className="text-[11px] leading-6 text-neutral-400">
                  {lang === 'fa'
                    ? 'تمام حقوق مادی و معنوی این وب‌سایت متعلق به تمیزچی است.'
                    : 'All rights reserved © 2026 TamizChi.'}
                </p>
                <div className="pt-2">
                  <a
                    href="tel:+989127953251"
                    dir="ltr"
                    className="inline-block font-mono-tech text-sm font-semibold text-white transition-colors hover:text-[var(--primary)]"
                  >
                    0912 795 3251
                  </a>
                </div>
              </div>

              {/* Link Columns */}
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
                <div>
                  <h3 className="mb-4 text-sm font-bold text-white">
                    {lang === 'fa' ? 'تمیزچی' : 'TamizChi'}
                  </h3>
                  <ul className="space-y-3 text-xs text-neutral-400">
                    <li><Link to="/services" className="transition-colors hover:text-white">{lang === 'fa' ? 'خدمات تخصصی' : 'Services'}</Link></li>
                    <li><Link to="/pricing" className="transition-colors hover:text-white">{lang === 'fa' ? 'تعرفه و محاسبه‌گر' : 'Pricing'}</Link></li>
                    <li><Link to="/projects" className="transition-colors hover:text-white">{lang === 'fa' ? 'نمونه‌کارها' : 'Portfolio'}</Link></li>
                    <li><Link to="/blog" className="transition-colors hover:text-white">{lang === 'fa' ? 'وبلاگ تمیزچی' : 'Journal'}</Link></li>
                    <li><Link to="/support" className="transition-colors hover:text-white">{lang === 'fa' ? 'تماس و پشتیبانی' : 'Support'}</Link></li>
                  </ul>
                </div>

                <div>
                  <h3 className="mb-4 text-sm font-bold text-white">
                    {lang === 'fa' ? 'مشتریان' : 'Clients'}
                  </h3>
                  <ul className="space-y-3 text-xs text-neutral-400">
                    <li><Link to="/booking" className="transition-colors hover:text-white">{lang === 'fa' ? 'رزرو آنلاین خدمات' : 'Book Online'}</Link></li>
                    <li><Link to="/portal" className="transition-colors hover:text-white">{lang === 'fa' ? 'پنل مشتری و پیگیری' : 'Client Portal'}</Link></li>
                    <li><Link to="/coverage" className="transition-colors hover:text-white">{lang === 'fa' ? 'مناطق تهران و کرج' : 'Coverage Zones'}</Link></li>
                    <li><Link to="/reviews" className="transition-colors hover:text-white">{lang === 'fa' ? 'نظرات مشتریان' : 'Client Reviews'}</Link></li>
                  </ul>
                </div>

                <div>
                  <h3 className="mb-4 text-sm font-bold text-white">
                    {lang === 'fa' ? 'کسب‌وکارها' : 'Business'}
                  </h3>
                  <ul className="space-y-3 text-xs text-neutral-400">
                    <li><Link to="/services" className="transition-colors hover:text-white">{lang === 'fa' ? 'قرارداد هتل‌ها و دفاتر' : 'Hotels & Offices'}</Link></li>
                    <li><Link to="/admin" className="transition-colors hover:text-white">{lang === 'fa' ? 'پنل مدیریت کسب‌وکار' : 'Business Panel'}</Link></li>
                    <li><a href="mailto:tamizchi1400@gmail.com" className="transition-colors hover:text-white">tamizchi1400@gmail.com</a></li>
                  </ul>
                </div>
              </div>

              {/* Clean White Trust Guarantee Plaques */}
              <div className="flex items-start gap-3 lg:col-span-3 lg:justify-end">
                <div className="flex h-32 w-28 flex-col items-center justify-center rounded-[8px] bg-white p-3 text-center text-[#111111]">
                  <span className="font-display text-2xl font-extrabold tabular-nums">۴۸</span>
                  <span className="mt-1 text-[11px] font-bold leading-4">
                    {lang === 'fa' ? 'ساعت ضمانت کتبی کیفیت' : 'Hour Re-Clean Guarantee'}
                  </span>
                </div>
                <div className="flex h-32 w-28 flex-col items-center justify-center rounded-[8px] bg-white p-3 text-center text-[#111111]">
                  <span className="font-display text-2xl font-extrabold tabular-nums">۱۰۰٪</span>
                  <span className="mt-1 text-[11px] font-bold leading-4">
                    {lang === 'fa' ? 'پرداخت پس از تأیید رضایت' : 'Pay After Inspection'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </footer>
      )}

      {/* Clean Minimal Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 start-5 z-50 inline-flex items-center gap-2.5 rounded-[4px] bg-[var(--foreground)] px-4 py-2.5 text-xs font-medium text-[var(--background)]">
          <Check className="size-3.5 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {!isAdminRoute && <SupportChatDrawer />}
    </div>
  );
}
