export type Lang = 'fa' | 'en';
export type ThemeMode = 'light' | 'dark';

export type ServiceCategory = 'sofa' | 'carpet' | 'mattress' | 'moquette' | 'curtain' | 'commercial';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  nameFa: string;
  nameEn: string;
  unitFa: string;
  unitEn: string;
  price: number; // Toman (0 = توافقی / custom quote)
  priceNoteFa?: string;
  priceNoteEn?: string;
  minQty?: number;
  bulkDiscountThreshold?: number;
  bulkDiscountPercent?: number;
  popular?: boolean;
  durationMinutes: number;
}

export type BookingStatus = 'pending' | 'confirmed' | 'dispatched' | 'in_progress' | 'completed' | 'cancelled';

export interface BookingItemSelection {
  serviceId: string;
  nameFa: string;
  nameEn: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Booking {
  id: string;
  trackingCode: string;
  customerName: string;
  phone: string;
  zoneId: string;
  zoneNameFa: string;
  zoneNameEn: string;
  address: string;
  dateLabelFa: string;
  dateIso: string;
  timeSlot: string;
  items: BookingItemSelection[];
  addOns: string[];
  subtotal: number;
  discount: number;
  totalPrice: number;
  status: BookingStatus;
  technicianId: string;
  technicianName: string;
  notes?: string;
  isRecurring?: boolean;
  recurringPlan?: 'none' | 'monthly' | 'quarterly' | 'seasonal';
  isCommercial?: boolean;
  createdAt: string;
  reviewed?: boolean;
}

export interface Technician {
  id: string;
  nameFa: string;
  nameEn: string;
  specialtyFa: string;
  specialtyEn: string;
  zonesFa: string[];
  rating: number;
  completedJobs: number;
  status: 'available' | 'on_job' | 'off_duty';
  phone: string;
  yearsExp: number;
}

export interface Review {
  id: string;
  customerName: string;
  zoneFa: string;
  zoneEn: string;
  serviceFa: string;
  serviceEn: string;
  rating: number;
  cleanliness: number;
  punctuality: number;
  behavior: number;
  commentFa: string;
  commentEn: string;
  dateFa: string;
  verified: boolean;
  status: 'published' | 'pending';
  adminReply?: string;
  bookingCode?: string;
}

export type TicketPriority = 'normal' | 'urgent' | 'warranty';
export type TicketStatus = 'open' | 'in_review' | 'resolved';

export interface SupportTicket {
  id: string;
  ticketCode: string;
  customerName: string;
  phone: string;
  bookingCode?: string;
  category: 'warranty' | 'reschedule' | 'pricing' | 'commercial' | 'other';
  priority: TicketPriority;
  subject: string;
  message: string;
  status: TicketStatus;
  createdAtFa: string;
  replies: {
    sender: 'customer' | 'support';
    text: string;
    timeFa: string;
  }[];
}

export interface CoverageZone {
  id: string;
  regionFa: string;
  regionEn: string;
  etaMinutes: string;
  activeTeams: number;
  neighborhoodsFa: string[];
  neighborhoodsEn: string[];
  dispatchFeeNoteFa: string;
  dispatchFeeNoteEn: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  categoryFa: string;
  categoryEn: string;
  titleFa: string;
  titleEn: string;
  excerptFa: string;
  excerptEn: string;
  contentFa: string[];
  contentEn: string[];
  readTimeMinutes: number;
  dateFa: string;
  dateEn: string;
  image: string;
  seoKeywords: string[];
}

export interface ProjectCase {
  id: string;
  titleFa: string;
  titleEn: string;
  category: ServiceCategory;
  locationFa: string;
  locationEn: string;
  durationFa: string;
  durationEn: string;
  summaryFa: string;
  summaryEn: string;
  stainTypeFa: string;
  stainTypeEn: string;
  image: string;
  clientType: 'residential' | 'commercial';
}
