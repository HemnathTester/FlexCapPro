import { test, expect, openWizardAt, expectNoWrites, allErrors, proceed, advanced, file, chooseFile } from './_support/wizard';

// New (UI gap review 2026-10-14). LIVE: both templates are mandatory; the message reads "Invoice Template (PDF) is required." / "Invoice Template (CSV) is required.".
test("SE-WIZ-INV-CSV-TEMPLATE-U02-INVOICE-CSV-TEMPLATE-REQUIRED Invoice CSV Template is mandatory: with only the other template attached the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'inv');
  await chooseFile(w, "#invoiceTemplate", file.pdf());
  const before = w.saves.length;
  await proceed(w);
  const errors = await allErrors(page);
  expect(errors.some((e) => /CSV/i.test(e) && /required/i.test(e)), `a "required" message for Invoice CSV Template (messages: ${errors.join(' | ')})`).toBe(true);
  expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
