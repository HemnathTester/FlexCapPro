import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_SH_IDCOPY_U06. LIVE: Allowed formats on the live field: PDF, JPG, JPEG, PNG (the manual says PDF, JPG, JPEG).
test("SE-WIZ-SH-IDCOPY-U06-STAKEHOLDER-ID-COPY-CORRUPT-FILE-REJECTED A corrupted file is rejected for Stakeholder ID Copy with a clear message @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  w.realScan = true;
  const r = await chooseFile(w, "#idCopyInput", file.corrupt("se-corrupt.pdf", "application/pdf"));
  expect(r.attached, 'the corrupted file is not attached').toBe('');
  expect(r.messages.length, 'a message explains the rejection').toBeGreaterThan(0);
  expect(r.messages.join(' '), 'plain language, no technical text').not.toMatch(/exception|stack|undefined|<html/i);
  expectNoWrites(w);
});
