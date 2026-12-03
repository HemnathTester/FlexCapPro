import { test, expect, openDashboard, openPayables, section, pick, chartDrawn, recordCalls, payRows, payShowing, payFilter, paySize, parseAmount, BIG } from './_support/dash';

// Page-level gap review 2026-10-22 (no manual case). Nothing is paid: only the tick boxes are used.
test("BD-PAY-12-ROW-CHECKBOXES-AND-THE-HEADER-CHECKBOX-SELECT-ROWS A row checkbox selects that row only and the header checkbox selects and clears every row of the page", async ({ page }) => {
  await openPayables(page);
  const rows = page.locator('table tbody input[type=checkbox]');
  const n = await rows.count();
  expect(n).toBeGreaterThan(1);
  await rows.first().check();
  expect(await page.locator('table tbody input[type=checkbox]:checked').count(), 'one row selected').toBe(1);
  await rows.first().uncheck();
  const head = page.locator('input[type=checkbox]').first();
  expect(await page.locator('input[type=checkbox]').count(), 'one header box plus one per row').toBe(n + 1);
  await head.check();
  expect(await page.locator('table tbody input[type=checkbox]:checked').count(), 'the header selects the whole page').toBe(n);
  await head.uncheck();
  expect(await page.locator('table tbody input[type=checkbox]:checked').count(), 'and clears it').toBe(0);
});
