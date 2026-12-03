import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// New (live-UI review 2026-10-14). LIVE message: "Number of Entities is required."
test("SE-WIZ-BIZ-OUTLETS-02-EMPTY-OUTLETS-REJECTED An empty Number of Entities shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { numberOfOutlets: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "numberOfOutlets"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
