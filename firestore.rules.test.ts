import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
const blueprintPath = path.resolve(process.cwd(), 'firebase-blueprint.json');

test('firestore.rules enforces global default-deny and all blueprint collections', () => {
  const rules = fs.readFileSync(rulesPath, 'utf8');
  const blueprint = JSON.parse(fs.readFileSync(blueprintPath, 'utf8'));

  assert.match(rules, /rules_version\s*=\s*'2'/);
  assert.match(rules, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;/);

  for (const collectionPath of Object.keys(blueprint.firestore)) {
    const rootSegment = collectionPath.split('/').filter(Boolean)[0];
    assert.ok(
      rules.includes(`match /${rootSegment}/`),
      `Missing match block for blueprint collection: ${rootSegment}`
    );
  }
});

test('firestore.rules enforces Eight Pillars against Dirty Dozen attack classes', () => {
  const rules = fs.readFileSync(rulesPath, 'utf8');

  // 1. Shadow field protection (hasAll + hasOnly)
  assert.match(rules, /data\.keys\(\)\.hasAll\(/);
  assert.match(rules, /data\.keys\(\)\.hasOnly\(/);

  // 2. Atomic existsAfter pairing on booking create
  assert.match(rules, /existsAfter\(\/databases\/\$\(database\)\/documents\/slot_locks\/\$\(incoming\(\)\.slotKey\)\)/);

  // 3. PII isolation on bookings read/list (never blanket allow read)
  assert.doesNotMatch(rules, /match \/bookings\/\{bookingId\}[\s\S]*allow read:\s*if\s*true/);
  assert.match(rules, /resource\.data\.userId == request\.auth\.uid/);

  // 4. Email verification check for admin and authenticated mutations
  assert.match(rules, /request\.auth\.token\.email_verified == true/);

  // 5. Validation helper present in update block + affectedKeys allowlist + terminal lock
  assert.match(rules, /allow update:[\s\S]*isValidBooking\(incoming\(\)\)/);
  assert.match(rules, /affectedKeys\(\)\.hasOnly\(\['status', 'updatedAt'\]\)/);
  assert.match(rules, /existing\(\)\.status == 'confirmed'/);

  // 6. Temporal integrity via request.time
  assert.match(rules, /incoming\(\)\.createdAt == request\.time/);
  assert.match(rules, /incoming\(\)\.updatedAt == request\.time/);

  // 7. Path variable hardening
  assert.match(rules, /function isValidId\(id\)/);
  assert.match(rules, /isValidId\(slotKey\)/);
  assert.match(rules, /isValidId\(bookingId\)/);

  // 8. Admin collection locked against client writes
  assert.match(rules, /match \/admins\/\{uid\}[\s\S]*allow list, write: if false;/);
});
