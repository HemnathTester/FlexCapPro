import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_BIZ_LOGO_U06. LIVE: Allowed formats: JPG, JPEG, PNG. The field is a click-to-choose box; the file name appears inside it.
test("BE-WIZ-BIZ-LOGO-U06-BUSINESS-LOGO-CORRUPT-FILE-REJECTED A corrupted file is rejected for Business Logo with a clear message @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  w.realScan = true;
  const r = await chooseFile(w, "input[type=file]", file.corrupt("be-corrupt.png", "image/png"));
  expect(r.attached, 'the corrupted file is not attached').toBe('');
  expect(r.messages.length, 'a message explains the rejection').toBeGreaterThan(0);
  expect(r.messages.join(' '), 'plain language, no technical text').not.toMatch(/exception|stack|undefined|<html/i);
  expectNoWrites(w);
});
