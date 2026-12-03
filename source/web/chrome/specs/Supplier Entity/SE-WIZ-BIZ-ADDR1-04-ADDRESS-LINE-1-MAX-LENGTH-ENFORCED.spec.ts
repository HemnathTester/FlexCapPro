import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf } from './_support/wizard';

// Manual: TC_BIZ_ADDR1_04.
test("SE-WIZ-BIZ-ADDR1-04-ADDRESS-LINE-1-MAX-LENGTH-ENFORCED Address Line 1 cannot be longer than its limit of 150 characters", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "address1", 'A'.repeat(300));
  const shown = await valueOf(page, "address1");
  const message = await errorText(page, "address1");
  expect(shown.length <= 150 || message !== '', `the field must stop at 150 characters or show a message (it holds ${shown.length})`).toBe(true);
  expectNoWrites(w);
});
