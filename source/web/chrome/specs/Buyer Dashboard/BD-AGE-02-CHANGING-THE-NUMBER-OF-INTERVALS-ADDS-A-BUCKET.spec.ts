import { test, expect, sum, round2, openDashboard, section } from './_support/dash';
// Manual: TC_BAGE_INTERVAL_02.
test("BD-AGE-02-CHANGING-THE-NUMBER-OF-INTERVALS-ADDS-A-BUCKET Setting Number of Intervals to 4 adds a bucket and the totals stay the same", async ({ page }) => {
  const api = await openDashboard(page);
  const interval = section(page, 'invoiceAgingByDays').locator('input').nth(0);
  const count = section(page, 'invoiceAgingByDays').locator('input').nth(1);
  const reply = page.waitForResponse((r) => /get-overdue-aging-by-me\/\d+\/PENDING\/0\/30\/4/.test(r.url()), { timeout: 15000 }).then((r) => r.json());
  await count.fill('4');
  await count.press('Enter');
  const j = await reply;
  expect(Object.keys(j.data)).toEqual(['1-30', '31-60', '61-90', '91-120', '121+']);
  const total = (d: any) => round2(sum(Object.values<any>(d).map((x) => x.totalAmount)));
  expect(total(j.data), 'the same invoices, spread over more buckets').toBe(total(api.aging.data));
});
