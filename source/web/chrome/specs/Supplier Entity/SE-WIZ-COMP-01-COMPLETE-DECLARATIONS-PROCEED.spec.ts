import { test, expect, openWizardAt, expectNoWrites, proceed, advanced, fillCompliance } from './_support/wizard';

// Manual: TC_COMP_01.
test("SE-WIZ-COMP-01-COMPLETE-DECLARATIONS-PROCEED Answering all compliance declarations lets the user proceed to Review & Submit", async ({ page }) => {
  const w = await openWizardAt(page, 'comp');
  await fillCompliance(w, 'No');
  const before = w.saves.length;
  await proceed(w);
  expect(advanced(w, before), 'the step is accepted').toBe(true);
  await expect(page.getByText('Review & Submit Your Onboarding')).toBeVisible();
  expectNoWrites(w);
});
