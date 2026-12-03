import { test, expect, openWizardAt, expectNoWrites, allErrors, proceed, advanced } from './_support/wizard';

// Manual: TC_SH_MIN01.
test("BE-WIZ-SH-MIN01-AT-LEAST-ONE-STAKEHOLDER-REQUIRED With no stakeholder added the step cannot be completed and a message asks for one", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  const before = w.saves.length;
  await proceed(w);
  const message = [...(await allErrors(page)), ...(await page.locator('.swal2-popup:visible').allInnerTexts())].join(' | ');
  expect(advanced(w, before), 'the step cannot be completed without a stakeholder').toBe(false);
  expect(message, 'a message asks for a stakeholder').toMatch(/stakeholder/i);
  expectNoWrites(w);
});
