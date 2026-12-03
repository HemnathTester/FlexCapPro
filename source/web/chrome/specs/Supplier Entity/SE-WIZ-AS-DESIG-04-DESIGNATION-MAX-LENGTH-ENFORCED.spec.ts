import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf } from './_support/wizard';

// Manual: TC_AS_DESIG_04.
test("SE-WIZ-AS-DESIG-04-DESIGNATION-MAX-LENGTH-ENFORCED Designation cannot be longer than its limit of 50 characters", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await setValue(page, "designation", 'A'.repeat(300));
  const shown = await valueOf(page, "designation");
  const message = await errorText(page, "designation");
  expect(shown.length <= 50 || message !== '', `the field must stop at 50 characters or show a message (it holds ${shown.length})`).toBe(true);
  expectNoWrites(w);
});
