import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_INV_CSV_TEMPLATE_U01. LIVE: Allowed format: CSV only.
test("SE-WIZ-INV-CSV-TEMPLATE-U01-INVOICE-CSV-TEMPLATE-CLEAN-FILE-ACCEPTED A clean file is scanned and accepted for Invoice CSV Template", async ({ page }) => {
  const w = await openWizardAt(page, 'inv');
  w.realScan = true;
  const f = file.csv("se-clean.csv");
  const r = await chooseFile(w, "#invoiceCsvTemplate", f);
  expect(r.scanned, 'the virus scan ran').toBe(true);
  expect(r.attached, 'the file name is shown').toBe(f.name);
  expect(r.messages.filter((m) => !/max size|allowed formats/i.test(m)), 'no error message').toEqual([]);
  expectNoWrites(w);
});
