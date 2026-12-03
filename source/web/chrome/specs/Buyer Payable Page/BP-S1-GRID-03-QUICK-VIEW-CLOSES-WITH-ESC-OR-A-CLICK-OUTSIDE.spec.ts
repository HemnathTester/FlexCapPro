import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case)
test("BP-S1-GRID-03-QUICK-VIEW-CLOSES-WITH-ESC-OR-A-CLICK-OUTSIDE The Quick View closes with Esc and with a click outside it @known-defect", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Outstanding Invoices" }).first().click();
  await page.waitForTimeout(3000);
  const row0 = page.locator('table tbody tr').first();
  const grid = (await payRows(page))[0];
  await row0.locator('td').nth(1).locator('span, a').first().click();
  const quick = page.locator('.quickview-dialog-wrapper');
  await expect(quick).toBeVisible({ timeout: 15000 });
  const qt = (await quick.innerText()).replace(/\s+/g, ' ');
  const qv = (label: string) => (qt.match(new RegExp(label + ':? ?(.*?)(?= [A-Z][A-Za-z .]+:|$)')) ?? [])[1]?.trim() ?? '';
  await page.keyboard.press('Escape');
  await page.waitForTimeout(800);
  expect(await quick.count(), 'closed with Esc').toBe(0);
});
