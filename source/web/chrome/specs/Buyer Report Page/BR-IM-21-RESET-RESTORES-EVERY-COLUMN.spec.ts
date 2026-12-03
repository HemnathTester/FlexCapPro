import { test, expect, columnMenu, openColumnMenu, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-21-RESET-RESTORES-EVERY-COLUMN After taking several columns out, Reset brings all 19 back", async ({ page }) => {
  await openInvoiceMaster(page);
  await openColumnMenu(page);
  for (const n of ['Email', 'Currency', 'Paid Date']) await columnMenu(page).locator('label').filter({ hasText: new RegExp('^\\s*' + n + '\\s*$') }).click();
  await page.waitForTimeout(800);
  expect(await page.locator('table th').count(), 'three columns are hidden').toBe(16);
  await columnMenu(page).getByText('Reset', { exact: true }).click();
  await page.waitForTimeout(1200);
  expect(await page.locator('table th').count()).toBe(19);
});
