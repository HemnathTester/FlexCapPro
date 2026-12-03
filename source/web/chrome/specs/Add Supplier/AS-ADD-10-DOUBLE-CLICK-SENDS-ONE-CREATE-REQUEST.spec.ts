import { test, expect, newSupplier, submitAdd, openAdd, fillAdd, guardCreate } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21). VERIFIED 2026-10-21: a double-click sends two requests.
test("AS-ADD-10-DOUBLE-CLICK-SENDS-ONE-CREATE-REQUEST Double-clicking Add Supplier sends one create request, not two @known-defect", async ({ page }) => {
  const seen = await guardCreate(page, 'fake');
  await openAdd(page);
  await fillAdd(page, newSupplier());
  await submitAdd(page).dblclick();
  await page.waitForTimeout(2500);
  expect(seen.length, 'create requests sent').toBe(1);
});
