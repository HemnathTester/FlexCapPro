import { test, expect, DASH } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21). Provisional tag: the failure is simulated locally; removed again if the page does show an error.
test("BD-API-01-FAILING-STATISTICS-SHOWS-AN-ERROR-NOT-ZEROS When the statistics service fails the Dashboard shows an error, not a table of zeros @known-defect", async ({ page }) => {
  await page.route(/invoice-statistics/, (r) => r.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 500, status: 'FAILURE', message: 'QA simulated failure', data: null }) }));
  await page.goto(DASH);
  await page.waitForTimeout(6000);
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(text, 'an error message is shown').toMatch(/error|failed|unable|try again|something went wrong/i);
});
