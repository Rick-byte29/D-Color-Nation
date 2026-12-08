export type Language = 'en' | 'as' | 'hi';

export type ServiceCategoryId = 'all' | 'hair' | 'color' | 'rituals' | 'bridal';

export interface LocalizedText {
  en: string;
  as: string;
  hi: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  category: Exclude<ServiceCategoryId, 'all'>;
  name: LocalizedText;
  description: LocalizedText;
  durationMin: number;
  priceInr: number;
  signature?: boolean;
}

export interface Stylist {
  id: 'ananya' | 'rohan' | 'meera' | 'kabir';
  name: string;
  role: LocalizedText;
  specialty: LocalizedText;
  experienceYears: number;
}

export interface SlotStatusItem {
  timeSlot: string;
  label: string;
  slotKey: string;
  status: 'available' | 'booked' | 'past';
}

export interface SlotLockRecord {
  slotKey: string;
  date: string;
  timeSlot: string;
  stylistId: Stylist['id'];
  serviceId: string;
  status: 'booked';
  ownerId: string;
}

export interface BookingDraft {
  serviceIds: string[];
  stylistId: Stylist['id'];
  date: string;
  timeSlot: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  notes: string;
  language: Language;
}

export interface BookingValidationErrors {
  serviceIds?: string;
  stylistId?: string;
  date?: string;
  timeSlot?: string;
  guestName?: string;
  guestPhone?: string;
  guestEmail?: string;
  notes?: string;
}

export interface BookingRecord {
  id: string;
  bookingRef: string;
  slotKey: string;
  serviceId: string;
  serviceIds: string[];
  serviceName: string;
  stylistId: Stylist['id'];
  stylistName: string;
  date: string;
  timeSlot: string;
  durationMin: number;
  priceInr: number;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  notes: string;
  language: Language;
  status: 'confirmed' | 'completed' | 'cancelled';
  userId: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  roleAndCity: LocalizedText;
  serviceReceived: LocalizedText;
  quote: LocalizedText;
  outcome: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  category: LocalizedText;
  objectPosition?: string;
}

export interface BrandItem {
  id: string;
  name: string;
  category: LocalizedText;
}
