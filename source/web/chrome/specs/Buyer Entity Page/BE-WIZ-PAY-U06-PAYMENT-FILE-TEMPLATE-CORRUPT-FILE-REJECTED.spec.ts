import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_INV_CSV_TEMPLATE_U06. LIVE: Allowed format: CSV only.
test("BE-WIZ-PAY-U06-PAYMENT-FILE-TEMPLATE-CORRUPT-FILE-REJECTED A corrupted file is rejected for Payment File Template (CSV) with a clear message @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'pay');
  w.realScan = true;
  const r = await chooseFile(w, "#invoiceCsvTemplate", file.corrupt("be-corrupt.csv", "text/csv"));
  expect(r.attached, 'the corrupted file is not attached').toBe('');
  expect(r.messages.length, 'a message explains the rejection').toBeGreaterThan(0);
  expect(r.messages.join(' '), 'plain language, no technical text').not.toMatch(/exception|stack|undefined|<html/i);
  expectNoWrites(w);
});
