import { test, expect, openReports, masterTab } from './_support/report';

// Manual: TC_SCHEDPOPUP_03.
test("BR-POP-03-AN-UNSAVED-REPORT-HAS-NO-SCHEDULE-OPTION The Invoice Master (an unsaved report) offers no Schedule icon or button", async ({ page }) => {
  await openReports(page);
  await expect(masterTab(page)).toBeVisible();
  expect(await page.locator('[title="Schedule"]').count(), 'no Schedule icon').toBe(0);
  expect(await page.getByRole('button', { name: /schedule/i }).count(), 'no Schedule button').toBe(0);
});
