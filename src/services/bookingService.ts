import {
  collection,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import type {
  BookingDraft,
  BookingRecord,
  ServiceItem,
  Stylist,
} from '../types/salon';
import {
  buildSlotKey,
  generateBookingRef,
  sanitizeDraft,
} from '../utils/bookingLogic';

export function subscribeToDateSlotLocks(
  date: string,
  onUpdate: (slotKeys: Set<string>) => void,
  onError?: (err: Error) => void
): () => void {
  const path = 'slot_locks';
  const q = query(
    collection(db, path),
    where('date', '==', date),
    limit(100)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const keys = new Set<string>();
      snapshot.forEach((docSnap) => {
        keys.add(docSnap.id);
      });
      onUpdate(keys);
    },
    (error) => {
      if (onError) {
        onError(error instanceof Error ? error : new Error(String(error)));
      }
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch {
        // Already logged with full FirestoreErrorInfo context
      }
    }
  );
}

export function subscribeToUserBookings(
  userId: string,
  onUpdate: (bookings: BookingRecord[]) => void
): () => void {
  const path = 'bookings';
  const q = query(
    collection(db, path),
    where('userId', '==', userId),
    limit(30)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: BookingRecord[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        items.push({
          id: docSnap.id,
          bookingRef: String(data.bookingRef ?? ''),
          slotKey: String(data.slotKey ?? ''),
          serviceId: String(data.serviceId ?? ''),
          serviceIds: Array.isArray(data.serviceIds)
            ? data.serviceIds.map(String)
            : [String(data.serviceId ?? '')].filter(Boolean),
          serviceName: String(data.serviceName ?? ''),
          stylistId: data.stylistId as Stylist['id'],
          stylistName: String(data.stylistName ?? ''),
          date: String(data.date ?? ''),
          timeSlot: String(data.timeSlot ?? ''),
          durationMin: Number(data.durationMin ?? 60),
          priceInr: Number(data.priceInr ?? 0),
          guestName: String(data.guestName ?? ''),
          guestPhone: String(data.guestPhone ?? ''),
          guestEmail: String(data.guestEmail ?? ''),
          notes: String(data.notes ?? ''),
          language: data.language ?? 'en',
          status: data.status ?? 'confirmed',
          userId: String(data.userId ?? 'guest'),
        });
      });
      items.sort((a, b) => `${b.date}T${b.timeSlot}`.localeCompare(`${a.date}T${a.timeSlot}`));
      onUpdate(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch {
        // Logged
      }
    }
  );
}

export async function createAtomicBooking(
  rawDraft: BookingDraft,
  selectedServices: ServiceItem[],
  stylist: Stylist
): Promise<BookingRecord> {
  const draft = sanitizeDraft(rawDraft);
  const primaryService = selectedServices[0];
  if (!primaryService) {
    throw new Error('At least one service must be selected.');
  }

  const slotKey = buildSlotKey(draft.date, draft.stylistId, draft.timeSlot);
  const bookingRef = generateBookingRef();
  const bookingId = `bk_${slotKey}_${bookingRef.slice(4).toLowerCase()}`;

  const currentUser = auth.currentUser;
  const ownerId =
    currentUser && currentUser.emailVerified ? currentUser.uid : 'guest';

  const serviceIds = selectedServices.map((s) => s.id).slice(0, 9);
  const combinedServiceName = selectedServices
    .map((s) => s.name.en)
    .join(' + ')
    .slice(0, 240);
  const totalDurationMin = Math.min(
    960,
    selectedServices.reduce((sum, s) => sum + s.durationMin, 0)
  );
  const totalPriceInr = Math.min(
    250000,
    selectedServices.reduce((sum, s) => sum + s.priceInr, 0)
  );

  const slotLockRef = doc(db, 'slot_locks', slotKey);
  const bookingDocRef = doc(db, 'bookings', bookingId);

  const batch = writeBatch(db);
  batch.set(slotLockRef, {
    date: draft.date,
    timeSlot: draft.timeSlot,
    stylistId: draft.stylistId,
    serviceId: primaryService.id,
    status: 'booked',
    ownerId,
    createdAt: serverTimestamp(),
  });

  batch.set(bookingDocRef, {
    bookingRef,
    slotKey,
    serviceId: primaryService.id,
    serviceIds,
    serviceName: combinedServiceName,
    stylistId: stylist.id,
    stylistName: stylist.name.slice(0, 80),
    date: draft.date,
    timeSlot: draft.timeSlot,
    durationMin: totalDurationMin,
    priceInr: totalPriceInr,
    guestName: draft.guestName,
    guestPhone: draft.guestPhone,
    guestEmail: draft.guestEmail,
    notes: draft.notes,
    language: draft.language,
    status: 'confirmed',
    userId: ownerId,
    createdAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `bookings/${bookingId}`);
  }

  return {
    id: bookingId,
    bookingRef,
    slotKey,
    serviceId: primaryService.id,
    serviceIds,
    serviceName: combinedServiceName,
    stylistId: stylist.id,
    stylistName: stylist.name,
    date: draft.date,
    timeSlot: draft.timeSlot,
    durationMin: totalDurationMin,
    priceInr: totalPriceInr,
    guestName: draft.guestName,
    guestPhone: draft.guestPhone,
    guestEmail: draft.guestEmail,
    notes: draft.notes,
    language: draft.language,
    status: 'confirmed',
    userId: ownerId,
  };
}

export async function cancelOwnBooking(booking: BookingRecord): Promise<void> {
  const batch = writeBatch(db);
  batch.update(doc(db, 'bookings', booking.id), {
    status: 'cancelled',
    updatedAt: serverTimestamp(),
  });
  batch.delete(doc(db, 'slot_locks', booking.slotKey));

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `bookings/${booking.id}`);
  }
}
