import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_INV_CSV_TEMPLATE_U05. LIVE: Allowed format: CSV only.
test("SE-WIZ-INV-CSV-TEMPLATE-U05-INVOICE-CSV-TEMPLATE-OVERSIZE-REJECTED A file larger than 1 MB is rejected for Invoice CSV Template with a size message", async ({ page }) => {
  const w = await openWizardAt(page, 'inv');
  w.realScan = true;
  const r = await chooseFile(w, "#invoiceCsvTemplate", file.big("se-big.csv", "text/csv"));
  expect(r.attached, 'the oversized file is not attached').toBe('');
  expect(r.messages.join(' '), 'a message about the 1 MB limit').toMatch(/1\s*MB|size/i);
  expectNoWrites(w);
});
