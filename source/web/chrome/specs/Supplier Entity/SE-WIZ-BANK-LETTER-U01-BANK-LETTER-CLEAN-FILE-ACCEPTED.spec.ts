import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_BANK_LETTER_U01.
test("SE-WIZ-BANK-LETTER-U01-BANK-LETTER-CLEAN-FILE-ACCEPTED A clean file is scanned and accepted for Bank Letter", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  w.realScan = true;
  const f = file.pdf("se-clean.pdf");
  const r = await chooseFile(w, "input[type=file]", f);
  expect(r.scanned, 'the virus scan ran').toBe(true);
  expect(r.attached, 'the file name is shown').toBe(f.name);
  expect(r.messages.filter((m) => !/max size|allowed formats/i.test(m)), 'no error message').toEqual([]);
  expectNoWrites(w);
});
