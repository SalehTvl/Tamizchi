import { useApp } from '../context/AppContext';
import type { BookingStatus, TicketStatus } from '../types';

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const { lang } = useApp();
  const map: Record<BookingStatus, { fa: string; en: string; style: string }> = {
    pending: {
      fa: 'در انتظار تأیید',
      en: 'Pending',
      style: 'bg-[var(--warning-soft)] text-[var(--warning-ink)]',
    },
    confirmed: {
      fa: 'تأیید شده',
      en: 'Confirmed',
      style: 'bg-[var(--info-soft)] text-[var(--info-ink)]',
    },
    dispatched: {
      fa: 'متخصص در مسیر',
      en: 'En Route',
      style: 'bg-[var(--accent)] text-[var(--accent-foreground)]',
    },
    in_progress: {
      fa: 'در حال اجرا',
      en: 'In Progress',
      style: 'bg-[var(--accent)] text-[var(--accent-foreground)] border border-[var(--primary)]/25',
    },
    completed: {
      fa: 'تحویل شده',
      en: 'Completed',
      style: 'bg-[var(--success-soft)] text-[var(--success-ink)]',
    },
    cancelled: {
      fa: 'لغو شده',
      en: 'Cancelled',
      style: 'bg-[var(--destructive-soft)] text-[var(--destructive-ink)]',
    },
  };
  const info = map[status];
  return (
    <span
      className={`inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-semibold whitespace-nowrap leading-none ${info.style}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      <span className="btn-label">{lang === 'fa' ? info.fa : info.en}</span>
    </span>
  );
}

export function TicketStatusBadge({ status }: { status: TicketStatus }) {
  const { lang } = useApp();
  const map: Record<TicketStatus, { fa: string; en: string; style: string }> = {
    open: {
      fa: 'باز',
      en: 'Open',
      style: 'bg-[var(--warning-soft)] text-[var(--warning-ink)]',
    },
    in_review: {
      fa: 'در حال بررسی',
      en: 'In Review',
      style: 'bg-[var(--info-soft)] text-[var(--info-ink)]',
    },
    resolved: {
      fa: 'پاسخ داده شد',
      en: 'Resolved',
      style: 'bg-[var(--success-soft)] text-[var(--success-ink)]',
    },
  };
  const info = map[status];
  return (
    <span
      className={`inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-semibold whitespace-nowrap leading-none ${info.style}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      <span className="btn-label">{lang === 'fa' ? info.fa : info.en}</span>
    </span>
  );
}
