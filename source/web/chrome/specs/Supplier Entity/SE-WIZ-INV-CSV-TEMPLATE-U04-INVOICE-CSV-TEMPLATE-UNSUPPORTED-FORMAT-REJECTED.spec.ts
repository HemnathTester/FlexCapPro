import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_INV_CSV_TEMPLATE_U04. LIVE: Allowed format: CSV only.
test("SE-WIZ-INV-CSV-TEMPLATE-U04-INVOICE-CSV-TEMPLATE-UNSUPPORTED-FORMAT-REJECTED A file in an unsupported format (.exe) is rejected for Invoice CSV Template with a message naming the allowed formats", async ({ page }) => {
  const w = await openWizardAt(page, 'inv');
  w.realScan = true;
  const r = await chooseFile(w, "#invoiceCsvTemplate", file.exe());
  expect(r.attached, 'the file is not attached').toBe('');
  expect(r.messages.join(' '), 'a message naming the allowed formats (CSV)').toMatch(/csv|format/i);
  expectNoWrites(w);
});
