import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_BIZ_LOGO_U05. LIVE: Allowed formats: JPG, JPEG, PNG. The field is a click-to-choose box; the file name appears inside it.
test("SE-WIZ-BIZ-LOGO-U05-BUSINESS-LOGO-OVERSIZE-REJECTED A file larger than 1 MB is rejected for Business Logo with a size message", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  w.realScan = true;
  const r = await chooseFile(w, "input[type=file]", file.big("se-big.png", "image/png"));
  expect(r.attached, 'the oversized file is not attached').toBe('');
  expect(r.messages.join(' '), 'a message about the 1 MB limit').toMatch(/1\s*MB|size/i);
  expectNoWrites(w);
});
