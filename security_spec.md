# D' Color Nation — Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **PII Isolation (Split Collection)**: Guest contact fields (`guestName`, `guestPhone`, `guestEmail`, `notes`) reside exclusively in `/bookings/{bookingId}`. Real-time schedule availability is exposed strictly via `/slot_locks/{slotKey}` containing zero PII (`date`, `timeSlot`, `stylistId`, `serviceId`, `status`, `ownerId`, `createdAt`).
2. **Double-Booking Prevention**: `/slot_locks/{slotKey}` uses a deterministic composite key (`{date}_{stylistId}_{HHMM}`). Only `create` is permitted on non-existent locks; updates are forbidden.
3. **Atomic Pairing (`existsAfter`)**: Creating a `/bookings/{bookingId}` document requires `existsAfter(/databases/$(database)/documents/slot_locks/$(incoming().slotKey))` so no booking can exist without an active real-time slot lock in the same atomic batch.
4. **Identity Integrity**: Authenticated writers must bind `userId == request.auth.uid` and `ownerId == request.auth.uid` (with `email_verified == true`). Unauthenticated guest bookings must explicitly set `userId == 'guest'` and `ownerId == 'guest'` and can never read back `/bookings/{bookingId}`.
5. **Terminal State Locking**: Once a booking's `status` transitions to `'cancelled'` or `'completed'`, non-admin users cannot mutate it further.
6. **Temporal Integrity**: `createdAt` on create and `updatedAt` on update must strictly equal `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection on Booking Create**: Adding `isAdmin: true` or `discountPct: 100` alongside valid booking fields -> MUST BE DENIED (`hasOnly`).
2. **PII Blanket Read by Unauthenticated Guest**: `get` or `list` on `/bookings` without auth -> MUST BE DENIED.
3. **Cross-User PII Read**: Signed-in User B reading User A's `/bookings/{id}` -> MUST BE DENIED.
4. **Identity Spoofing on Guest/User Create**: Unauthenticated guest setting `userId: 'victim-uid'` instead of `'guest'`, or User B setting `userId: 'user-a'` -> MUST BE DENIED.
5. **Orphaned Booking (Missing Atomic Slot Lock)**: Writing `/bookings/{id}` without creating `/slot_locks/{slotKey}` in the same batch -> MUST BE DENIED (`existsAfter`).
6. **Resource Poisoning via Oversized Document ID**: Creating `/slot_locks/` with a 200-char or symbol-injected ID -> MUST BE DENIED (`isValidId`).
7. **Timestamp Forgery**: Providing a past/future client timestamp for `createdAt` instead of `request.time` -> MUST BE DENIED.
8. **Value Poisoning on Update**: Owner updating `status` to `'hacked'` or modifying `priceInr` during cancellation -> MUST BE DENIED (`isValidBooking` + `affectedKeys().hasOnly(['status', 'updatedAt'])`).
9. **Terminal State Re-Opening**: Owner attempting to change a `'cancelled'` booking back to `'confirmed'` -> MUST BE DENIED.
10. **Email Spoofing Admin Bypass**: Token with admin email but `email_verified: false` -> MUST BE DENIED.
11. **Slot Lock Sabotage**: Guest or User B deleting or overwriting User A's `/slot_locks/{slotKey}` -> MUST BE DENIED.
12. **Privilege Escalation on `/admins/{uid}`**: Client writing to `/admins/{theirUid}` to grant themselves admin privileges -> MUST BE DENIED.
