import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpLeft, ArrowUpRight, Check, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SupportChatDrawer } from './SupportChatDrawer';
import { BrandMark, ButtonLink } from './ui/Primitives';

export function Layout({ children }: { children: React.ReactNode }) {
  const { lang, toggleLang, theme, toggleTheme, toastMessage } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  const navItems = [
    { to: '/', fa: 'خانه', en: 'Home' },
    { to: '/services', fa: 'خدمات', en: 'Services' },
    { to: '/pricing', fa: 'تعرفه‌ها', en: 'Pricing' },
    { to: '/coverage', fa: 'مناطق', en: 'Coverage' },
    { to: '/projects', fa: 'نمونه‌کارها', en: 'Portfolio' },
    { to: '/reviews', fa: 'نظرات', en: 'Reviews' },
    { to: '/blog', fa: 'مجله', en: 'Journal' },
    { to: '/support', fa: 'پشتیبانی', en: 'Support' },
  ];

  const DirectionalArrow = lang === 'fa' ? ArrowUpLeft : ArrowUpRight;

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--background)] text-[var(--foreground)]">
      {/* Subtle Architectural Top Utility Ribbon — keeps main header spacious & zero-wrap */}
      <div className="hidden border-b border-[var(--border)] bg-[var(--muted)]/55 md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-[11px] text-[var(--muted-foreground)] sm:px-6">
          <div className="flex items-center gap-3 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--foreground)]">
              <span className="size-1.5 rounded-full bg-[var(--primary)]" />
              {lang === 'fa'
                ? 'اعزام تخصصی در ۲۲ منطقه تهران و کرج'
                : 'On-Site Dispatch Across Tehran & Karaj'}
            </span>
            <span className="opacity-40">|</span>
            <span>
              {lang === 'fa'
                ? 'تسویه پس از تحویل و رضایت کامل • ضمانت ۴۸ ساعته'
                : 'Pay Only After Inspection • 48-Hour Re-Clean Guarantee'}
            </span>
          </div>

          <div className="flex items-center gap-4 whitespace-nowrap">
            <a
              href="tel:+989127953251"
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--foreground)] transition hover:text-[var(--primary)] tabular-nums"
            >
              <Phone className="size-3" />
              <span dir="ltr">0912 795 3251</span>
            </a>
            <span className="opacity-40">|</span>
            <NavLink
              to="/portal"
              className={({ isActive }) =>
                `font-medium transition ${
                  isActive ? 'text-[var(--primary)] font-bold' : 'hover:text-[var(--foreground)]'
                }`
              }
            >
              {lang === 'fa' ? 'پنل مشتری' : 'Client Portal'}
            </NavLink>
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `font-medium transition ${
                  isActive ? 'text-[var(--primary)] font-bold' : 'hover:text-[var(--foreground)]'
                }`
              }
            >
              {lang === 'fa' ? 'پنل صاحب کسب‌وکار' : 'Business Panel'}
            </NavLink>
          </div>
        </div>
      </div>

      {/* Main Sticky Editorial Header */}
      <header className="sticky top-0 z-40 editorial-nav">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand Signature */}
          <Link to="/" className="flex shrink-0 items-center gap-3 text-[var(--foreground)]">
            <BrandMark className="size-8 text-[var(--primary)]" />
            <div className="flex flex-col">
              <span className="text-[17px] font-extrabold leading-none tracking-tight whitespace-nowrap">
                {lang === 'fa' ? 'تمیزچی' : 'TAMIZCHI'}
              </span>
              <span className="mt-1 text-[10px] font-medium leading-none tracking-wide text-[var(--muted-foreground)] whitespace-nowrap">
                {lang === 'fa' ? 'مراقبت تخصصی مبل و فرش' : 'ATELIER OF FABRIC CARE'}
              </span>
            </div>
          </Link>

          {/* Primary Single-Row Navigation — strictly non-wrapping */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `inline-flex h-9 shrink-0 items-center justify-center rounded-full px-3.5 text-[13px] whitespace-nowrap leading-none transition-colors ${
                    isActive
                      ? 'bg-[var(--muted)] text-[var(--foreground)] font-semibold'
                      : 'text-[var(--muted-foreground)] font-medium hover:text-[var(--foreground)] hover:bg-[var(--muted)]/55'
                  }`
                }
              >
                <span className="btn-label">{lang === 'fa' ? item.fa : item.en}</span>
              </NavLink>
            ))}
          </nav>

          {/* Right/End Controls — fixed height h-9/h-10, optical alignment */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              title={lang === 'fa' ? 'Switch to English' : 'تغییر به فارسی'}
              className="inline-flex h-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] px-3 text-xs font-semibold whitespace-nowrap leading-none text-[var(--muted-foreground)] transition hover:border-[var(--foreground)]/35 hover:text-[var(--foreground)] cursor-pointer"
            >
              <span className="btn-label">{lang === 'fa' ? 'EN' : 'فارسی'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color mode"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] transition hover:border-[var(--foreground)]/35 hover:text-[var(--foreground)] cursor-pointer"
            >
              {theme === 'light' ? <Moon className="size-4" /> : <Sun className="size-4" />}
            </button>

            <ButtonLink to="/booking" variant="primary" size="md" className="hidden sm:inline-flex">
              <span className="btn-label">{lang === 'fa' ? 'رزرو آنلاین' : 'Book Online'}</span>
              <DirectionalArrow className="size-3.5" />
            </ButtonLink>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="inline-flex lg:hidden size-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Sheet */}
        {mobileMenuOpen && (
          <div className="border-t border-[var(--border)] bg-[var(--card)] px-4 py-5 lg:hidden">
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `inline-flex h-10 items-center rounded-xl px-3.5 text-xs font-medium whitespace-nowrap ${
                      isActive
                        ? 'bg-[var(--muted)] text-[var(--foreground)] font-semibold'
                        : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)]/50'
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
              <ButtonLink
                to="/admin"
                variant="subtle"
                size="md"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1"
              >
                <span className="btn-label">{lang === 'fa' ? 'پنل مدیریت' : 'Business Panel'}</span>
              </ButtonLink>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Editorial Footer */}
      {!isAdminRoute && (
        <footer className="mt-24 border-t border-[var(--border)] bg-[var(--card)]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-5">
                <div className="flex items-center gap-3">
                  <BrandMark className="size-8 text-[var(--primary)]" />
                  <div>
                    <div className="text-base font-extrabold tracking-tight">
                      {lang === 'fa' ? 'تمیزچی — TamizChi' : 'TamizChi — تمیزچی'}
                    </div>
                    <div className="text-xs text-[var(--muted-foreground)]">
                      {lang === 'fa'
                        ? 'مراقبت تخصصی مبلمان، فرش دستباف و خوشخواب در محل'
                        : 'Architectural-Grade On-Site Upholstery & Rug Care'}
                    </div>
                  </div>
                </div>
                <p className="max-w-md text-xs leading-7 text-[var(--muted-foreground)]">
                  {lang === 'fa'
                    ? 'ارائه‌دهنده خدمات مبل‌شویی کم‌رطوبت، شستشوی فرش دستباف و ماشینی، موکت‌شویی و ضدعفونی خوشخواب در تمام مناطق تهران و کرج برای منازل مسکونی، هتل‌ها، تالارها و دفاتر اداری.'
                    : 'Low-moisture upholstery extraction, dye-safe Persian handwoven rug care, commercial moquette scrubbing, and mattress sanitization across all districts of Tehran and Karaj.'}
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-1 text-xs">
                  <div>
                    <div className="text-[11px] text-[var(--muted-foreground)]">
                      {lang === 'fa' ? 'خط مستقیم پذیرش ۲۴ ساعته' : '24/7 Direct Dispatch'}
                    </div>
                    <a
                      href="tel:+989127953251"
                      dir="ltr"
                      className="mt-0.5 inline-block text-sm font-bold text-[var(--foreground)] hover:text-[var(--primary)] tabular-nums"
                    >
                      0912 795 3251
                    </a>
                  </div>
                  <div className="h-7 w-px bg-[var(--border)]" />
                  <div>
                    <div className="text-[11px] text-[var(--muted-foreground)]">
                      {lang === 'fa' ? 'مکاتبات سازمانی' : 'Corporate Inquiries'}
                    </div>
                    <a
                      href="mailto:tamizchi1400@gmail.com"
                      className="mt-0.5 inline-block text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)]"
                    >
                      tamizchi1400@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
                <div>
                  <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                    {lang === 'fa' ? 'خدمات و تعرفه' : 'Services'}
                  </h3>
                  <ul className="space-y-3 text-xs font-medium">
                    <li><Link to="/services" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'مبل‌شویی و پارچه‌های نفیس' : 'Upholstery & Linen Care'}</Link></li>
                    <li><Link to="/services" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'فرش دستباف و ابریشم' : 'Handwoven Persian Rugs'}</Link></li>
                    <li><Link to="/services" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'قراردادهای سازمانی و هتل‌ها' : 'Hospitality & Office B2B'}</Link></li>
                    <li><Link to="/pricing" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'لیست قیمت و محاسبه‌گر' : 'Rate Card & Calculator'}</Link></li>
                    <li><Link to="/coverage" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'مناطق پوشش تهران و کرج' : 'Tehran & Karaj Districts'}</Link></li>
                  </ul>
                </div>

                <div>
                  <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                    {lang === 'fa' ? 'پورتال‌های سامانه' : 'Workspaces'}
                  </h3>
                  <ul className="space-y-3 text-xs font-medium">
                    <li><Link to="/booking" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'زمان‌بندی و رزرو آنلاین' : 'Online Scheduling'}</Link></li>
                    <li><Link to="/portal" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'پنل مشتری و تغییر نوبت' : 'Client Portal'}</Link></li>
                    <li><Link to="/admin" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'پنل صاحب کسب‌وکار' : 'Business Owner Panel'}</Link></li>
                    <li><Link to="/support" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'پیگیری سفارش و ضمانت ۴۸ ساعته' : 'Order Tracker & Warranty'}</Link></li>
                    <li><Link to="/reviews" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'نظرات و ثبت بازخورد' : 'Verified Client Reviews'}</Link></li>
                  </ul>
                </div>

                <div>
                  <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                    {lang === 'fa' ? 'دانشنامه و نمایه AI' : 'Journal & Discovery'}
                  </h3>
                  <ul className="space-y-3 text-xs font-medium">
                    <li><Link to="/projects" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'آرشیو نمونه‌کارها' : 'Project Lookbook'}</Link></li>
                    <li><Link to="/blog" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'مجله مراقبت از پارچه' : 'Fabric Care Journal'}</Link></li>
                    <li><a href="/llms.txt" target="_blank" rel="noreferrer" className="text-[var(--muted-foreground)] hover:text-[var(--primary)]">llms.txt (AI Index)</a></li>
                    <li><a href="/llms-full.txt" target="_blank" rel="noreferrer" className="text-[var(--muted-foreground)] hover:text-[var(--primary)]">llms-full.txt</a></li>
                    <li><a href="/sitemap.xml" target="_blank" rel="noreferrer" className="text-[var(--muted-foreground)] hover:text-[var(--primary)]">sitemap.xml</a></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] pt-6 text-[11px] text-[var(--muted-foreground)] sm:flex-row">
              <span>
                © 2026 TamizChi (تمیزچی). {lang === 'fa' ? 'تمامی حقوق محفوظ است.' : 'All rights reserved.'}
              </span>
              <span>
                {lang === 'fa'
                  ? 'استاندارد شستشوی کم‌رطوبت در محل • تهران و البرز'
                  : 'Low-Moisture On-Site Extraction • Tehran & Alborz'}
              </span>
            </div>
          </div>
        </footer>
      )}

      {/* Clean Minimal Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 start-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[var(--foreground)] px-4 py-2.5 text-xs font-medium text-[var(--background)] shadow-xl">
          <Check className="size-3.5 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {!isAdminRoute && <SupportChatDrawer />}
    </div>
  );
}
