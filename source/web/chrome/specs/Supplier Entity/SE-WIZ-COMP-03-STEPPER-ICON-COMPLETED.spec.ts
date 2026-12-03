import { test, expect, openWizardAt, expectNoWrites, proceed, fillCompliance, stepState } from './_support/wizard';

// Manual: TC_COMP_03.
test("SE-WIZ-COMP-03-STEPPER-ICON-COMPLETED The Compliance step shows a completed indicator in the stepper once its declarations are answered", async ({ page }) => {
  const w = await openWizardAt(page, 'comp');
  const before = await stepState(page, 'Compliance');
  await fillCompliance(w, 'No');
  await proceed(w);
  await expect(page.getByText('Review & Submit Your Onboarding')).toBeVisible();
  const after = await stepState(page, 'Compliance');
  test.info().annotations.push({ type: 'observed', description: `Compliance step before: ${before}; after: ${after}` });
  expect(after, 'the indicator of the Compliance step changes to completed').not.toBe(before);
  expect(after).toMatch(/complete|done|success|check|green/i);
  expectNoWrites(w);
});
