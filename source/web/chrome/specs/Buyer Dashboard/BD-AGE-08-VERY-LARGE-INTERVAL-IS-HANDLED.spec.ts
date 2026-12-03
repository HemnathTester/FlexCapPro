import { test, expect, openDashboard, openPayables, section, pick, chartDrawn, recordCalls, payRows, payShowing, payFilter, paySize, parseAmount, BIG } from './_support/dash';

// Page-level gap review 2026-10-22 (no manual case).
test("BD-AGE-08-VERY-LARGE-INTERVAL-IS-HANDLED The Aging Interval box keeps three digits at most (9999 becomes 999) and the chart stays drawn without NaN or errors", async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await openDashboard(page);
  const calls: string[] = [];
  page.on('request', (r) => { if (/get-overdue-aging-by-me/.test(r.url())) calls.push(new URL(r.url()).pathname); });
  const box = section(page, 'invoiceAgingByDays');
  await box.locator('input').nth(0).fill('9999');
  await box.locator('input').nth(0).press('Enter');
  await page.waitForTimeout(3500);
  test.info().annotations.push({ type: 'observed', description: calls.join(' | ') });
  expect(calls.some((c) => /PENDING\/0\/999\/3/.test(c)), 'the service was asked with the typed value: ' + calls.join(' | ')).toBe(true);
  expect(await chartDrawn(page, 'invoiceAgingByDays')).toBe(true);
  expect((await box.innerText()).replace(/\s+/g, ' ')).not.toMatch(/NaN|undefined|Infinity/);
  expect(errors).toEqual([]);
});
