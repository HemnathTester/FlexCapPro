import { test, expect, openWizardAt, expectNoWrites, allErrors, proceed, advanced } from './_support/wizard';

// Manual: TC_COMP_02.
test("BE-WIZ-COMP-02-INCOMPLETE-DECLARATIONS-BLOCKED With the compliance declarations unanswered the step cannot be completed and a message says why @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'comp');
  const before = w.saves.length;
  await proceed(w);
  expect(advanced(w, before), 'unanswered declarations cannot be passed').toBe(false);
  const message = [...(await allErrors(page)), ...(await page.locator('.swal2-popup:visible').allInnerTexts())].join(' | ');
  expect(message, 'a message says what is missing').not.toBe('');
  // Partly answered
  await page.locator('input[formcontrolname=pepDeclaration]').nth(1).check({ force: true });
  await proceed(w);
  expect(advanced(w, before), 'partly answered declarations cannot be passed').toBe(false);
  expectNoWrites(w);
});
