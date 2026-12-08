import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSlotKey,
  buildWhatsAppUrl,
  calculateServicesTotals,
  computeSlotAvailability,
  DAILY_TIME_SLOTS,
  formatPriceInr,
  formatTimeSlotLabel,
  generateBookingRef,
  getUpcomingDates,
  toggleServiceSelection,
  validateBookingDraft,
} from './bookingLogic';
import { SERVICES } from '../data/salonData';

test('buildSlotKey produces Firestore-safe deterministic IDs', () => {
  const key = buildSlotKey('2026-12-10', 'ananya', '13:30');
  assert.equal(key, '2026-12-10_ananya_1330');
  assert.match(key, /^[a-zA-Z0-9_-]+$/);
});

test('computeSlotAvailability marks booked and past slots accurately', () => {
  const booked = new Set<string>(['2026-12-10_ananya_1430', '2026-12-10_ananya_1630']);
  const nowAtNoon = new Date(2026, 11, 10, 12, 0, 0);
  const slots = computeSlotAvailability('2026-12-10', 'ananya', booked, nowAtNoon);

  assert.equal(slots.length, DAILY_TIME_SLOTS.length);
  const byTime = Object.fromEntries(slots.map((s) => [s.timeSlot, s.status]));

  assert.equal(byTime['10:00'], 'past');
  assert.equal(byTime['12:00'], 'past');
  assert.equal(byTime['13:30'], 'available');
  assert.equal(byTime['14:30'], 'booked');
  assert.equal(byTime['16:30'], 'booked');
  assert.equal(byTime['18:30'], 'available');
});

test('computeSlotAvailability treats future dates as open unless booked', () => {
  const booked = new Set<string>(['2026-12-15_rohan_1000']);
  const now = new Date(2026, 11, 10, 18, 0, 0);
  const slots = computeSlotAvailability('2026-12-15', 'rohan', booked, now);
  assert.equal(slots[0].status, 'booked');
  assert.equal(slots[1].status, 'available');
});

test('multi-service selection toggles cleanly and computes combined totals', () => {
  const added = toggleServiceSelection(['architectural-haircut'], 'botanical-scalp-ritual');
  assert.deepEqual(added, ['architectural-haircut', 'botanical-scalp-ritual']);

  const totals = calculateServicesTotals(added, SERVICES);
  assert.equal(totals.selectedServices.length, 2);
  assert.equal(totals.totalPriceInr, 850 + 1850);
  assert.equal(totals.totalDurationMin, 60 + 75);

  const removed = toggleServiceSelection(added, 'architectural-haircut');
  assert.deepEqual(removed, ['botanical-scalp-ritual']);
});

test('validateBookingDraft rejects invalid inputs and accepts multi-service drafts', () => {
  const invalidErrors = validateBookingDraft({
    serviceIds: [],
    stylistId: 'ananya',
    date: 'not-a-date',
    timeSlot: '25:99',
    guestName: 'A',
    guestPhone: '123',
    guestEmail: 'invalid-email',
    notes: '',
    language: 'en',
  });

  assert.equal(invalidErrors.serviceIds, 'required_service');
  assert.equal(invalidErrors.date, 'required_date');
  assert.equal(invalidErrors.timeSlot, 'required_slot');
  assert.equal(invalidErrors.guestName, 'invalid_name');
  assert.equal(invalidErrors.guestPhone, 'invalid_phone');
  assert.equal(invalidErrors.guestEmail, 'invalid_email');

  const validErrors = validateBookingDraft({
    serviceIds: ['dimensional-balayage', 'botanical-scalp-ritual'],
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
