import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_SH_IDCOPY_U05. LIVE: Allowed formats on the live field: PDF, JPG, JPEG, PNG (the manual says PDF, JPG, JPEG).
test("SE-WIZ-SH-IDCOPY-U05-STAKEHOLDER-ID-COPY-OVERSIZE-REJECTED A file larger than 1 MB is rejected for Stakeholder ID Copy with a size message", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  w.realScan = true;
  const r = await chooseFile(w, "#idCopyInput", file.big("se-big.pdf", "application/pdf"));
  expect(r.attached, 'the oversized file is not attached').toBe('');
  expect(r.messages.join(' '), 'a message about the 1 MB limit').toMatch(/1\s*MB|size/i);
  expectNoWrites(w);
});
