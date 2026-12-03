import { test, expect, openWizardAt, expectNoWrites, file, chooseFile } from './_support/wizard';

// Manual: TC_CLIC_U05.
test("BE-WIZ-CLIC-U05-COMMERCIAL-LICENSE-PROOF-OVERSIZE-REJECTED A file larger than 1 MB is rejected for Commercial License Proof with a size message", async ({ page }) => {
  const w = await openWizardAt(page, 'clic');
  w.realScan = true;
  const r = await chooseFile(w, "input[type=file]", file.big("be-big.pdf", "application/pdf"));
  expect(r.attached, 'the oversized file is not attached').toBe('');
  expect(r.messages.join(' '), 'a message about the 1 MB limit').toMatch(/1\s*MB|size/i);
  expectNoWrites(w);
});
