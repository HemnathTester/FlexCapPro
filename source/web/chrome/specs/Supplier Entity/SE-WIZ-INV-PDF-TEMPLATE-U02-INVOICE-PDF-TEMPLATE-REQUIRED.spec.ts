import { test, expect, openWizardAt, expectNoWrites, allErrors, proceed, advanced, file, chooseFile } from './_support/wizard';

// New (UI gap review 2026-10-14). LIVE: both templates are mandatory; the message reads "Invoice Template (PDF) is required." / "Invoice Template (CSV) is required.".
test("SE-WIZ-INV-PDF-TEMPLATE-U02-INVOICE-PDF-TEMPLATE-REQUIRED Invoice PDF Template is mandatory: with only the other template attached the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'inv');
  await chooseFile(w, "#invoiceCsvTemplate", file.csv());
  const before = w.saves.length;
  await proceed(w);
  const errors = await allErrors(page);
  expect(errors.some((e) => /PDF/i.test(e) && /required/i.test(e)), `a "required" message for Invoice PDF Template (messages: ${errors.join(' | ')})`).toBe(true);
  expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
