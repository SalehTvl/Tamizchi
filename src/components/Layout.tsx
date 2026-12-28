import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  CalendarCheck,
  Globe,
  LayoutDashboard,
  Menu,
  Moon,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  UserCircle2,
  X,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SupportChatDrawer } from './SupportChatDrawer';

export function Layout({ children }: { children: React.ReactNode }) {
  const { lang, toggleLang, theme, toggleTheme, toastMessage } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  const navItems = [
    { to: '/', fa: 'خانه', en: 'Home' },
    { to: '/services', fa: 'خدمات و سازمانی', en: 'Services & B2B' },
    { to: '/pricing', fa: 'لیست قیمت', en: 'Pricing' },
    { to: '/coverage', fa: 'مناطق پوشش', en: 'Coverage' },
    { to: '/projects', fa: 'نمونه‌کارها', en: 'Projects' },
    { to: '/reviews', fa: 'نظرات و بازخورد', en: 'Reviews' },
    { to: '/blog', fa: 'مجله', en: 'Guides' },
    { to: '/support', fa: 'پشتیبانی و پیگیری', en: 'Support' },
  ];

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--background)] text-[var(--foreground)]">
      {/* Top Floating Glass Navigation */}
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 glass-nav">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <div className="text-base font-bold tracking-tight">
                {lang === 'fa' ? 'تمیزچی' : 'TamizChi'}
              </div>
              <div className="text-[10px] font-medium text-[var(--muted-foreground)]">
                {lang === 'fa' ? 'مبل‌شویی و قالیشویی در محل' : 'On-Site Upholstery & Rug Care'}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    isActive
                      ? 'bg-[var(--accent)] text-[var(--accent-foreground)] font-semibold'
                      : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]'
                  }`
                }
              >
                {lang === 'fa' ? item.fa : item.en}
              </NavLink>
            ))}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <NavLink
              to="/portal"
              className={({ isActive }) =>
                `hidden md:inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? 'border-[var(--primary)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                    : 'border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--muted)]'
                }`
              }
            >
              <UserCircle2 className="h-3.5 w-3.5" />
              <span>{lang === 'fa' ? 'پنل مشتری' : 'Client Portal'}</span>
            </NavLink>

            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `hidden md:inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]'
                    : 'border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--muted)]'
                }`
              }
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>{lang === 'fa' ? 'پنل مدیریت' : 'Business Panel'}</span>
            </NavLink>

            <button
              type="button"
              onClick={toggleLang}
              title={lang === 'fa' ? 'Switch to English' : 'تغییر به فارسی'}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--card)] px-2.5 text-xs font-medium text-[var(--muted-foreground)] transition hover:text-[var(--foreground)] cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang === 'fa' ? 'EN' : 'فا'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] transition hover:text-[var(--foreground)] cursor-pointer"
            >
              {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </button>

            <Link
              to="/booking"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--primary)] px-3.5 py-2 text-xs font-semibold text-[var(--primary-foreground)] shadow-sm transition hover:bg-[var(--primary-hover)]"
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>{lang === 'fa' ? 'رزرو آنلاین' : 'Book Now'}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menu"
              className="inline-flex xl:hidden h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileMenuOpen && (
          <div className="mx-auto mt-2 max-w-7xl rounded-2xl p-4 glass-nav xl:hidden">
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2 text-xs font-medium ${
                      isActive
                        ? 'bg-[var(--accent)] text-[var(--accent-foreground)] font-semibold'
                        : 'text-[var(--foreground)] hover:bg-[var(--muted)]'
                    }`
                  }
                >
                  {lang === 'fa' ? item.fa : item.en}
                </NavLink>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2 border-t border-[var(--border)] pt-3">
              <Link
                to="/portal"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs font-medium"
              >
                <UserCircle2 className="h-3.5 w-3.5" />
                {lang === 'fa' ? 'پنل مشتری' : 'Client Portal'}
              </Link>
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-[var(--accent-foreground)]"
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                {lang === 'fa' ? 'پنل مدیریت کسب‌وکار' : 'Business Panel'}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer (hidden on Admin panel for cleaner workspace feel) */}
      {!isAdminRoute && (
        <footer className="mt-20 border-t border-[var(--border)] bg-[var(--card)]">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)]">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-base font-bold">
                    {lang === 'fa' ? 'تمیزچی | TamizChi' : 'TamizChi | تمیزچی'}
                  </div>
                  <div className="text-xs text-[var(--muted-foreground)]">
                    {lang === 'fa' ? 'استاندارد نوین شستشو در محل' : 'Modern On-Site Fabric Care'}
                  </div>
                </div>
              </div>
              <p className="text-xs leading-6 text-[var(--muted-foreground)]">
                {lang === 'fa'
                  ? 'ارائه‌دهنده تخصصی مبل‌شویی، قالیشویی ماشینی و دستباف، موکت‌شویی و شستشوی خوشخواب در محل در تمام مناطق تهران و کرج برای منازل، هتل‌ها، تالارها و ادارات.'
                  : 'Specialized on-site sofa, handwoven & machine-made Persian rug, moquette, and mattress cleaning across Tehran and Karaj for homes, hotels, and corporate venues.'}
              </p>
              <div className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-[var(--accent-foreground)]">
                <ShieldCheck className="h-3.5 w-3.5" />
                {lang === 'fa' ? 'پرداخت پس از رضایت + ضمانت ۴۸ ساعته' : 'Pay After Satisfaction + 48h Warranty'}
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold">
                {lang === 'fa' ? 'دسترسی سریع' : 'Quick Links'}
              </h3>
              <ul className="space-y-2.5 text-xs text-[var(--muted-foreground)]">
                <li><Link to="/services" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'خدمات خانگی و سازمانی' : 'Residential & B2B Services'}</Link></li>
                <li><Link to="/pricing" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'لیست قیمت شفاف و محاسبه‌گر' : 'Transparent Pricing & Calculator'}</Link></li>
                <li><Link to="/booking" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'رزرو آنلاین و زمان‌بندی' : 'Online Scheduling & Booking'}</Link></li>
                <li><Link to="/coverage" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'مناطق تحت پوشش تهران و کرج' : 'Tehran & Karaj Coverage'}</Link></li>
                <li><Link to="/reviews" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'نظرات مشتریان و ثبت بازخورد' : 'Verified Reviews & Feedback'}</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold">
                {lang === 'fa' ? 'پورتال‌ها و سئو هوشمند' : 'Portals & AI Discovery'}
              </h3>
              <ul className="space-y-2.5 text-xs text-[var(--muted-foreground)]">
                <li><Link to="/portal" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'پنل مشتری و پیگیری سفارش' : 'Customer Portal & Orders'}</Link></li>
                <li><Link to="/admin" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'پنل مدیریت و صاحب کسب‌وکار' : 'Admin & Owner Dashboard'}</Link></li>
                <li><Link to="/support" className="hover:text-[var(--primary)]">{lang === 'fa' ? 'مرکز پشتیبانی و ضمانت ۴۸ ساعته' : 'Support Center & 48h Warranty'}</Link></li>
                <li><a href="/llms.txt" target="_blank" rel="noreferrer" className="hover:text-[var(--primary)]">llms.txt (ChatGPT / Gemini Index)</a></li>
                <li><a href="/sitemap.xml" target="_blank" rel="noreferrer" className="hover:text-[var(--primary)]">sitemap.xml (Bilingual SEO)</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold">
                {lang === 'fa' ? 'تماس و اعزام شبانه‌روزی' : '24/7 Dispatch & Contact'}
              </h3>
              <a
                href="tel:+989127953251"
                className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-sm font-bold tabular-nums hover:border-[var(--primary)]"
              >
                <Phone className="h-4 w-4 text-[var(--primary)]" />
                <span>09127953251</span>
              </a>
              <p className="text-xs text-[var(--muted-foreground)]">
                {lang === 'fa'
                  ? 'ایمیل: tamizchi1400@gmail.com • همه‌روزه حتی روزهای تعطیل'
                  : 'Email: tamizchi1400@gmail.com • Open 7 days including holidays'}
              </p>
              <p className="text-[11px] text-[var(--muted-foreground)]">
                {lang === 'fa'
                  ? 'پوشش کامل استان تهران (۲۲ منطقه، چیتگر، پردیس) و کرج'
                  : 'Covering all 22 districts of Tehran, Pardis, and Karaj'}
              </p>
            </div>
          </div>
          <div className="border-t border-[var(--border)] py-4 text-center text-xs text-[var(--muted-foreground)]">
            © 2026 TamizChi (تمیزچی) — {lang === 'fa' ? 'تمامی حقوق محفوظ است.' : 'All rights reserved.'}
          </div>
        </footer>
      )}

      {/* Global Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 start-5 z-50 flex items-center gap-2 rounded-2xl bg-[var(--foreground)] px-4 py-3 text-xs font-medium text-[var(--background)] shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Live Support Drawer (customer-facing pages only) */}
      {!isAdminRoute && <SupportChatDrawer />}
    </div>
  );
}
