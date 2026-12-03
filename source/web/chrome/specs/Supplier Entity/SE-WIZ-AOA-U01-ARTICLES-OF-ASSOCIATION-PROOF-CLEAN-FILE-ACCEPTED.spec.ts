import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_AOA_U01.
test("SE-WIZ-AOA-U01-ARTICLES-OF-ASSOCIATION-PROOF-CLEAN-FILE-ACCEPTED A clean file is scanned and accepted for Articles of Association Proof", async ({ page }) => {
  const w = await openWizardAt(page, 'aoa');
  w.realScan = true;
  const f = file.pdf("se-clean.pdf");
  const r = await chooseFile(w, "input[type=file]", f);
  expect(r.scanned, 'the virus scan ran').toBe(true);
  expect(r.attached, 'the file name is shown').toBe(f.name);
  expect(r.messages.filter((m) => !/max size|allowed formats/i.test(m)), 'no error message').toEqual([]);
  expectNoWrites(w);
});
