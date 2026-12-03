import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf } from './_support/wizard';

// Manual: TC_SH_NAME_04. LIVE: The field holds at most 50 characters. Errors appear when ADD STAKEHOLDER is pressed.
test("BE-WIZ-SH-NAME-04-STAKEHOLDER-NAME-MAX-LENGTH-ENFORCED Stakeholder Name cannot be longer than its limit of 50 characters", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await setValue(page, "name", 'A'.repeat(300));
  const shown = await valueOf(page, "name");
  const message = await errorText(page, "name");
  expect(shown.length <= 50 || message !== '', `the field must stop at 50 characters or show a message (it holds ${shown.length})`).toBe(true);
  expectNoWrites(w);
});
