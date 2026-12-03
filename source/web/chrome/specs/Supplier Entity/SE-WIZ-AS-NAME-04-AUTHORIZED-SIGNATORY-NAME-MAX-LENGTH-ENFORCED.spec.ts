import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf } from './_support/wizard';

// Manual: TC_AS_NAME_04.
test("SE-WIZ-AS-NAME-04-AUTHORIZED-SIGNATORY-NAME-MAX-LENGTH-ENFORCED Authorized Signatory Name cannot be longer than its limit of 50 characters", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await setValue(page, "name", 'A'.repeat(300));
  const shown = await valueOf(page, "name");
  const message = await errorText(page, "name");
  expect(shown.length <= 50 || message !== '', `the field must stop at 50 characters or show a message (it holds ${shown.length})`).toBe(true);
  expectNoWrites(w);
});
