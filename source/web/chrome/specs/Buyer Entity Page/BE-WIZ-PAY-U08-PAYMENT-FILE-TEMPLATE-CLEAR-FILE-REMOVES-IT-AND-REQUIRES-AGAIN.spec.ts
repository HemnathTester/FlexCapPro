import { test, expect, openWizardAt, expectNoWrites, allErrors, file, SLOTS, slotName, slotClear } from './_support/wizard';

// New (UI gap review 2026-10-14). The x icon next to the file name must really remove the file (scan answered locally).
test("BE-WIZ-PAY-U08-PAYMENT-FILE-TEMPLATE-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN Clearing the file of Payment File Template (CSV) with the x icon removes it and the field is mandatory again @known-defect", async ({ page }) => {
  const S = SLOTS.paycsv;
  const w = await openWizardAt(page, S.step);
  await S.fill(w);
  expect(await slotName(page, S), 'a file is attached').not.toBe('');
  await slotClear(page, S).click();
  await page.waitForTimeout(500);
  expect(await slotName(page, S), 'the file is gone after the x').toBe('');
  const went = await S.submit(w);
  expect(went, 'the step cannot be completed without the file').toBe(false);
  expect((await allErrors(page)).some((e) => /required/i.test(e)), 'a "required" message shows').toBe(true);
  expectNoWrites(w);
});
