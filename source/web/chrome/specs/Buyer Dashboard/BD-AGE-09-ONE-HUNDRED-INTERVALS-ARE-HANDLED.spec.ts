import { test, expect, openDashboard, openPayables, section, pick, chartDrawn, recordCalls, payRows, payShowing, payFilter, paySize, parseAmount, BIG } from './_support/dash';

// Page-level gap review 2026-10-22 (no manual case).
test("BD-AGE-09-ONE-HUNDRED-INTERVALS-ARE-HANDLED The Number of Intervals box keeps one digit only (100 becomes 1) and the chart stays drawn without NaN or errors", async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await openDashboard(page);
  const calls: string[] = [];
  page.on('request', (r) => { if (/get-overdue-aging-by-me/.test(r.url())) calls.push(new URL(r.url()).pathname); });
  const box = section(page, 'invoiceAgingByDays');
  await box.locator('input').nth(1).fill('100');
  await box.locator('input').nth(1).press('Enter');
  await page.waitForTimeout(3500);
  test.info().annotations.push({ type: 'observed', description: calls.join(' | ') });
  expect(calls.some((c) => /PENDING\/0\/30\/1\//.test(c)), 'the service was asked with the typed value: ' + calls.join(' | ')).toBe(true);
  expect(await chartDrawn(page, 'invoiceAgingByDays')).toBe(true);
  expect((await box.innerText()).replace(/\s+/g, ' ')).not.toMatch(/NaN|undefined|Infinity/);
  expect(errors).toEqual([]);
});
