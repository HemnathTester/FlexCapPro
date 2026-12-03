import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_BIZ_LOGO_U01. LIVE: Allowed formats: JPG, JPEG, PNG. The field is a click-to-choose box; the file name appears inside it.
test("BE-WIZ-BIZ-LOGO-U01-BUSINESS-LOGO-CLEAN-FILE-ACCEPTED A clean file is scanned and accepted for Business Logo", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  w.realScan = true;
  const f = file.png("be-clean.png");
  const r = await chooseFile(w, "input[type=file]", f);
  expect(r.scanned, 'the virus scan ran').toBe(true);
  expect(r.attached, 'the file name is shown').toBe(f.name);
  expect(r.messages.filter((m) => !/max size|allowed formats/i.test(m)), 'no error message').toEqual([]);
  expectNoWrites(w);
});
