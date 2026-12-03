import { test, expect, submitAdd, openAdd, dialogText, guardCreate } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-ADD-06-EMPTY-SUBMIT-LISTS-EVERY-MANDATORY-FIELD Pressing Add Supplier on the empty pop-up names the six mandatory fields and sends nothing", async ({ page }) => {
  const seen = await guardCreate(page, 'abort');
  await openAdd(page);
  await submitAdd(page).click();
  await page.waitForTimeout(1200);
  const text = await dialogText(page);
  for (const m of ['Supplier Business Name is required.', 'Supplier Commercial License Number is required.', 'Supplier TRN Number is required.', 'Supplier Unique ID is required.', 'Supplier Email is required.', 'Country is required.']) expect(text, m).toContain(m);
  expect(seen).toEqual([]);
});
