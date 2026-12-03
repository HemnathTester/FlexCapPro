import { test, expect, PAYABLES } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21). Provisional tag: the failure is simulated locally; removed again if the page does show an error.
test("BD-API-02-FAILING-PAYABLES-LIST-SHOWS-AN-ERROR-NOT-AN-EMPTY-GRID When the Payables list cannot be loaded the page shows an error, not an empty grid @known-defect", async ({ page }) => {
  await page.route(/\/auth\/invoice\/filter$/, (r) => r.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 500, status: 'FAILURE', message: 'QA simulated failure', data: null }) }));
  await page.goto(PAYABLES);
  await page.waitForTimeout(6000);
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(text, 'an error message is shown').toMatch(/error|failed|unable|try again|something went wrong/i);
});
