import { test, expect, newSupplier, rid, openSuppliers, supplierNames, submitAdd, openAdd, fillAdd } from '../_support/supplier';
// Manual: TC-VAL-019.
test("AS-VAL-13-SPECIAL-CHARACTERS-IN-BUSINESS-NAME-ARE-REFUSED-OR-CLEANED The name @@@### is refused or cleaned, not stored as typed @known-defect", async ({ page }) => {
  test.fixme(true, "NOT EXECUTED: when it fails the supplier is really created, and a created supplier cannot be deleted in UAT. VERIFIED 2026-10-21 (once, by hand): the name \"@@@###mvhprwc7\" was accepted and stored as typed (KI-AS-012).");
  const s = newSupplier({ businessLegalName: '@@@###' + rid() });
  await openAdd(page);
  await fillAdd(page, s);
  const [res] = await Promise.all([page.waitForResponse((r) => /supplierCreationByBuyer/.test(r.url()), { timeout: 20000 }), submitAdd(page).click()]);
  const body = await res.json();
  if (body.status === 'SUCCESS') {
    await openSuppliers(page);
    expect(await supplierNames(page), 'the name was stored as typed').not.toContain(s.businessLegalName);
  }
});
