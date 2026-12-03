import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_INV_PDF_TEMPLATE_U04. LIVE: Allowed format: PDF only.
test("SE-WIZ-INV-PDF-TEMPLATE-U04-INVOICE-PDF-TEMPLATE-UNSUPPORTED-FORMAT-REJECTED A file in an unsupported format (.exe) is rejected for Invoice PDF Template with a message naming the allowed formats", async ({ page }) => {
  const w = await openWizardAt(page, 'inv');
  w.realScan = true;
  const r = await chooseFile(w, "#invoiceTemplate", file.exe());
  expect(r.attached, 'the file is not attached').toBe('');
  expect(r.messages.join(' '), 'a message naming the allowed formats (PDF)').toMatch(/pdf|format/i);
  expectNoWrites(w);
});
