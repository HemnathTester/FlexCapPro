import { test, expect, openDashboard, openPayables, section, pick, chartDrawn, recordCalls, payRows, payShowing, payFilter, paySize, parseAmount, BIG } from './_support/dash';

// Page-level gap review 2026-10-22 (no manual case).
test("BD-PAY-13-SORTING-BY-INVOICE-AMOUNT-ORDERS-THE-ROWS Clicking the Invoice Amount heading orders the shown rows and a second click reverses the order", async ({ page }) => {
  await openPayables(page);
  const head = page.locator('table thead th').filter({ hasText: 'Invoice Amount' }).first();
  const amounts = async () => (await payRows(page)).map((r) => parseAmount(r['Invoice Amount']));
  await head.click();
  await page.waitForTimeout(2500);
  const a = await amounts();
  const asc = a.every((v, i) => i === 0 || v >= a[i - 1]);
  const desc = a.every((v, i) => i === 0 || v <= a[i - 1]);
  expect(asc || desc, 'ordered after the first click: ' + a.join(', ')).toBe(true);
  await head.click();
  await page.waitForTimeout(2500);
  const b = await amounts();
  expect(b.every((v, i) => i === 0 || (asc ? v <= b[i - 1] : v >= b[i - 1])), 'reversed after the second click: ' + b.join(', ')).toBe(true);
});
