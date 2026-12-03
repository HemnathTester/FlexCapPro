import { test, expect, openWizardAt, expectNoWrites } from './_support/wizard';

// New (live-UI review 2026-10-14). Every download button on Review & Submit (logo, licence, articles, ID copy, bank letter, admin ID copy, invoice templates) gives the user the file:
// a download or a new tab with the file.
test('SE-WIZ-REVIEW-06-DOCUMENT-DOWNLOAD-BUTTONS-WORK Every download button on Review & Submit downloads or opens its document', async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  const w = await openWizardAt(page, 'review');
  const buttons = page.locator('.download-btn');
  const count = await buttons.count();
  expect(count, 'download buttons on the review page').toBeGreaterThanOrEqual(5);
  for (let i = 0; i < count; i++) {
    const download = page.waitForEvent('download', { timeout: 6000 }).then(() => 'download').catch(() => null);
    const tab = page.context().waitForEvent('page', { timeout: 6000 }).then(async (p) => { await p.close().catch(() => undefined); return 'tab'; }).catch(() => null);
    await buttons.nth(i).click();
    const got = await Promise.race([download, tab]);
    expect(got ?? (await Promise.all([download, tab])).find(Boolean), `download button ${i + 1} gives the user the file`).toBeTruthy();
  }
  expectNoWrites(w);
});
