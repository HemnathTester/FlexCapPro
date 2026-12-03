import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Owner request 2026-10-23: check every filter and the page navigation.
test("BP-S11-SORT-03-PAYMENT-STATUS Clicking the Payment Status heading changes the order of the rows and a second click gives yet another order @known-defect", async ({ page }) => {
  await openPayables(page);
  const head = page.locator('table thead th').filter({ hasText: "Payment Status" }).first();
  const key = async () => (await payRows(page)).map((r) => r['Invoice Number']).join('|');
  const def = await key();
  await head.click();
  await page.waitForTimeout(2500);
  const a = await key();
  await head.click();
  await page.waitForTimeout(2500);
  const b = await key();
  test.info().annotations.push({ type: 'observed', description: 'default ' + def.slice(0, 80) + ' | click 1 ' + a.slice(0, 80) + ' | click 2 ' + b.slice(0, 80) });
  expect(a !== def || b !== def, 'the heading changes the order of the rows').toBe(true);
  expect(a !== b, 'a second click gives another order').toBe(true);
});
