import { test, expect, parseAmount, openPayables, paySize, payRows } from './_support/dash';
// Manual: TC_CALC_DUEAMT_02. No over-paid invoice exists in the data, so the over-payment case itself (Settled + Credit Note above Amount) cannot be shown.
test("BD-CAL-02-DUE-AMOUNT-IS-NEVER-NEGATIVE No invoice shows a negative Due Amount", async ({ page }) => {
  const pay = await openPayables(page);
  expect(pay.invoices.filter((i) => i.pendingAmount < 0).map((i) => i.invoiceNumber)).toEqual([]);
  await paySize(page).selectOption('100');
  await page.waitForTimeout(3000);
  for (const r of await payRows(page)) expect(parseAmount(r['Due Amount']), r['Invoice Number']).toBeGreaterThanOrEqual(0);
});
