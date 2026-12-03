import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_AOA_U06.
test("SE-WIZ-AOA-U06-ARTICLES-OF-ASSOCIATION-PROOF-CORRUPT-FILE-REJECTED A corrupted file is rejected for Articles of Association Proof with a clear message @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'aoa');
  w.realScan = true;
  const r = await chooseFile(w, "input[type=file]", file.corrupt("se-corrupt.pdf", "application/pdf"));
  expect(r.attached, 'the corrupted file is not attached').toBe('');
  expect(r.messages.length, 'a message explains the rejection').toBeGreaterThan(0);
  expect(r.messages.join(' '), 'plain language, no technical text').not.toMatch(/exception|stack|undefined|<html/i);
  expectNoWrites(w);
});
