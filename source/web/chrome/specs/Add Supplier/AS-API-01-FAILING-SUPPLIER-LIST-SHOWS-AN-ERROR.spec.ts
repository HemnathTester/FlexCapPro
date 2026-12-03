import { test, expect, SUPPLIERS_URL } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21). VERIFIED 2026-10-21 with the failure simulated locally: the page shows Total Suppliers 0 and an Add Supplier button, no error.
test("AS-API-01-FAILING-SUPPLIER-LIST-SHOWS-AN-ERROR When the supplier list cannot be loaded the page shows an error, not an empty supplier list @known-defect", async ({ page }) => {
  await page.route(/get-client-summary/, (r) => r.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 500, status: 'FAILURE', message: 'QA simulated failure', data: null }) }));
  await page.goto(SUPPLIERS_URL);
  await page.waitForTimeout(5000);
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(text, 'an error message is shown').toMatch(/error|failed|unable|try again|something went wrong/i);
});
