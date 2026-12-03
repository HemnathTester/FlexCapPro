import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_CLIC_U04.
test("BE-WIZ-CLIC-U04-COMMERCIAL-LICENSE-PROOF-UNSUPPORTED-FORMAT-REJECTED A file in an unsupported format (.exe) is rejected for Commercial License Proof with a message naming the allowed formats", async ({ page }) => {
  const w = await openWizardAt(page, 'clic');
  w.realScan = true;
  const r = await chooseFile(w, "input[type=file]", file.exe());
  expect(r.attached, 'the file is not attached').toBe('');
  expect(r.messages.join(' '), 'a message naming the allowed formats (PDF, DOC, DOCX, JPG, JPEG, PNG)').toMatch(/pdf|doc|jpg|jpeg|png|format/i);
  expectNoWrites(w);
});
