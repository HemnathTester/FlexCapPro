import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_INV_PDF_TEMPLATE_U05. LIVE: Allowed format: PDF only.
test("SE-WIZ-INV-PDF-TEMPLATE-U05-INVOICE-PDF-TEMPLATE-OVERSIZE-REJECTED A file larger than 1 MB is rejected for Invoice PDF Template with a size message", async ({ page }) => {
  const w = await openWizardAt(page, 'inv');
  w.realScan = true;
  const r = await chooseFile(w, "#invoiceTemplate", file.big("se-big.pdf", "application/pdf"));
  expect(r.attached, 'the oversized file is not attached').toBe('');
  expect(r.messages.join(' '), 'a message about the 1 MB limit').toMatch(/1\s*MB|size/i);
  expectNoWrites(w);
});
