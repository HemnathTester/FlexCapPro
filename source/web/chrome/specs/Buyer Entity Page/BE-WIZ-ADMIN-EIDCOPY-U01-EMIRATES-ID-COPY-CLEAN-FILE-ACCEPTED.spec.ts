import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_ADMIN_EIDCOPY_U01.
test("BE-WIZ-ADMIN-EIDCOPY-U01-EMIRATES-ID-COPY-CLEAN-FILE-ACCEPTED A clean file is scanned and accepted for Emirates ID Copy", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  w.realScan = true;
  const f = file.pdf("be-clean.pdf");
  const r = await chooseFile(w, "#file-adminDoc", f);
  expect(r.scanned, 'the virus scan ran').toBe(true);
  expect(r.attached, 'the file name is shown').toBe(f.name);
  expect(r.messages.filter((m) => !/max size|allowed formats/i.test(m)), 'no error message').toEqual([]);
  expectNoWrites(w);
});
