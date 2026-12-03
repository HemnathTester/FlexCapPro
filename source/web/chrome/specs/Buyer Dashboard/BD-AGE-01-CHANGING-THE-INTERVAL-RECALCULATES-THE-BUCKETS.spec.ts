import { test, expect, openDashboard, section, chartDrawn } from './_support/dash';
// Manual: TC_BAGE_INTERVAL_01.
test("BD-AGE-01-CHANGING-THE-INTERVAL-RECALCULATES-THE-BUCKETS Setting Aging Interval in Days to 15 asks for 15-day buckets (1-15, 16-30, 31-45, ...)", async ({ page }) => {
  await openDashboard(page);
  const interval = section(page, 'invoiceAgingByDays').locator('input').nth(0);
  const count = section(page, 'invoiceAgingByDays').locator('input').nth(1);
  const reply = page.waitForResponse((r) => /get-overdue-aging-by-me\/\d+\/PENDING\/0\/15\/3/.test(r.url()), { timeout: 15000 }).then((r) => r.json());
  await interval.fill('15');
  await interval.press('Enter');
  const j = await reply;
  expect(Object.keys(j.data)).toEqual(['1-15', '16-30', '31-45', '46+']);
  expect(await chartDrawn(page, 'invoiceAgingByDays')).toBe(true);
});
