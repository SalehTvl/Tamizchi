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
      fa: 'تأیید و زمان‌بندی شد',
      en: 'Confirmed',
      style: 'bg-[var(--info-soft)] text-[var(--info-ink)]',
    },
    dispatched: {
      fa: 'متخصص در مسیر',
      en: 'En Route',
      style: 'bg-[var(--accent)] text-[var(--accent-foreground)]',
    },
    in_progress: {
      fa: 'در حال انجام کار',
      en: 'In Progress',
      style: 'bg-[var(--accent)] text-[var(--accent-foreground)] ring-1 ring-[var(--primary)]/30',
    },
    completed: {
      fa: 'تکمیل و تحویل شد',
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
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${info.style}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {lang === 'fa' ? info.fa : info.en}
    </span>
  );
}

export function TicketStatusBadge({ status }: { status: TicketStatus }) {
  const { lang } = useApp();
  const map: Record<TicketStatus, { fa: string; en: string; style: string }> = {
    open: {
      fa: 'باز • نیازمند پاسخ',
      en: 'Open',
      style: 'bg-[var(--warning-soft)] text-[var(--warning-ink)]',
    },
    in_review: {
      fa: 'در حال پیگیری',
      en: 'In Review',
      style: 'bg-[var(--info-soft)] text-[var(--info-ink)]',
    },
    resolved: {
      fa: 'حل شده',
      en: 'Resolved',
      style: 'bg-[var(--success-soft)] text-[var(--success-ink)]',
    },
  };
  const info = map[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${info.style}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {lang === 'fa' ? info.fa : info.en}
    </span>
  );
}
