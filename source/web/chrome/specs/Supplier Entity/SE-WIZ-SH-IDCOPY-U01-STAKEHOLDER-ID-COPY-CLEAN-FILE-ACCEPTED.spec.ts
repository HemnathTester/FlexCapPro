import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_SH_IDCOPY_U01. LIVE: Allowed formats on the live field: PDF, JPG, JPEG, PNG (the manual says PDF, JPG, JPEG).
test("SE-WIZ-SH-IDCOPY-U01-STAKEHOLDER-ID-COPY-CLEAN-FILE-ACCEPTED A clean file is scanned and accepted for Stakeholder ID Copy", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  w.realScan = true;
  const f = file.pdf("se-clean.pdf");
  const r = await chooseFile(w, "#idCopyInput", f);
  expect(r.scanned, 'the virus scan ran').toBe(true);
  expect(r.attached, 'the file name is shown').toBe(f.name);
  expect(r.messages.filter((m) => !/max size|allowed formats/i.test(m)), 'no error message').toEqual([]);
  expectNoWrites(w);
});
