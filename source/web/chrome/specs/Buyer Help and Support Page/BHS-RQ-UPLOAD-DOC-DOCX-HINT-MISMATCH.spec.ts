import { test, expect, openSupport, attach, fileNameBox, files } from './_support/help';

// KNOWN DEFECT (UAT): the field hint says "Allowed formats: PDF, JPG, JPEG, PNG, DOC, DOCX" but a DOCX file is rejected with
// "Accepted formats: JPG, PDF, PNG." Either the hint or the validation is wrong.
test('BHS-RQ-UPLOAD-DOC-DOCX-HINT-MISMATCH A DOCX file is accepted because the field hint lists DOC and DOCX as allowed @known-defect', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await expect(fileNameBox(page)).toHaveAttribute('placeholder', /DOC, DOCX/);
  await attach(page, files.docx());
  await expect(fileNameBox(page), 'the hint promises DOCX is allowed').toHaveValue('bhs-doc.docx');
});
