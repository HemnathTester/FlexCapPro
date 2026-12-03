import { test, expect, openDashboard, openPayables, section, pick, chartDrawn, recordCalls, payRows, payShowing, payFilter, paySize, parseAmount, BIG } from './_support/dash';

// Page-level gap review 2026-10-22 (no manual case).
test("BD-PAY-14-FIRST-LAST-PREVIOUS-AND-NEXT-PAGE-BUTTONS-WORK The first, previous, next and last page buttons move through the grid and the \"Showing\" label follows", async ({ page }) => {
  await openPayables(page);
  const nav = page.locator('.page-nav-btn');
  expect(await nav.count()).toBe(4);
  const first = await payShowing(page);
  expect(first.from).toBe(1);
  await expect(nav.nth(0), 'first is off on page 1').toBeDisabled();
  await nav.nth(2).click();
  await page.waitForTimeout(2000);
  expect(await payShowing(page)).toMatchObject({ from: 11, to: 20, total: first.total });
  await nav.nth(1).click();
  await page.waitForTimeout(2000);
  expect(await payShowing(page)).toMatchObject({ from: 1, to: 10 });
  await nav.nth(3).click();
  await page.waitForTimeout(2500);
  const last = await payShowing(page);
  expect(last.to, 'the last page ends at the total').toBe(first.total);
  expect(last.from).toBe(Math.floor((first.total - 1) / 10) * 10 + 1);
  await nav.nth(0).click();
  await page.waitForTimeout(2000);
  expect(await payShowing(page)).toMatchObject({ from: 1, to: 10 });
});
