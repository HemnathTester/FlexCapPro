import { test, expect, showing, searchBox, statusSelect, currencySelect, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-01-INVOICE-MASTER-SHOWS-FILTERS-TABLE-COLUMN-MENU-SAVE-AND-PAGING The Invoice Master tab shows the search box, the Currency, Status and Date filters, the invoice table, Add or Remove Column, Save Report and the paging bar with 10 rows", async ({ page }) => {
  await openInvoiceMaster(page);
  await expect(searchBox(page)).toBeVisible();
  await expect(currencySelect(page)).toBeVisible();
  await expect(statusSelect(page)).toBeVisible();
  await expect(page.locator('.ng-value-label', { hasText: 'Invoice Date' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Add or Remove Column/ })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save Report' }).first()).toBeVisible();
  const s = await showing(page);
  expect([s.from, s.to], 'first page of ten').toEqual([1, 10]);
  expect(await page.locator('table tbody tr').count(), 'ten invoices on the first page').toBe(10);
});
