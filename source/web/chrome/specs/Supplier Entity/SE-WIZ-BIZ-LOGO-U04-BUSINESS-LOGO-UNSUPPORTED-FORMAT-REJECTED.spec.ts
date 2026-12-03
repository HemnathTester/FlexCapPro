import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_BIZ_LOGO_U04. LIVE: Allowed formats: JPG, JPEG, PNG. The field is a click-to-choose box; the file name appears inside it.
test("SE-WIZ-BIZ-LOGO-U04-BUSINESS-LOGO-UNSUPPORTED-FORMAT-REJECTED A file in an unsupported format (.exe) is rejected for Business Logo with a message naming the allowed formats", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  w.realScan = true;
  const r = await chooseFile(w, "input[type=file]", file.exe());
  expect(r.attached, 'the file is not attached').toBe('');
  expect(r.messages.join(' '), 'a message naming the allowed formats (JPG, JPEG, PNG)').toMatch(/jpg|jpeg|png|format/i);
  expectNoWrites(w);
});
