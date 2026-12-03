import { test, expect, columnMenu, openColumnMenu, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-19-COLUMN-MENU-LISTS-ALL-19-COLUMNS-TICKED-WITH-RESET Add or Remove Column lists the 19 columns all ticked and offers Reset", async ({ page }) => {
  await openInvoiceMaster(page);
  await openColumnMenu(page);
  const menu = columnMenu(page);
  await expect(menu.locator('input[type=checkbox]')).toHaveCount(19);
  expect(await menu.locator('input[type=checkbox]:checked').count(), 'all ticked').toBe(19);
  await expect(menu.getByText('Reset', { exact: true })).toBeVisible();
});
