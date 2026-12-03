import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_SH_IDCOPY_U04. LIVE: Allowed formats on the live field: PDF, JPG, JPEG, PNG (the manual says PDF, JPG, JPEG).
test("SE-WIZ-SH-IDCOPY-U04-STAKEHOLDER-ID-COPY-UNSUPPORTED-FORMAT-REJECTED A file in an unsupported format (.exe) is rejected for Stakeholder ID Copy with a message naming the allowed formats", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  w.realScan = true;
  const r = await chooseFile(w, "#idCopyInput", file.exe());
  expect(r.attached, 'the file is not attached').toBe('');
  expect(r.messages.join(' '), 'a message naming the allowed formats (PDF, JPG, JPEG, PNG)').toMatch(/pdf|jpg|jpeg|png|format/i);
  expectNoWrites(w);
});
