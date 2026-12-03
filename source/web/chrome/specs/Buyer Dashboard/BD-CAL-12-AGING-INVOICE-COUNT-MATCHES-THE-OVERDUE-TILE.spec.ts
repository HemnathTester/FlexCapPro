import { test, expect, sum, openDashboard, openPayables, payTile } from './_support/dash';
// Manual: TC_CALC_AGING_SUM_02. VERIFIED 2026-10-21: the buckets (status PENDING) hold 80 invoices; the Overdue Invoices tile says 85 (it also counts 3 partly paid and 2 disputed; the aging list offers PENDING and PARTIALLY PAID only).
test("BD-CAL-12-AGING-INVOICE-COUNT-MATCHES-THE-OVERDUE-TILE The invoice counts of the aging buckets add up to the Overdue Invoices tile of Payables @known-defect", async ({ page }) => {
  const api = await openDashboard(page);
  const count = sum(Object.values<any>(api.aging.data).map((x) => x.count));
  const pay = await openPayables(page);
  expect(count, 'aging ' + count + ' vs Overdue Invoices tile ' + (await payTile(page, 'Overdue Invoices'))).toBe(await payTile(page, 'Overdue Invoices'));
});
