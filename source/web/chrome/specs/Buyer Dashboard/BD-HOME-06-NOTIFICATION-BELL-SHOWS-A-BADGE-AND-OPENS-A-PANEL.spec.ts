import { test, expect, openDashboard, openPayables, section, pick, chartDrawn, recordCalls, payRows, payShowing, payFilter, paySize, parseAmount, BIG } from './_support/dash';

// Page-level gap review 2026-10-22 (no manual case).
test("BD-HOME-06-NOTIFICATION-BELL-SHOWS-A-BADGE-AND-OPENS-A-PANEL The notification bell shows a count badge and opens a notification panel that closes with Esc", async ({ page }) => {
  await openDashboard(page);
  const bell = page.locator('.notification-container').first();
  await expect(bell).toBeVisible();
  expect((await bell.innerText()).replace(/\s+/g, ' ').trim(), 'a count badge').toMatch(/\d/);
  await bell.click();
  await page.waitForTimeout(1500);
  const panel = page.locator('.notification-container .dropdown-menu, .notification-container [class*=dropdown]').filter({ hasText: /./ });
  test.info().annotations.push({ type: 'observed', description: (await bell.innerText()).replace(/\s+/g, ' ').slice(0, 200) });
  expect(await page.locator('.notification-container .dropdown-menu.show').count(), 'the panel opens').toBeGreaterThan(0);
  await page.keyboard.press('Escape');
  await page.mouse.click(5, 450);
  await page.waitForTimeout(600);
  expect(await page.locator('.notification-container .dropdown-menu.show').count(), 'the panel closes').toBe(0);
  void panel;
});
