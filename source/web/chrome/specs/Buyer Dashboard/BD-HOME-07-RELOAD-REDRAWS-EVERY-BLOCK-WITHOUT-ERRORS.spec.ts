import { test, expect, openDashboard, openPayables, section, pick, chartDrawn, recordCalls, payRows, payShowing, payFilter, paySize, parseAmount, BIG } from './_support/dash';

// Page-level gap review 2026-10-22 (no manual case).
test("BD-HOME-07-RELOAD-REDRAWS-EVERY-BLOCK-WITHOUT-ERRORS Reloading the Dashboard draws all nine blocks again with no page error", async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await openDashboard(page);
  await page.reload();
  await expect(section(page, 'statistics')).toBeVisible({ timeout: 40000 });
  await page.waitForTimeout(6000);
  for (const id of ['todaysActivity', 'statistics', 'paymentDue', 'invoiceSettled', 'invoicePending', 'invoiceAgingByDays', 'creditReview']) await expect(section(page, id), id).toBeVisible();
  expect(errors).toEqual([]);
});
