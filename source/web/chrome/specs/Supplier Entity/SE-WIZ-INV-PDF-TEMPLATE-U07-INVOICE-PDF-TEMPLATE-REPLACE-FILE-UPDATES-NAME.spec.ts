import { test, expect, openWizardAt, expectNoWrites, file, chooseFile, SLOTS, slotName } from './_support/wizard';

// New (UI gap review 2026-10-14). The file box can be used again without clearing it first (scan answered locally).
test("SE-WIZ-INV-PDF-TEMPLATE-U07-INVOICE-PDF-TEMPLATE-REPLACE-FILE-UPDATES-NAME Choosing a second file for Invoice PDF Template replaces the first and shows the new file name", async ({ page }) => {
  const S = SLOTS.invpdf;
  const w = await openWizardAt(page, S.step);
  await chooseFile(w, S.input, S.good('first-file.pdf'));
  expect(await slotName(page, S), 'first file shown').toBe('first-file.pdf');
  await chooseFile(w, S.input, S.good('second-file.pdf'));
  expect(await slotName(page, S), 'the second file replaces the first').toBe('second-file.pdf');
  expectNoWrites(w);
});
