import { test, expect, openReports, saveDialog } from './_support/report';

// Manual: extra (live-UI review).
test("BR-SAVE-01-SAVE-REPORT-NEEDS-A-NAME Save Report with an empty name saves nothing", async ({ page }) => {
  await openReports(page);
  await page.getByRole('button', { name: 'Save Report' }).first().click();
  const dlg = saveDialog(page);
  let sent = 0;
  page.on('request', (r) => { if (/report\/save$/.test(r.url())) sent++; });
  await dlg.getByRole('button', { name: 'Save Report' }).click();
  await page.waitForTimeout(1500);
  expect(sent, 'nothing is saved without a name').toBe(0);
  await expect(dlg, 'the dialog stays open').toBeVisible();
});
