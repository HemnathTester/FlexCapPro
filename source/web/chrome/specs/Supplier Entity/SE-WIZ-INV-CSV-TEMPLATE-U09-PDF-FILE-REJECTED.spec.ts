import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// New (UI gap review 2026-10-14). Each template slot accepts only its own format.
test("SE-WIZ-INV-CSV-TEMPLATE-U09-PDF-FILE-REJECTED A PDF file chosen for the Invoice CSV Template is refused with \"Only CSV allowed\" and is not attached", async ({ page }) => {
  const w = await openWizardAt(page, 'inv');
  const r = await chooseFile(w, '#invoiceCsvTemplate', file.pdf());
  expect(r.attached, 'the PDF is not attached').toBe('');
  expect(r.messages.join(' '), 'a message names the allowed format').toMatch(/csv/i);
  expectNoWrites(w);
});
