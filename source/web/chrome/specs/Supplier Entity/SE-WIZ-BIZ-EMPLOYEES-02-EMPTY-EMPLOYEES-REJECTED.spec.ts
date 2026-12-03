import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// New (live-UI review 2026-10-14). LIVE message: "Number of Employees is required."
test("SE-WIZ-BIZ-EMPLOYEES-02-EMPTY-EMPLOYEES-REJECTED An empty Number of Employees shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { numberOfEmployees: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "numberOfEmployees"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
