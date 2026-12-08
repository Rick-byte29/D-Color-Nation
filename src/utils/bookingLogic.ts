import type {
  BookingDraft,
  BookingValidationErrors,
  ServiceItem,
  SlotStatusItem,
  Stylist,
} from '../types/salon';

export const DAILY_TIME_SLOTS: readonly string[] = [
  '10:00',
  '11:00',
  '12:00',
  '13:30',
  '14:30',
  '15:30',
  '16:30',
  '17:30',
  '18:30',
] as const;

export const VALID_STYLIST_IDS: readonly Stylist['id'][] = [
  'ananya',
  'rohan',
  'meera',
  'kabir',
] as const;

export const SALON_WHATSAPP_NUMBER = '919864012345';

export function formatDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getUpcomingDates(baseDate: Date = new Date(), count = 12): string[] {
  const dates: string[] = [];
  const start = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  for (let i = 0; i < count; i++) {
    const next = new Date(start);
    next.setDate(start.getDate() + i);
    dates.push(formatDateISO(next));
  }
  return dates;
}

export function buildSlotKey(
  date: string,
  stylistId: Stylist['id'],
  timeSlot: string
): string {
  const compactTime = timeSlot.replace(':', '');
  return `${date}_${stylistId}_${compactTime}`;
}

export function formatTimeSlotLabel(timeSlot: string): string {
  const [hourRaw, minuteRaw] = timeSlot.split(':');
  const hour = Number(hourRaw);
  const minute = minuteRaw ?? '00';
  if (Number.isNaN(hour)) return timeSlot;
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${displayHour}:${minute} ${suffix}`;
}

export function computeSlotAvailability(
  date: string,
  stylistId: Stylist['id'],
  bookedSlotKeys: ReadonlySet<string>,
  now: Date = new Date()
): SlotStatusItem[] {
  const todayISO = formatDateISO(now);
  const isToday = date === todayISO;
  const isPastDay = date < todayISO;
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  return DAILY_TIME_SLOTS.map((timeSlot) => {
    const slotKey = buildSlotKey(date, stylistId, timeSlot);
    const [h, m] = timeSlot.split(':').map(Number);
    const slotMinutes = h * 60 + m;

    let status: SlotStatusItem['status'] = 'available';
    if (bookedSlotKeys.has(slotKey)) {
      status = 'booked';
    } else if (isPastDay || (isToday && slotMinutes <= currentMinutes + 30)) {
      status = 'past';
    }

    return {
      timeSlot,
      label: formatTimeSlotLabel(timeSlot),
      slotKey,
      status,
    };
  });
}

export function generateBookingRef(randomSeed?: number): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  let state =
    typeof randomSeed === 'number'
      ? Math.abs(Math.floor(randomSeed)) || 1337
      : Math.floor(Math.random() * 1_000_000_000);

  for (let i = 0; i < 6; i++) {
    state = (state * 1664525 + 1013904223) % 4294967296;
    code += chars[state % chars.length];
  }
  return `DCN-${code}`;
}

export function toggleServiceSelection(
  currentIds: readonly string[],
  targetId: string
): string[] {
  if (currentIds.includes(targetId)) {
    return currentIds.filter((id) => id !== targetId);
  }
  return [...currentIds, targetId];
}

export function calculateServicesTotals(
  selectedIds: readonly string[],
  catalog: readonly ServiceItem[]
): {
  selectedServices: ServiceItem[];
  totalPriceInr: number;
  totalDurationMin: number;
} {
  const selectedSet = new Set(selectedIds);
  const selectedServices = catalog.filter((item) => selectedSet.has(item.id));
  const totalPriceInr = selectedServices.reduce((sum, item) => sum + item.priceInr, 0);
  const totalDurationMin = selectedServices.reduce(
    (sum, item) => sum + item.durationMin,
    0
  );
  return { selectedServices, totalPriceInr, totalDurationMin };
}

const DATE_PATTERN = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;
const TIME_PATTERN = /^[0-9]{2}:[0-9]{2}$/;
const SERVICE_ID_PATTERN = /^[a-z0-9-]+$/;
const PHONE_PATTERN = /^[+0-9\s-]+$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeDraft(draft: BookingDraft): BookingDraft {
  const uniqueIds = Array.from(
    new Set(
      draft.serviceIds
        .map((id) => id.trim())
        .filter((id) => id.length > 0)
    )
  ).slice(0, 9);

  return {
    ...draft,
    serviceIds: uniqueIds,
    guestName: draft.guestName.trim().slice(0, 80),
    guestPhone: draft.guestPhone.trim().slice(0, 20),
    guestEmail: draft.guestEmail.trim().toLowerCase().slice(0, 120),
    notes: draft.notes.trim().slice(0, 400),
  };
}

export function validateBookingDraft(draft: BookingDraft): BookingValidationErrors {
  const errors: BookingValidationErrors = {};
  const clean = sanitizeDraft(draft);

  if (
    clean.serviceIds.length === 0 ||
    clean.serviceIds.some((id) => !SERVICE_ID_PATTERN.test(id) || id.length > 64)
  ) {
    errors.serviceIds = 'required_service';
  }

  if (!VALID_STYLIST_IDS.includes(clean.stylistId)) {
    errors.stylistId = 'required_stylist';
  }

  if (!DATE_PATTERN.test(clean.date)) {
    errors.date = 'required_date';
  }

  if (!TIME_PATTERN.test(clean.timeSlot) || !DAILY_TIME_SLOTS.includes(clean.timeSlot)) {
    errors.timeSlot = 'required_slot';
  }

  if (clean.guestName.length < 2 || clean.guestName.length > 80) {
    errors.guestName = 'invalid_name';
  }

  const digitCount = clean.guestPhone.replace(/\D/g, '').length;
  if (
    clean.guestPhone.length < 8 ||
    clean.guestPhone.length > 20 ||
    !PHONE_PATTERN.test(clean.guestPhone) ||
    digitCount < 10
  ) {
    errors.guestPhone = 'invalid_phone';
  }

  if (
    clean.guestEmail.length < 5 ||
    clean.guestEmail.length > 120 ||
    !EMAIL_PATTERN.test(clean.guestEmail)
  ) {
    errors.guestEmail = 'invalid_email';
  }

  if (clean.notes.length > 400) {
    errors.notes = 'notes_too_long';
  }

  return errors;
}

export function formatPriceInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildWhatsAppUrl(message: string, phoneNumber = SALON_WHATSAPP_NUMBER): string {
  const digitsOnly = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}
