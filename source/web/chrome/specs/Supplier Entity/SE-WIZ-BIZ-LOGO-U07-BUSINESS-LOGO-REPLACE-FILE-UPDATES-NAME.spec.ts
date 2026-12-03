import { test, expect, openWizardAt, expectNoWrites, file, chooseFile, SLOTS, slotName } from './_support/wizard';

// New (UI gap review 2026-10-14). The file box can be used again without clearing it first (scan answered locally).
test("SE-WIZ-BIZ-LOGO-U07-BUSINESS-LOGO-REPLACE-FILE-UPDATES-NAME Choosing a second file for Business Logo replaces the first and shows the new file name", async ({ page }) => {
  const S = SLOTS.logo;
  const w = await openWizardAt(page, S.step);
  await chooseFile(w, S.input, S.good('first-file.png'));
  expect(await slotName(page, S), 'first file shown').toBe('first-file.png');
  await chooseFile(w, S.input, S.good('second-file.png'));
  expect(await slotName(page, S), 'the second file replaces the first').toBe('second-file.png');
  expectNoWrites(w);
});
