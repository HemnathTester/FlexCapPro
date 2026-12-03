import { test, expect, FIELD, openAdd } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-ADD-04-POPUP-FIELDS-HAVE-MARKERS-AND-LIMITS Every field of the pop-up is marked mandatory and Business Name, Licence and TRN stop at 80, 30 and 30 characters", async ({ page }) => {
  await openAdd(page);
  for (const ph of ['Supplier Business Name*', 'Supplier Commercial License No.*', 'Supplier TRN Number*', 'Supplier Unique ID*', 'Supplier Email*', 'Country*']) await expect(page.getByPlaceholder(ph, { exact: true }), ph).toBeVisible();
  await expect(page.locator(FIELD.name)).toHaveAttribute('maxlength', '80');
  await expect(page.locator(FIELD.license)).toHaveAttribute('maxlength', '30');
  await expect(page.locator(FIELD.trn)).toHaveAttribute('maxlength', '30');
});
