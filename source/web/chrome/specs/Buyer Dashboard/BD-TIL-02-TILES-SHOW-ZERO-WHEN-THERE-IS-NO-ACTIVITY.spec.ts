import { test, expect, openDashboard, tileOf, zeroStatistics } from './_support/dash';
// Manual: TC_BDASH_TILES_02. The statistics answer is changed locally (every number 0); nothing is written.
test("BD-TIL-02-TILES-SHOW-ZERO-WHEN-THERE-IS-NO-ACTIVITY With no activity all four tiles show 0 and the layout stays intact", async ({ page }) => {
  await zeroStatistics(page);
  await openDashboard(page);
  for (const l of ['Paid Amount', 'Invoice Withdrawn', 'Invoice Rejected', 'Credit Note']) {
    await expect(page.locator('#todaysActivity .col').filter({ hasText: l })).toBeVisible();
    expect(await tileOf(page, l), l).toBe(0);
  }
  expect(await page.locator('#todaysActivity').innerText()).not.toMatch(/NaN|undefined|Infinity/);
});
