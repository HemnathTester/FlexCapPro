import { test, expect, columnMenu, openColumnMenu, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-20-UNTICKING-A-COLUMN-HIDES-IT-AND-TICKING-SHOWS-IT Taking Credit Note out hides its column and putting it back shows it again", async ({ page }) => {
  await openInvoiceMaster(page);
  await openColumnMenu(page);
  const label = columnMenu(page).locator('label').filter({ hasText: /^\s*Credit Note\s*$/ });
  await label.click();
  await page.waitForTimeout(800);
  expect((await page.locator('table th').allInnerTexts()).map((h) => h.trim())).not.toContain('Credit Note');
  await label.click();
  await page.waitForTimeout(800);
  expect((await page.locator('table th').allInnerTexts()).map((h) => h.trim())).toContain('Credit Note');
});
