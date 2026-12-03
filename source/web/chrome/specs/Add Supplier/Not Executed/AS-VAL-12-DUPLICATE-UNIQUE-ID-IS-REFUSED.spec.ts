import { test, expect, SHARED_UID, newSupplier, submitAdd, openAdd, fillAdd } from '../_support/supplier';
// Manual: TC-VAL-018.
test("AS-VAL-12-DUPLICATE-UNIQUE-ID-IS-REFUSED A Unique ID that already belongs to a supplier is refused @known-defect", async ({ page }) => {
  test.fixme(true, "NOT EXECUTED: when it fails the supplier is really created, and a created supplier cannot be deleted in UAT, so every run would add a permanent QA supplier. VERIFIED 2026-10-21 (once, by hand): a supplier with the Unique ID of an existing one and a new Licence and TRN was ACCEPTED and created (KI-AS-011). The server only refuses a repeated Licence/TRN.");
  await openAdd(page);
  const s = newSupplier({ clientUid: SHARED_UID });
  await fillAdd(page, s);
  const [res] = await Promise.all([page.waitForResponse((r) => /supplierCreationByBuyer/.test(r.url()), { timeout: 20000 }), submitAdd(page).click()]);
  const body = await res.json();
  expect(body.status, 'a duplicate Unique ID is refused: ' + body.message).toBe('FAILURE');
});
