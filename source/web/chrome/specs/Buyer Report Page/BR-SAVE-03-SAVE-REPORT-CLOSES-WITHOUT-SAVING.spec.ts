import { test, expect, openReports, uniqueName, saveDialog } from './_support/report';

// Manual: extra (live-UI review).
test("BR-SAVE-03-SAVE-REPORT-CLOSES-WITHOUT-SAVING Closing the Save Report dialog saves nothing", async ({ page }) => {
  await openReports(page);
  await page.getByRole('button', { name: 'Save Report' }).first().click();
  const dlg = saveDialog(page);
  await dlg.getByPlaceholder('Enter Report Name').fill(uniqueName('Z'));
  let sent = 0;
  page.on('request', (r) => { if (/report\/save$/.test(r.url())) sent++; });
  await page.keyboard.press('Escape');
  if (await dlg.count()) await dlg.locator('.pi-times, [aria-label*=lose], .p-dialog-header-close').first().click().catch(() => undefined);
  await expect(dlg).toHaveCount(0);
  expect(sent, 'nothing was saved').toBe(0);
});
