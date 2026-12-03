import { test, expect, openSaved, card, mutateReports } from './_support/report';

// Manual: TC_SAVEDLIST_05. The list answer is repeated locally 60 times; nothing is written.
test("BR-LIST-05-MANY-SAVED-REPORTS-LOAD-WITHOUT-PERFORMANCE-ISSUES With 60 saved reports every card is listed within 15 seconds and the page keeps working", async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await mutateReports(page, (rows) => Array.from({ length: 60 }, (_, i) => ({ ...rows[rows.length - 1], id: 900000 + i, reportName: `QA-BULK-${i + 1}`, name: `QA-BULK-${i + 1}`, reportTitle: `QA-BULK-${i + 1}` })));
  const t0 = Date.now();
  await openSaved(page);
  const total = await page.locator('.report-card').count();
  expect(total, 'all 60 cards are listed').toBeGreaterThanOrEqual(60);
  expect(Date.now() - t0, 'listed within 15 seconds').toBeLessThan(15000);
  expect(errors, 'no page error').toEqual([]);
});
