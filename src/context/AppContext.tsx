import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_BOOKINGS,
  INITIAL_REVIEWS,
  INITIAL_SERVICES,
  INITIAL_TECHNICIANS,
  INITIAL_TICKETS,
} from '../data/mockData';
import type {
  Booking,
  BookingStatus,
  Lang,
  Review,
  ServiceItem,
  SupportTicket,
  Technician,
  ThemeMode,
  TicketStatus,
} from '../types';

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  theme: ThemeMode;
  toggleTheme: () => void;

  services: ServiceItem[];
  updateServicePrice: (serviceId: string, newPrice: number) => void;

  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'trackingCode' | 'createdAt' | 'status'>) => Booking;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  assignTechnician: (bookingId: string, technicianId: string) => void;
  rescheduleBooking: (bookingId: string, dateLabelFa: string, dateIso: string, timeSlot: string) => void;

  technicians: Technician[];
  updateTechnicianStatus: (techId: string, status: Technician['status']) => void;

  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'dateFa' | 'verified' | 'status'>) => Review;
  replyToReview: (reviewId: string, reply: string) => void;
  toggleReviewStatus: (reviewId: string) => void;

  tickets: SupportTicket[];
  addTicket: (ticket: Omit<SupportTicket, 'id' | 'ticketCode' | 'status' | 'createdAtFa' | 'replies'>) => SupportTicket;
  replyToTicket: (ticketId: string, text: string, sender?: 'support' | 'customer') => void;
  updateTicketStatus: (ticketId: string, status: TicketStatus) => void;

  chatOpen: boolean;
  setChatOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'tamizchi-demo-state-v1';

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('fa');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [services, setServices] = useState<ServiceItem[]>(INITIAL_SERVICES);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [technicians, setTechnicians] = useState<Technician[]>(INITIAL_TECHNICIANS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_TICKETS);
  const [chatOpen, setChatOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Hydrate persisted demo state
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.services) setServices(parsed.services);
      if (parsed.bookings) setBookings(parsed.bookings);
      if (parsed.technicians) setTechnicians(parsed.technicians);
      if (parsed.reviews) setReviews(parsed.reviews);
      if (parsed.tickets) setTickets(parsed.tickets);
    } catch {
      // ignore invalid storage
    }
  }, []);

  // Persist demo state
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ services, bookings, technicians, reviews, tickets })
      );
    } catch {
      // ignore quota
    }
  }, [services, bookings, technicians, reviews, tickets]);

  // Sync HTML attributes for RTL/LTR & Light/Dark
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'fa' ? 'rtl' : 'ltr';
    root.setAttribute('data-mode', theme);
  }, [lang, theme]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3600);
  };

  const toggleLang = () => setLang((prev) => (prev === 'fa' ? 'en' : 'fa'));
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const updateServicePrice = (serviceId: string, newPrice: number) => {
    setServices((prev) =>
      prev.map((s) => (s.id === serviceId ? { ...s, price: Math.max(0, newPrice) } : s))
    );
    showToast(lang === 'fa' ? 'تعرفه با موفقیت در کل سایت بروزرسانی شد.' : 'Service price updated across the site.');
  };

  const addBooking: AppContextValue['addBooking'] = (input) => {
    const codeNum = 4085 + bookings.length;
    const newBooking: Booking = {
      ...input,
      id: `bk-${Date.now()}`,
      trackingCode: `TC-${codeNum}`,
      status: 'confirmed',
      createdAt: lang === 'fa' ? 'هم‌اکنون' : 'Just now',
    };
    setBookings((prev) => [newBooking, ...prev]);
    showToast(
      lang === 'fa'
        ? `سفارش شما با کد پیگیری ${newBooking.trackingCode} ثبت شد.`
        : `Booking confirmed with tracking code ${newBooking.trackingCode}.`
    );
    return newBooking;
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, status } : b)));
  };

  const assignTechnician = (bookingId: string, technicianId: string) => {
    const tech = technicians.find((t) => t.id === technicianId);
    if (!tech) return;
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, technicianId: tech.id, technicianName: tech.nameFa } : b
      )
    );
  };

  const rescheduleBooking = (
    bookingId: string,
    dateLabelFa: string,
    dateIso: string,
    timeSlot: string
  ) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, dateLabelFa, dateIso, timeSlot } : b
      )
    );
    showToast(lang === 'fa' ? 'زمان‌بندی سفارش با موفقیت تغییر یافت.' : 'Booking schedule updated.');
  };

  const updateTechnicianStatus = (techId: string, status: Technician['status']) => {
    setTechnicians((prev) => prev.map((t) => (t.id === techId ? { ...t, status } : t)));
  };

  const addReview: AppContextValue['addReview'] = (input) => {
    const newReview: Review = {
      ...input,
      id: `rev-${Date.now()}`,
      dateFa: 'هم‌اکنون',
      verified: true,
      status: 'published',
    };
    setReviews((prev) => [newReview, ...prev]);
    if (input.bookingCode) {
      setBookings((prev) =>
        prev.map((b) => (b.trackingCode === input.bookingCode ? { ...b, reviewed: true } : b))
      );
    }
    showToast(lang === 'fa' ? 'بازخورد شما ثبت و منتشر شد. سپاسگزاریم!' : 'Thank you! Your review is now live.');
    return newReview;
  };

  const replyToReview = (reviewId: string, reply: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, adminReply: reply } : r))
    );
    showToast(lang === 'fa' ? 'پاسخ مدیریت به نظر مشتری ثبت شد.' : 'Management reply published.');
  };

  const toggleReviewStatus = (reviewId: string) => {
    setReviews((prev) =>
      prev.map((r) =>
        r.id === reviewId
          ? { ...r, status: r.status === 'published' ? 'pending' : 'published' }
          : r
      )
    );
  };

  const addTicket: AppContextValue['addTicket'] = (input) => {
    const newTicket: SupportTicket = {
      ...input,
      id: `tkt-${Date.now()}`,
      ticketCode: `SUP-${222 + tickets.length}`,
      status: 'open',
      createdAtFa: 'هم‌اکنون',
      replies: [],
    };
    setTickets((prev) => [newTicket, ...prev]);
    showToast(
      lang === 'fa'
        ? `تیکت پشتیبانی ${newTicket.ticketCode} ثبت شد. کارشناسان ما پاسخ می‌دهند.`
        : `Support ticket ${newTicket.ticketCode} submitted.`
    );
    return newTicket;
  };

  const replyToTicket = (
    ticketId: string,
    text: string,
    sender: 'support' | 'customer' = 'support'
  ) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              status: sender === 'support' ? 'in_review' : t.status,
              replies: [...t.replies, { sender, text, timeFa: 'هم‌اکنون' }],
            }
          : t
      )
    );
  };

  const updateTicketStatus = (ticketId: string, status: TicketStatus) => {
    setTickets((prev) => prev.map((t) => (t.id === ticketId ? { ...t, status } : t)));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setServices(INITIAL_SERVICES);
    setBookings(INITIAL_BOOKINGS);
    setTechnicians(INITIAL_TECHNICIANS);
    setReviews(INITIAL_REVIEWS);
    setTickets(INITIAL_TICKETS);
    showToast(lang === 'fa' ? 'داده‌های دمو به حالت اولیه بازنشانی شد.' : 'Demo data reset to defaults.');
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        toggleTheme,
        services,
        updateServicePrice,
        bookings,
        addBooking,
        updateBookingStatus,
        assignTechnician,
        rescheduleBooking,
        technicians,
        updateTechnicianStatus,
        reviews,
        addReview,
        replyToReview,
        toggleReviewStatus,
        tickets,
        addTicket,
        replyToTicket,
        updateTicketStatus,
        chatOpen,
        setChatOpen,
        toastMessage,
        showToast,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
