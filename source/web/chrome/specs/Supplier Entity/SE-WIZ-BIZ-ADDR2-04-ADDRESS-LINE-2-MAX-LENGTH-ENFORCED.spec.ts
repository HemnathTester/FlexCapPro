import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf } from './_support/wizard';

// Manual: TC_BIZ_ADDR2_04. LIVE: Address Line 2 is optional (no "*"), so there is no empty case.
test("SE-WIZ-BIZ-ADDR2-04-ADDRESS-LINE-2-MAX-LENGTH-ENFORCED Address Line 2 cannot be longer than its limit of 150 characters", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "address2", 'A'.repeat(300));
  const shown = await valueOf(page, "address2");
  const message = await errorText(page, "address2");
  expect(shown.length <= 150 || message !== '', `the field must stop at 150 characters or show a message (it holds ${shown.length})`).toBe(true);
  expectNoWrites(w);
});
