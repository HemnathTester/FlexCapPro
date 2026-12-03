import { test, expect, openWizardAt, expectNoWrites, file, chooseFile, SLOTS, slotName } from './_support/wizard';

// New (UI gap review 2026-10-14). The file box can be used again without clearing it first (scan answered locally).
test("BE-WIZ-PAY-U07-PAYMENT-FILE-TEMPLATE-REPLACE-FILE-UPDATES-NAME Choosing a second file for Payment File Template (CSV) replaces the first and shows the new file name", async ({ page }) => {
  const S = SLOTS.paycsv;
  const w = await openWizardAt(page, S.step);
  await chooseFile(w, S.input, S.good('first-file.csv'));
  expect(await slotName(page, S), 'first file shown').toBe('first-file.csv');
  await chooseFile(w, S.input, S.good('second-file.csv'));
  expect(await slotName(page, S), 'the second file replaces the first').toBe('second-file.csv');
  expectNoWrites(w);
});
