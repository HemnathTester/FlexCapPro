import { test, expect, openDashboard, section, chartDrawn, pick, BUYER_ID, apiGet } from './_support/dash';
// Manual: TC_CALC_AVGPAYDAYS_02. Uses the shared QA supplier of the Add Supplier module (no invoices).
test("BD-CAL-17-SUPPLIER-WITHOUT-SETTLED-INVOICES-GIVES-NO-NAN For a supplier with no settled invoices Avg Pay Days is not NaN and the block shows no error @known-defect", async ({ page }) => {
  const j = await apiGet(page, '/auth/dashboard/credit-review?supplierBusinessId=1135&buyerBusinessId=' + BUYER_ID + '&relationshipManagerId=&year=&regionId=1');
  expect(JSON.stringify(j)).not.toMatch(/NaN|Infinity|undefined/);
  await openDashboard(page);
  await pick(page, 'creditReview', 'ALL SUPPLIERS', 'QA-AUTO-SUP-a-mvhpn835');
  expect(await chartDrawn(page, 'creditReview')).toBe(true);
  expect((await section(page, 'creditReview').innerText()).replace(/\s+/g, ' ')).not.toMatch(/NaN|undefined|error/i);
});
