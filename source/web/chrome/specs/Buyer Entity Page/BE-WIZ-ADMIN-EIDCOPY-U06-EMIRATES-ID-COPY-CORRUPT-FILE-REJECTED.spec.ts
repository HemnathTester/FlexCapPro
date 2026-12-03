import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_ADMIN_EIDCOPY_U06.
test("BE-WIZ-ADMIN-EIDCOPY-U06-EMIRATES-ID-COPY-CORRUPT-FILE-REJECTED A corrupted file is rejected for Emirates ID Copy with a clear message @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  w.realScan = true;
  const r = await chooseFile(w, "#file-adminDoc", file.corrupt("be-corrupt.pdf", "application/pdf"));
  expect(r.attached, 'the corrupted file is not attached').toBe('');
  expect(r.messages.length, 'a message explains the rejection').toBeGreaterThan(0);
  expect(r.messages.join(' '), 'plain language, no technical text').not.toMatch(/exception|stack|undefined|<html/i);
  expectNoWrites(w);
});
