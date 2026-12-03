import { test, expect, openWizardAt, expectNoWrites, file, chooseFile, SLOTS, slotName } from './_support/wizard';

// New (UI gap review 2026-10-14). The file box can be used again without clearing it first (scan answered locally).
test("SE-WIZ-INV-CSV-TEMPLATE-U07-INVOICE-CSV-TEMPLATE-REPLACE-FILE-UPDATES-NAME Choosing a second file for Invoice CSV Template replaces the first and shows the new file name", async ({ page }) => {
  const S = SLOTS.invcsv;
  const w = await openWizardAt(page, S.step);
  await chooseFile(w, S.input, S.good('first-file.csv'));
  expect(await slotName(page, S), 'first file shown').toBe('first-file.csv');
  await chooseFile(w, S.input, S.good('second-file.csv'));
  expect(await slotName(page, S), 'the second file replaces the first').toBe('second-file.csv');
  expectNoWrites(w);
});
