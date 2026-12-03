import { test, expect, BIG, tab, openDetail } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21). VERIFIED 2026-10-21 with the failure simulated locally: all tiles read 0 and the grid says "No Invoices Found", no error.
test("AS-API-02-FAILING-INVOICE-LIST-SHOWS-AN-ERROR When a supplier’s invoices cannot be loaded the page shows an error, not \"No Invoices Found\" @known-defect", async ({ page }) => {
  await page.route(/supplierAndBuyerInvoices/, (r) => r.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 500, status: 'FAILURE', message: 'QA simulated failure', data: null }) }));
  await openDetail(page, BIG);
  await tab(page, 'Invoices').click();
  await page.waitForTimeout(4000);
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(text, 'an error message is shown').toMatch(/error|failed|unable|try again|something went wrong/i);
  expect(text, 'a failure is not shown as an empty list').not.toContain('No Invoices Found');
});
