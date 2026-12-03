import { test, expect, openWizardAt, expectNoWrites, proceed, advanced } from './_support/wizard';

// New (live-UI review 2026-10-14). Each of the three compliance questions is required on its own: with Sanctions question A unanswered and the other two answered No, the step cannot be completed.
test("SE-WIZ-COMP-08-UNANSWERED-SANCTIONS-A-BLOCKS-STEP Leaving Sanctions question A unanswered blocks the step even when the other two are answered", async ({ page }) => {
  const w = await openWizardAt(page, 'comp');
  for (const name of ['pepDeclaration', 'sanctionB']) await page.locator(`input[formcontrolname=${name}]`).nth(1).check({ force: true });
  const before = w.saves.length;
  await proceed(w);
  expect(advanced(w, before), 'Sanctions question A unanswered cannot be passed').toBe(false);
  await expect(page.getByText('Review & Submit Your Onboarding')).toHaveCount(0);
  await page.locator('input[formcontrolname=sanctionA]').nth(1).check({ force: true });
  await proceed(w);
  expect(advanced(w, before), 'answered, the step is accepted').toBe(true);
  expectNoWrites(w);
});
