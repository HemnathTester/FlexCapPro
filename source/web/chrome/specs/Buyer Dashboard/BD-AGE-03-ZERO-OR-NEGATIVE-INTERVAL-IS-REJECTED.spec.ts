import { test, expect, openDashboard, section, recordCalls } from './_support/dash';
// Manual: TC_BAGE_INTERVAL_03. VERIFIED 2026-10-21: the minus sign is dropped (-10 becomes 10), but 0 stays in the box and a request for a 0-day interval is sent.
test("BD-AGE-03-ZERO-OR-NEGATIVE-INTERVAL-IS-REJECTED Entering 0 or -10 in Aging Interval in Days is refused or corrected and the service is not asked for a 0-day interval @known-defect", async ({ page }) => {
  await openDashboard(page);
  const interval = section(page, 'invoiceAgingByDays').locator('input').nth(0);
  const count = section(page, 'invoiceAgingByDays').locator('input').nth(1);
  const calls = recordCalls(page);
  await interval.fill('-10');
  await interval.press('Enter');
  await page.waitForTimeout(1500);
  expect(await interval.inputValue(), 'a minus sign is not kept').not.toContain('-');
  await interval.fill('0');
  await interval.press('Enter');
  await page.waitForTimeout(2000);
  expect(await interval.inputValue(), 'the box does not keep 0').not.toBe('0');
  expect(calls.filter((c) => /PENDING\/0\/0\//.test(c)), 'a request for a 0-day interval').toEqual([]);
});
