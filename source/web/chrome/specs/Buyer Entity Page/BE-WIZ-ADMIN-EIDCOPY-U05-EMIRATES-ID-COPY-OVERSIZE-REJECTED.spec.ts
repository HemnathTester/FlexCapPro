import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_ADMIN_EIDCOPY_U05.
test("BE-WIZ-ADMIN-EIDCOPY-U05-EMIRATES-ID-COPY-OVERSIZE-REJECTED A file larger than 1 MB is rejected for Emirates ID Copy with a size message", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  w.realScan = true;
  const r = await chooseFile(w, "#file-adminDoc", file.big("be-big.pdf", "application/pdf"));
  expect(r.attached, 'the oversized file is not attached').toBe('');
  expect(r.messages.join(' '), 'a message about the 1 MB limit').toMatch(/1\s*MB|size/i);
  expectNoWrites(w);
});
