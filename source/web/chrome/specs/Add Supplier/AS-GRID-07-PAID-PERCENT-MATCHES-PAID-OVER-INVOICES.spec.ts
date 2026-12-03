import { test, expect, BIG, rowOf, openSuppliers, rowFacts } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-GRID-07-PAID-PERCENT-MATCHES-PAID-OVER-INVOICES Paid % of a supplier equals Paid divided by Total Invoices, rounded", async ({ page }) => {
  await openSuppliers(page);
  const f = await rowFacts(rowOf(page, BIG).first());
  expect(f.invoices).toBeGreaterThan(0);
  expect(f.paidPct).toBe(Math.round((f.paid / f.invoices) * 100) + '%');
});
