import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_INV_PDF_TEMPLATE_U01. LIVE: Allowed format: PDF only.
test("SE-WIZ-INV-PDF-TEMPLATE-U01-INVOICE-PDF-TEMPLATE-CLEAN-FILE-ACCEPTED A clean file is scanned and accepted for Invoice PDF Template", async ({ page }) => {
  const w = await openWizardAt(page, 'inv');
  w.realScan = true;
  const f = file.pdf("se-clean.pdf");
  const r = await chooseFile(w, "#invoiceTemplate", f);
  expect(r.scanned, 'the virus scan ran').toBe(true);
  expect(r.attached, 'the file name is shown').toBe(f.name);
  expect(r.messages.filter((m) => !/max size|allowed formats/i.test(m)), 'no error message').toEqual([]);
  expectNoWrites(w);
});
