import { test, expect, openEntity, expandCard, valuesOf } from './_support/entity';

// New (live-UI review 2026-10-14). Data quality on the first card: Created and Updated are real dates (Updated is not before Created), every
// "Assigned" date is a real date, contact e-mails are well formed, and no field shows a broken value (undefined, null, NaN, Invalid Date).
test('BE-ENT-CARD-10-DATES-AND-CONTACTS-ARE-VALID Created, Updated and Assigned dates are real dates, contact e-mails are well formed and no value is broken', async ({ page }) => {
  await openEntity(page);
  const text = await expandCard(page, 0);
  const v = valuesOf(text, ['Created', 'Updated']);
  const created = Date.parse(v.Created);
  const updated = Date.parse(v.Updated);
  expect(Number.isNaN(created), `Created "${v.Created}" is a date`).toBe(false);
  expect(Number.isNaN(updated), `Updated "${v.Updated}" is a date`).toBe(false);
  expect(updated, 'Updated is not before Created').toBeGreaterThanOrEqual(created);

  const assigned = [...text.matchAll(/Assigned\s*:\s*\n?\s*([A-Za-z]{3} \d{1,2}, \d{4})/g)].map((m) => m[1]);
  expect(assigned.length, 'at least one verifier with an assigned date').toBeGreaterThan(0);
  for (const a of assigned) expect(Number.isNaN(Date.parse(a)), `Assigned "${a}" is a date`).toBe(false);

  const emails = text.match(/[^\s@|]+@[^\s@|]+/g) ?? [];
  expect(emails.length, 'contact e-mails are shown').toBeGreaterThan(0);
  for (const e of emails) expect(e, 'e-mail format').toMatch(/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/);
  expect(text, 'no broken values').not.toMatch(/undefined|\bnull\b|NaN|Invalid Date/);
});
