import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf } from './_support/wizard';

// Manual: TC_BIZ_CITY_04.
test("BE-WIZ-BIZ-CITY-04-CITY-MAX-LENGTH-ENFORCED City cannot be longer than its limit of 100 characters", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "city", 'A'.repeat(300));
  const shown = await valueOf(page, "city");
  const message = await errorText(page, "city");
  expect(shown.length <= 100 || message !== '', `the field must stop at 100 characters or show a message (it holds ${shown.length})`).toBe(true);
  expectNoWrites(w);
});
