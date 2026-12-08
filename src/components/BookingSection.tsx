import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, Check, ChevronDown, Clock, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES, STYLISTS } from '../data/salonData';
import type { SiteCopy } from '../i18n/translations';
import {
  createAtomicBooking,
  subscribeToDateSlotLocks,
} from '../services/bookingService';
import type {
  BookingRecord,
  BookingValidationErrors,
  Language,
  Stylist,
} from '../types/salon';
import {
  buildWhatsAppUrl,
  calculateServicesTotals,
  computeSlotAvailability,
  formatPriceInr,
  formatTimeSlotLabel,
  getUpcomingDates,
  toggleServiceSelection,
  validateBookingDraft,
} from '../utils/bookingLogic';

interface BookingSectionProps {
  copy: SiteCopy;
  language: Language;
  selectedServiceIds: string[];
  onServiceIdsChange: (serviceIds: string[]) => void;
}

const LOCALE_MAP: Record<Language, string> = {
  en: 'en-IN',
  as: 'bn-IN',
  hi: 'hi-IN',
};

function formatDateChip(dateISO: string, language: Language) {
  const [y, m, d] = dateISO.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  const locale = LOCALE_MAP[language];
  return {
    weekday: new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(dt),
    dayNum: String(dt.getDate()),
    month: new Intl.DateTimeFormat(locale, { month: 'short' }).format(dt),
  };
}

export function BookingSection({
  copy,
  language,
  selectedServiceIds,
  onServiceIdsChange,
}: BookingSectionProps) {
  const upcomingDates = useMemo(() => getUpcomingDates(new Date(), 10), []);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const [stylistId, setStylistId] = useState<Stylist['id']>('ananya');
  const [selectedDate, setSelectedDate] = useState<string>(
    () => upcomingDates[1] ?? upcomingDates[0]
  );
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [bookedSlotKeys, setBookedSlotKeys] = useState<Set<string>>(() => new Set());
  const [loadingSlots, setLoadingSlots] = useState<boolean>(true);
  const [slotSyncError, setSlotSyncError] = useState<string | null>(null);

  const [guestName, setGuestName] = useState<string>('');
  const [guestPhone, setGuestPhone] = useState<string>('');
  const [guestEmail, setGuestEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  // Close multi-select dropdown on outside click or Escape key
  useEffect(() => {
    if (!dropdownOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen]);

  // Real-time Firestore subscription for the selected date's slot locks
  useEffect(() => {
    setLoadingSlots(true);
    setSlotSyncError(null);

    const unsubscribe = subscribeToDateSlotLocks(
      selectedDate,
      (keys) => {
        setBookedSlotKeys(keys);
        setLoadingSlots(false);
      },
      () => {
        setLoadingSlots(false);
        setSlotSyncError(copy.booking.genericError);
      }
    );

    return unsubscribe;
  }, [selectedDate, copy.booking.genericError]);

  const { selectedServices, totalPriceInr, totalDurationMin } = useMemo(
    () => calculateServicesTotals(selectedServiceIds, SERVICES),
    [selectedServiceIds]
  );

  const activeStylist = useMemo(
    () => STYLISTS.find((s) => s.id === stylistId) ?? STYLISTS[0],
    [stylistId]
  );

  const slotStatuses = useMemo(
    () => computeSlotAvailability(selectedDate, stylistId, bookedSlotKeys, new Date()),
    [selectedDate, stylistId, bookedSlotKeys]
  );

  const openSlotsCount = useMemo(
    () => slotStatuses.filter((slot) => slot.status === 'available').length,
    [slotStatuses]
  );

  // Clear selected time slot if it becomes booked in real-time or user switches date/stylist
  useEffect(() => {
    if (!selectedSlot) return;
    const match = slotStatuses.find((s) => s.timeSlot === selectedSlot);
    if (!match || match.status !== 'available') {
      setSelectedSlot('');
    }
  }, [slotStatuses, selectedSlot]);

  const handleToggleService = (serviceId: string) => {
    const nextIds = toggleServiceSelection(selectedServiceIds, serviceId);
    onServiceIdsChange(nextIds);
    if (nextIds.length > 0) {
      setErrors((prev) => ({ ...prev, serviceIds: undefined }));
    }
  };

  const triggerDisplayText = useMemo(() => {
    if (selectedServices.length === 0) {
      return copy.booking.selectServicesPlaceholder;
    }
    if (selectedServices.length === 1) {
      const only = selectedServices[0];
      return `${only.number}. ${only.name[language]}`;
    }
    const names = selectedServices.map((s) => s.name[language]).join(', ');
    return `${selectedServices.length} ${copy.booking.servicesSelectedSuffix} — ${names}`;
  }, [selectedServices, language, copy.booking]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setDropdownOpen(false);

    const draft = {
      serviceIds: selectedServiceIds,
      stylistId,
      date: selectedDate,
      timeSlot: selectedSlot,
      guestName,
      guestPhone,
      guestEmail,
      notes,
      language,
    };

    const validation = validateBookingDraft(draft);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const record = await createAtomicBooking(draft, selectedServices, activeStylist);
      setConfirmedBooking(record);
      setSelectedSlot('');
      setNotes('');
    } catch (err) {
      const rawMessage = err instanceof Error ? err.message : '';
      if (
        rawMessage.includes('PERMISSION_DENIED') ||
        rawMessage.includes('Missing or insufficient permissions')
      ) {
        setSubmitError(copy.booking.slotTakenError);
      } else {
        setSubmitError(copy.booking.genericError);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const getValidationText = (code?: string) => {
    if (!code) return null;
    const map = copy.booking.validation as Record<string, string>;
    return map[code] ?? copy.booking.genericError;
  };

  const confirmedLocalizedServices = useMemo(() => {
    if (!confirmedBooking) return [];
    const ids =
      confirmedBooking.serviceIds && confirmedBooking.serviceIds.length > 0
        ? confirmedBooking.serviceIds
        : [confirmedBooking.serviceId];
    const resolved = ids
      .map((id) => SERVICES.find((s) => s.id === id)?.name[language])
      .filter((name): name is string => Boolean(name));
    return resolved.length > 0 ? resolved : [confirmedBooking.serviceName];
  }, [confirmedBooking, language]);

  return (
    <section
      id="booking"
      className="py-16 sm:py-24 px-4 sm:px-8 bg-white border-y border-[#E6E2DC]"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Clean Editorial Header */}
        <div className="max-w-2xl pb-10 border-b border-[#E6E2DC]">
          <p className="text-xs font-medium text-[#7C6040] tracking-[0.04em] mb-3">
            {copy.booking.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-light tracking-[-0.02em] leading-[1.15] text-[#1C1A18] text-balance">
            {copy.booking.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#66615B] leading-relaxed">
            {copy.booking.subtitle}
          </p>
        </div>

        {/* Main Booking Experience or Confirmed Ticket */}
        {confirmedBooking ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            data-testid="booking-confirmation"
            className="mt-10 max-w-2xl mx-auto rounded-xl border border-[#E6E2DC] bg-[#FAF9F7] p-8 sm:p-12"
          >
            <div className="w-11 h-11 rounded-full bg-[#1C1A18] text-white flex items-center justify-center mb-6">
              <Check className="w-5 h-5" />
            </div>
            <p className="text-xs font-medium text-[#7C6040] mb-2">
              {copy.booking.referenceLabel} ·{' '}
              <span className="tabular-nums font-semibold">
                {confirmedBooking.bookingRef}
              </span>
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-light text-[#1C1A18]">
              {copy.booking.confirmedTitle}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#66615B] leading-relaxed">
              {copy.booking.confirmedSubtitle}
            </p>

            <dl className="mt-8 divide-y divide-[#E6E2DC] border-y border-[#E6E2DC] text-sm">
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#66615B] shrink-0">
                  {copy.booking.summaryService}
                </dt>
                <dd className="font-medium text-[#1C1A18] text-right">
                  {confirmedLocalizedServices.join(' + ')}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#66615B]">{copy.booking.summaryStylist}</dt>
                <dd className="font-medium text-[#1C1A18]">
                  {confirmedBooking.stylistName}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#66615B]">{copy.booking.summaryDate}</dt>
                <dd className="font-medium text-[#1C1A18] tabular-nums">
                  {confirmedBooking.date}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#66615B]">{copy.booking.summaryTime}</dt>
                <dd className="font-medium text-[#1C1A18] tabular-nums">
                  {formatTimeSlotLabel(confirmedBooking.timeSlot)}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#66615B]">
                  {copy.booking.totalDurationLabel}
                </dt>
                <dd className="font-medium text-[#1C1A18] tabular-nums">
                  {confirmedBooking.durationMin} {copy.services.minutesSuffix}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#66615B]">{copy.booking.summaryEstimate}</dt>
                <dd className="font-medium text-[#1C1A18] tabular-nums">
                  {formatPriceInr(confirmedBooking.priceInr)}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Hello D' Color Nation! My appointment is confirmed.\nRef: ${confirmedBooking.bookingRef}\nServices: ${confirmedBooking.serviceName}\nSpecialist: ${confirmedBooking.stylistName}\nDate: ${confirmedBooking.date} at ${formatTimeSlotLabel(confirmedBooking.timeSlot)}\nEstimated Total: ${formatPriceInr(confirmedBooking.priceInr)}\nName: ${confirmedBooking.guestName}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#1C1A18] text-white rounded-md hover:bg-[#332F2B] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{copy.booking.confirmOnWhatsApp}</span>
              </a>
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#1C1A18] bg-white border border-[#E6E2DC] rounded-md hover:border-[#1C1A18] transition-colors cursor-pointer"
              >
                {copy.booking.bookAnother}
              </button>
            </div>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            {/* Left 8 Columns: Interactive Selection Steps */}
            <div className="lg:col-span-8 space-y-10">
              {/* Step 01: Multi-Select Service Dropdown */}
              <div ref={dropdownRef} className="relative">
                <span
                  id="booking-services-label"
                  className="block font-display text-base font-medium text-[#1C1A18] mb-3"
                >
                  {copy.booking.stepService}
                </span>

                <button
                  type="button"
                  id="booking-services-trigger"
                  data-testid="services-dropdown-trigger"
                  aria-labelledby="booking-services-label booking-services-trigger"
                  aria-haspopup="listbox"
                  aria-expanded={dropdownOpen}
                  aria-controls="booking-services-listbox"
                  onClick={() => setDropdownOpen((open) => !open)}
                  className={`w-full px-4 py-3.5 text-left text-sm rounded-lg border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    dropdownOpen
                      ? 'bg-white border-[#1C1A18] text-[#1C1A18]'
                      : 'bg-[#FAF9F7] border-[#E6E2DC] hover:border-[#9A7B56] text-[#1C1A18]'
                  }`}
                >
                  <span
                    className={`truncate ${
                      selectedServices.length === 0
                        ? 'text-[#8C867F]'
                        : 'text-[#1C1A18] font-medium'
                    }`}
                  >
                    {triggerDisplayText}
                  </span>
                  <div className="flex items-center gap-2.5 shrink-0">
                    {selectedServices.length > 0 && (
                      <span className="text-xs text-[#7C6040] tabular-nums font-medium">
                        {formatPriceInr(totalPriceInr)}
                      </span>
                    )}
                    <ChevronDown
                      className={`w-4 h-4 text-[#66615B] transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180 text-[#1C1A18]' : ''
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute z-30 left-0 right-0 mt-2 bg-white border border-[#E6E2DC] rounded-lg shadow-[0_18px_44px_rgba(28,26,24,0.10)] overflow-hidden"
                    >
                      <div
                        id="booking-services-listbox"
                        role="listbox"
                        aria-multiselectable="true"
                        aria-labelledby="booking-services-label"
                        data-testid="services-dropdown-menu"
                        className="max-h-72 overflow-y-auto divide-y divide-[#F2F0EC]"
                      >
                        {SERVICES.map((service) => {
                          const isSelected = selectedServiceIds.includes(service.id);
                          return (
                            <button
                              key={service.id}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              data-service-option={service.id}
                              onClick={() => handleToggleService(service.id)}
                              className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#FAF9F7]'
                                  : 'bg-white hover:bg-[#FAF9F7]'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span
                                  aria-hidden="true"
                                  className={`w-[18px] h-[18px] rounded-[4px] border flex items-center justify-center shrink-0 transition-colors ${
                                    isSelected
                                      ? 'bg-[#1C1A18] border-[#1C1A18] text-white'
                                      : 'bg-white border-[#C8C0B4]'
                                  }`}
                                >
                                  {isSelected && <Check className="w-3 h-3 stroke-[2.5]" />}
                                </span>
                                <span className="text-xs text-[#7C6040] tabular-nums shrink-0">
                                  {service.number}
                                </span>
                                <span className="text-sm font-medium text-[#1C1A18] truncate">
                                  {service.name[language]}
                                </span>
                              </div>
                              <div className="flex items-baseline gap-2.5 shrink-0 text-right">
                                <span className="text-xs text-[#66615B] tabular-nums hidden sm:inline">
                                  {service.durationMin} {copy.services.minutesSuffix}
                                </span>
                                <span className="text-sm font-medium text-[#1C1A18] tabular-nums">
                                  {formatPriceInr(service.priceInr)}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <div className="px-4 py-2.5 bg-[#FAF9F7] border-t border-[#E6E2DC] flex items-center justify-between gap-3">
                        <span className="text-xs text-[#66615B] tabular-nums">
                          {selectedServices.length} {copy.booking.servicesSelectedSuffix}
                          {selectedServices.length > 0 && (
                            <>
                              {' · '}
                              <span className="font-medium text-[#1C1A18]">
                                {formatPriceInr(totalPriceInr)}
                              </span>
                              {' · '}
                              {totalDurationMin} {copy.services.minutesSuffix}
                            </>
                          )}
                        </span>
                        <button
                          type="button"
                          onClick={() => setDropdownOpen(false)}
                          className="px-3.5 py-1.5 text-xs font-medium bg-[#1C1A18] text-white rounded-md hover:bg-[#332F2B] transition-colors cursor-pointer"
                        >
                          {copy.booking.doneSelecting}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Selected Services Removable List */}
                {selectedServices.length > 0 && (
                  <div
                    className="mt-3 flex flex-wrap gap-2"
                    data-testid="selected-services-list"
                  >
                    {selectedServices.map((service) => (
                      <div
                        key={service.id}
                        className="inline-flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-md border border-[#E6E2DC] bg-[#FAF9F7] text-xs text-[#1C1A18]"
                      >
                        <span className="font-medium">{service.name[language]}</span>
                        <span className="text-[#7C6040] tabular-nums">
                          {formatPriceInr(service.priceInr)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleToggleService(service.id)}
                          aria-label={`${copy.booking.removeServiceLabel} ${service.name[language]}`}
                          className="p-0.5 rounded text-[#66615B] hover:text-[#1C1A18] hover:bg-[#E6E2DC]/60 transition-colors cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {errors.serviceIds && (
                  <p role="alert" className="mt-2 text-xs text-red-700">
                    {getValidationText(errors.serviceIds)}
                  </p>
                )}
              </div>

              {/* Step 02: Specialist Selection */}
              <div>
                <p className="font-display text-base font-medium text-[#1C1A18] mb-3">
                  {copy.booking.stepStylist}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {STYLISTS.map((stylist) => {
                    const isSelected = stylist.id === stylistId;
                    return (
                      <button
                        key={stylist.id}
                        type="button"
                        onClick={() => setStylistId(stylist.id)}
                        aria-pressed={isSelected}
                        className={`text-left p-4 rounded-lg border transition-all duration-150 cursor-pointer ${
                          isSelected
                            ? 'bg-[#1C1A18] text-white border-[#1C1A18]'
                            : 'bg-[#FAF9F7] text-[#1C1A18] border-[#E6E2DC] hover:border-[#9A7B56]'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display text-sm font-medium">
                            {stylist.name}
                          </span>
                          <span
                            className={`text-xs tabular-nums ${
                              isSelected ? 'text-[#D6CEC2]' : 'text-[#7C6040]'
                            }`}
                          >
                            {stylist.experienceYears} yrs
                          </span>
                        </div>
                        <p
                          className={`mt-1 text-xs ${
                            isSelected ? 'text-[#E6E2DC]' : 'text-[#66615B]'
                          }`}
                        >
                          {stylist.role[language]}
                        </p>
                        <p
                          className={`mt-2 text-xs leading-snug ${
                            isSelected ? 'text-[#C8C0B4]' : 'text-[#66615B]'
                          }`}
                        >
                          {stylist.specialty[language]}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 03: Date Strip */}
              <div>
                <p className="font-display text-base font-medium text-[#1C1A18] mb-3">
                  {copy.booking.stepDate}
                </p>
                <div
                  role="radiogroup"
                  aria-label={copy.booking.stepDate}
                  className="grid grid-cols-2 sm:grid-cols-5 gap-2.5"
                >
                  {upcomingDates.map((dateISO) => {
                    const chip = formatDateChip(dateISO, language);
                    const isSelected = dateISO === selectedDate;
                    return (
                      <button
                        key={dateISO}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedDate(dateISO)}
                        className={`py-3 px-3 rounded-lg border text-center transition-all duration-150 cursor-pointer ${
                          isSelected
                            ? 'bg-[#1C1A18] text-white border-[#1C1A18]'
                            : 'bg-[#FAF9F7] text-[#1C1A18] border-[#E6E2DC] hover:border-[#9A7B56]'
                        }`}
                      >
                        <span
                          className={`block text-[11px] ${
                            isSelected ? 'text-[#D6CEC2]' : 'text-[#66615B]'
                          }`}
                        >
                          {chip.weekday}
                        </span>
                        <span className="block font-display text-lg font-medium tabular-nums mt-0.5">
                          {chip.dayNum}
                        </span>
                        <span
                          className={`block text-[11px] ${
                            isSelected ? 'text-[#D6CEC2]' : 'text-[#66615B]'
                          }`}
                        >
                          {chip.month}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 04: Real-Time Slot Grid */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <p className="font-display text-base font-medium text-[#1C1A18]">
                    {copy.booking.stepTime}
                  </p>
                  <p
                    className="text-xs text-[#66615B] tabular-nums"
                    data-testid="live-open-count"
                  >
                    {copy.booking.liveStatusLabel} · {openSlotsCount}{' '}
                    {copy.booking.liveSlotsOpen}
                  </p>
                </div>

                {slotSyncError && (
                  <p role="alert" className="mb-3 text-xs text-red-700">
                    {slotSyncError}
                  </p>
                )}

                {loadingSlots ? (
                  <div className="grid grid-cols-3 gap-2.5">
                    {Array.from({ length: 9 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="h-14 rounded-lg bg-[#F2F0EC] border border-[#E6E2DC] animate-pulse"
                      />
                    ))}
                  </div>
                ) : (
                  <>
                    <div
                      className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
                      data-testid="time-slots-grid"
                    >
                      {slotStatuses.map((slot) => {
                        const isSelected = selectedSlot === slot.timeSlot;
                        const isDisabled = slot.status !== 'available';
                        const statusLabel =
                          slot.status === 'booked'
                            ? copy.booking.slotBooked
                            : slot.status === 'past'
                              ? copy.booking.slotPast
                              : copy.booking.slotAvailable;

                        return (
                          <button
                            key={slot.slotKey}
                            type="button"
                            disabled={isDisabled}
                            aria-pressed={isSelected}
                            aria-label={`${slot.label} — ${statusLabel}`}
                            onClick={() => {
                              setSelectedSlot(slot.timeSlot);
                              setErrors((prev) => ({
                                ...prev,
                                timeSlot: undefined,
                              }));
                            }}
                            className={`py-3 px-4 rounded-lg border flex items-center justify-between gap-2 transition-all duration-150 ${
                              isDisabled
                                ? 'bg-[#F2F0EC] text-[#9A948D] border-[#E6E2DC] cursor-not-allowed line-through'
                                : isSelected
                                  ? 'bg-[#1C1A18] text-white border-[#1C1A18] cursor-pointer'
                                  : 'bg-white text-[#1C1A18] border-[#E6E2DC] hover:border-[#1C1A18] hover:-translate-y-0.5 cursor-pointer'
                            }`}
                          >
                            <span className="text-sm font-medium tabular-nums">
                              {slot.label}
                            </span>
                            <span
                              className={`text-[11px] no-underline ${
                                isSelected
                                  ? 'text-[#D6CEC2]'
                                  : isDisabled
                                    ? 'text-[#8C867F]'
                                    : 'text-[#7C6040]'
                              }`}
                            >
                              {statusLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {openSlotsCount === 0 && (
                      <p className="mt-3 text-xs text-[#66615B]">
                        {copy.booking.noSlotsLeft}
                      </p>
                    )}
                    {errors.timeSlot && (
                      <p role="alert" className="mt-2 text-xs text-red-700">
                        {getValidationText(errors.timeSlot)}
                      </p>
                    )}
                  </>
                )}
              </div>

              {/* Step 05: Guest Details */}
              <div className="pt-2">
                <p className="font-display text-base font-medium text-[#1C1A18] mb-4">
                  {copy.booking.stepDetails}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block text-xs font-medium text-[#524E49] mb-1.5"
                    >
                      {copy.booking.fieldName}
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value);
                        setErrors((prev) => ({ ...prev, guestName: undefined }));
                      }}
                      placeholder={copy.booking.fieldNamePlaceholder}
                      maxLength={80}
                      required
                      className="w-full px-4 py-3 text-sm text-[#1C1A18] bg-[#FAF9F7] border border-[#E6E2DC] rounded-lg focus:border-[#1C1A18] focus:bg-white transition-colors"
                    />
                    {errors.guestName && (
                      <p role="alert" className="mt-1.5 text-xs text-red-700">
                        {getValidationText(errors.guestName)}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="guest-phone"
                      className="block text-xs font-medium text-[#524E49] mb-1.5"
                    >
                      {copy.booking.fieldPhone}
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      value={guestPhone}
                      onChange={(e) => {
                        setGuestPhone(e.target.value);
                        setErrors((prev) => ({ ...prev, guestPhone: undefined }));
                      }}
                      placeholder={copy.booking.fieldPhonePlaceholder}
                      maxLength={20}
                      required
                      className="w-full px-4 py-3 text-sm text-[#1C1A18] bg-[#FAF9F7] border border-[#E6E2DC] rounded-lg focus:border-[#1C1A18] focus:bg-white transition-colors tabular-nums"
                    />
                    {errors.guestPhone && (
                      <p role="alert" className="mt-1.5 text-xs text-red-700">
                        {getValidationText(errors.guestPhone)}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="guest-email"
                      className="block text-xs font-medium text-[#524E49] mb-1.5"
                    >
                      {copy.booking.fieldEmail}
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      value={guestEmail}
                      onChange={(e) => {
                        setGuestEmail(e.target.value);
                        setErrors((prev) => ({ ...prev, guestEmail: undefined }));
                      }}
                      placeholder={copy.booking.fieldEmailPlaceholder}
                      maxLength={120}
                      required
                      className="w-full px-4 py-3 text-sm text-[#1C1A18] bg-[#FAF9F7] border border-[#E6E2DC] rounded-lg focus:border-[#1C1A18] focus:bg-white transition-colors"
                    />
                    {errors.guestEmail && (
                      <p role="alert" className="mt-1.5 text-xs text-red-700">
                        {getValidationText(errors.guestEmail)}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="guest-notes"
                      className="block text-xs font-medium text-[#524E49] mb-1.5"
                    >
                      {copy.booking.fieldNotes}
                    </label>
                    <textarea
                      id="guest-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={copy.booking.fieldNotesPlaceholder}
                      maxLength={400}
                      className="w-full px-4 py-3 text-sm text-[#1C1A18] bg-[#FAF9F7] border border-[#E6E2DC] rounded-lg focus:border-[#1C1A18] focus:bg-white transition-colors resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right 4 Columns: Sticky Reservation Summary */}
            <aside
              data-testid="reservation-summary"
              className="lg:col-span-4 lg:sticky lg:top-24 rounded-xl border border-[#E6E2DC] bg-[#FAF9F7] p-6 sm:p-8"
            >
              <h3 className="font-display text-lg font-medium text-[#1C1A18] pb-4 border-b border-[#E6E2DC]">
                {copy.booking.summaryTitle}
              </h3>

              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-xs text-[#66615B]">
                    {copy.booking.summaryService}
                    {selectedServices.length > 0 && (
                      <span className="ml-1.5 tabular-nums text-[#7C6040]">
                        ({selectedServices.length})
                      </span>
                    )}
                  </dt>
                  <dd className="mt-1.5">
                    {selectedServices.length === 0 ? (
                      <span className="text-[#8C867F]">—</span>
                    ) : (
                      <ul className="space-y-1.5">
                        {selectedServices.map((service) => (
                          <li
                            key={service.id}
                            className="flex items-baseline justify-between gap-3"
                          >
                            <span className="font-medium text-[#1C1A18] leading-snug">
                              {service.name[language]}
                            </span>
                            <span className="text-xs text-[#66615B] tabular-nums shrink-0">
                              {formatPriceInr(service.priceInr)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-[#66615B]">
                    {copy.booking.summaryStylist}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#1C1A18]">
                    {activeStylist.name} ·{' '}
                    <span className="font-normal text-[#66615B]">
                      {activeStylist.role[language]}
                    </span>
                  </dd>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#E6E2DC]">
                  <div>
                    <dt className="text-xs text-[#66615B] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#7C6040]" />
                      <span>{copy.booking.summaryDate}</span>
                    </dt>
                    <dd className="mt-1 font-medium text-[#1C1A18] tabular-nums">
                      {selectedDate}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-[#66615B] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#7C6040]" />
                      <span>{copy.booking.summaryTime}</span>
                    </dt>
                    <dd className="mt-1 font-medium text-[#1C1A18] tabular-nums">
                      {selectedSlot ? formatTimeSlotLabel(selectedSlot) : '—'}
                    </dd>
                  </div>
                </div>

                {totalDurationMin > 0 && (
                  <div className="pt-3 border-t border-[#E6E2DC] flex items-baseline justify-between">
                    <dt className="text-xs text-[#66615B]">
                      {copy.booking.totalDurationLabel}
                    </dt>
                    <dd
                      data-testid="summary-total-duration"
                      className="text-sm font-medium text-[#1C1A18] tabular-nums"
                    >
                      {totalDurationMin} {copy.services.minutesSuffix}
                    </dd>
                  </div>
                )}

                <div className="pt-4 border-t border-[#E6E2DC] flex items-baseline justify-between">
                  <dt className="text-xs text-[#66615B]">
                    {copy.booking.summaryEstimate}
                  </dt>
                  <dd
                    data-testid="summary-total-price"
                    className="font-display text-2xl font-light text-[#1C1A18] tabular-nums"
                  >
                    {formatPriceInr(totalPriceInr)}
                  </dd>
                </div>
              </dl>

              {!selectedSlot && (
                <p className="mt-4 text-xs text-[#7C6040] leading-relaxed">
                  {copy.booking.selectSlotHint}
                </p>
              )}

              {submitError && (
                <p
                  role="alert"
                  className="mt-4 p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-800"
                >
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 w-full py-3.5 px-5 text-sm font-medium bg-[#1C1A18] text-white rounded-md transition-all duration-200 hover:bg-[#332F2B] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? copy.booking.submittingCta : copy.booking.submitCta}
              </button>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}
