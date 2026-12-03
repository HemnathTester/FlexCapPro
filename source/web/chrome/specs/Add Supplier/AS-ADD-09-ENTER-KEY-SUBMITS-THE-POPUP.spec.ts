import { test, expect, newSupplier, FIELD, openAdd, fillAdd, guardCreate } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21). Checked locally: the create request is answered by the test, so no (permanent) supplier is created.
test("AS-ADD-09-ENTER-KEY-SUBMITS-THE-POPUP Pressing Enter in the last field sends the Add Supplier request once", async ({ page }) => {
  const seen = await guardCreate(page, 'fake');
  await openAdd(page);
  await fillAdd(page, newSupplier());
  await page.locator(FIELD.country).press('Enter');
  await expect.poll(() => seen.length, { timeout: 8000 }).toBe(1);
});
