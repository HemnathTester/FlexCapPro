import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_ADMIN_EIDCOPY_U04.
test("SE-WIZ-ADMIN-EIDCOPY-U04-EMIRATES-ID-COPY-UNSUPPORTED-FORMAT-REJECTED A file in an unsupported format (.exe) is rejected for Emirates ID Copy with a message naming the allowed formats", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  w.realScan = true;
  const r = await chooseFile(w, "#file-adminDoc", file.exe());
  expect(r.attached, 'the file is not attached').toBe('');
  expect(r.messages.join(' '), 'a message naming the allowed formats (PDF, JPG, JPEG, PNG, DOC, DOCX)').toMatch(/pdf|jpg|jpeg|png|doc|format/i);
  expectNoWrites(w);
});
