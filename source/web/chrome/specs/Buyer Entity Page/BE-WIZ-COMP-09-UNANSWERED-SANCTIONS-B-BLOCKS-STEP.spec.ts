import { test, expect, openWizardAt, expectNoWrites, proceed, advanced } from './_support/wizard';

// New (live-UI review 2026-10-14). Each of the three compliance questions is required on its own: with Sanctions question B unanswered and the other two answered No, the step cannot be completed.
test("BE-WIZ-COMP-09-UNANSWERED-SANCTIONS-B-BLOCKS-STEP Leaving Sanctions question B unanswered blocks the step even when the other two are answered", async ({ page }) => {
  const w = await openWizardAt(page, 'comp');
  for (const name of ['pepDeclaration', 'sanctionA']) await page.locator(`input[formcontrolname=${name}]`).nth(1).check({ force: true });
  const before = w.saves.length;
  await proceed(w);
  expect(advanced(w, before), 'Sanctions question B unanswered cannot be passed').toBe(false);
  await expect(page.getByText('Review & Submit Your Onboarding')).toHaveCount(0);
  await page.locator('input[formcontrolname=sanctionB]').nth(1).check({ force: true });
  await proceed(w);
  expect(advanced(w, before), 'answered, the step is accepted').toBe(true);
  expectNoWrites(w);
});
