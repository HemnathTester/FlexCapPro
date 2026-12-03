import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_AOA_U05.
test("SE-WIZ-AOA-U05-ARTICLES-OF-ASSOCIATION-PROOF-OVERSIZE-REJECTED A file larger than 1 MB is rejected for Articles of Association Proof with a size message", async ({ page }) => {
  const w = await openWizardAt(page, 'aoa');
  w.realScan = true;
  const r = await chooseFile(w, "input[type=file]", file.big("se-big.pdf", "application/pdf"));
  expect(r.attached, 'the oversized file is not attached').toBe('');
  expect(r.messages.join(' '), 'a message about the 1 MB limit').toMatch(/1\s*MB|size/i);
  expectNoWrites(w);
});
