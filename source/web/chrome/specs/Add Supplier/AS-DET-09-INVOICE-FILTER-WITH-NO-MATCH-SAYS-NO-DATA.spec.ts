import { test, expect, BIG, filterBox, openInvoices } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-DET-09-INVOICE-FILTER-WITH-NO-MATCH-SAYS-NO-DATA A filter value that matches no invoice shows \"No data available\" and the page recovers", async ({ page }) => {
  await openInvoices(page, BIG);
  await filterBox(page).fill('ZZZNOSUCHINVOICE');
  await page.waitForTimeout(2200);
  await expect(page.getByText('No data available')).toBeVisible();
  await filterBox(page).fill('');
  await page.waitForTimeout(2000);
  expect(await page.locator('table tbody tr').count()).toBe(10);
});
