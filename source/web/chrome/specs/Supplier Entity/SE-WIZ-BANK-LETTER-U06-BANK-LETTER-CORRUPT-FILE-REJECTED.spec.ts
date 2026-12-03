import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_BANK_LETTER_U06.
test("SE-WIZ-BANK-LETTER-U06-BANK-LETTER-CORRUPT-FILE-REJECTED A corrupted file is rejected for Bank Letter with a clear message @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  w.realScan = true;
  const r = await chooseFile(w, "input[type=file]", file.corrupt("se-corrupt.pdf", "application/pdf"));
  expect(r.attached, 'the corrupted file is not attached').toBe('');
  expect(r.messages.length, 'a message explains the rejection').toBeGreaterThan(0);
  expect(r.messages.join(' '), 'plain language, no technical text').not.toMatch(/exception|stack|undefined|<html/i);
  expectNoWrites(w);
});
