import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSlotKey,
  buildWhatsAppUrl,
  computeSlotAvailability,
  DAILY_TIME_SLOTS,
  formatPriceInr,
  formatTimeSlotLabel,
  generateBookingRef,
  getUpcomingDates,
  validateBookingDraft,
} from './bookingLogic';

test('buildSlotKey produces Firestore-safe deterministic IDs', () => {
  const key = buildSlotKey('2026-12-10', 'ananya', '13:30');
  assert.equal(key, '2026-12-10_ananya_1330');
  assert.match(key, /^[a-zA-Z0-9_-]+$/);
});

test('computeSlotAvailability marks booked and past slots accurately', () => {
  const booked = new Set<string>(['2026-12-10_ananya_1430', '2026-12-10_ananya_1630']);
  const nowAtNoon = new Date(2026, 11, 10, 12, 0, 0); // Dec 10, 2026 12:00
  const slots = computeSlotAvailability('2026-12-10', 'ananya', booked, nowAtNoon);

  assert.equal(slots.length, DAILY_TIME_SLOTS.length);
  const byTime = Object.fromEntries(slots.map((s) => [s.timeSlot, s.status]));

  // 10:00, 11:00, 12:00 are <= 12:30 cutoff so they must be past
  assert.equal(byTime['10:00'], 'past');
  assert.equal(byTime['12:00'], 'past');
  // 13:30 is available
  assert.equal(byTime['13:30'], 'available');
  // 14:30 & 16:30 are booked
  assert.equal(byTime['14:30'], 'booked');
  assert.equal(byTime['16:30'], 'booked');
  // 18:30 is available
  assert.equal(byTime['18:30'], 'available');
});

test('computeSlotAvailability treats future dates as open unless booked', () => {
  const booked = new Set<string>(['2026-12-15_rohan_1000']);
  const now = new Date(2026, 11, 10, 18, 0, 0);
  const slots = computeSlotAvailability('2026-12-15', 'rohan', booked, now);
  assert.equal(slots[0].status, 'booked');
  assert.equal(slots[1].status, 'available');
});

test('validateBookingDraft rejects invalid inputs and accepts clean drafts', () => {
  const invalidErrors = validateBookingDraft({
    serviceId: '',
    stylistId: 'ananya',
    date: 'not-a-date',
    timeSlot: '25:99',
    guestName: 'A',
    guestPhone: '123',
    guestEmail: 'invalid-email',
    notes: '',
    language: 'en',
  });

  assert.equal(invalidErrors.serviceId, 'required_service');
  assert.equal(invalidErrors.date, 'required_date');
  assert.equal(invalidErrors.timeSlot, 'required_slot');
  assert.equal(invalidErrors.guestName, 'invalid_name');
  assert.equal(invalidErrors.guestPhone, 'invalid_phone');
  assert.equal(invalidErrors.guestEmail, 'invalid_email');

  const validErrors = validateBookingDraft({
    serviceId: 'dimensional-balayage',
    stylistId: 'ananya',
    date: '2026-12-15',
    timeSlot: '11:00',
    guestName: 'Priyanka Barman',
    guestPhone: '+91 98640 55123',
    guestEmail: 'priyanka@example.com',
    notes: 'Soft warm caramel tone',
    language: 'as',
  });

  assert.deepEqual(validErrors, {});
});

test('generateBookingRef matches blueprint regex and formats INR & WhatsApp URL', () => {
  const ref = generateBookingRef(42);
  assert.match(ref, /^DCN-[A-Z0-9]{6}$/);
  assert.equal(formatPriceInr(4500), '₹4,500');
  assert.equal(formatTimeSlotLabel('14:30'), '2:30 PM');

  const dates = getUpcomingDates(new Date(2026, 11, 8), 5);
  assert.equal(dates.length, 5);
  assert.equal(dates[0], '2026-12-08');
  assert.equal(dates[4], '2026-12-12');

  const wa = buildWhatsAppUrl('Hello D Color Nation', '+91 98640 12345');
  assert.equal(wa, 'https://wa.me/919864012345?text=Hello%20D%20Color%20Nation');
});
