import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// New (UI gap review 2026-10-14). Each template slot accepts only its own format.
test("SE-WIZ-INV-PDF-TEMPLATE-U09-CSV-FILE-REJECTED A CSV file chosen for the Invoice PDF Template is refused with a format message and is not attached", async ({ page }) => {
  const w = await openWizardAt(page, 'inv');
  const r = await chooseFile(w, '#invoiceTemplate', file.csv());
  expect(r.attached, 'the CSV is not attached').toBe('');
  expect(r.messages.join(' '), 'a message names the allowed format').toMatch(/pdf/i);
  expectNoWrites(w);
});
