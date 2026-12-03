import { test, expect, openSuppliers } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-GRID-06-GRID-HAS-THE-DOCUMENTED-COLUMNS The supplier grid has the columns Supplier, Total Invoices, Paid, Paid %, Pending, Overdue, Rejected, Health and Actions", async ({ page }) => {
  await openSuppliers(page);
  const heads = (await page.locator('table th').allInnerTexts()).map((h) => h.trim()).filter(Boolean);
  expect(heads).toEqual(['Supplier', 'Total Invoices', 'Paid', 'Paid %', 'Pending', 'Overdue', 'Rejected', 'Health', 'Actions']);
});
