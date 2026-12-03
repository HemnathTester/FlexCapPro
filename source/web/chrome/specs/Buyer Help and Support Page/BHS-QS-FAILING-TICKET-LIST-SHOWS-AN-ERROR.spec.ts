import { test, expect, openHelp, topTab, subTab } from './_support/help';

// extra (page-level gap review 2026-10-21). Provisional tag: the failure is simulated locally (HTTP 500); removed again if the page does show an error.
test("BHS-QS-FAILING-TICKET-LIST-SHOWS-AN-ERROR When the ticket list cannot be loaded Query Status shows an error, not \"No Tickets has been raised\" @known-defect", async ({ page }) => {
  await page.route(/\/auth\/ticket\/raised-by\/me/, (route) => route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 500, status: 'FAILURE', message: 'QA simulated failure', data: null }) }));
  await openHelp(page);
  await topTab(page, 'Support').click();
  await subTab(page, 'Query Status').click();
  await page.waitForTimeout(4000);
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(text, 'a failure is not shown as an empty list').not.toMatch(/No Tickets has been raised/i);
  expect(text, 'an error message is shown').toMatch(/error|failed|unable|try again|something went wrong/i);
});
