import { test, expect, openEntity, cards, readStats } from './_support/entity';

// New (live-UI review 2026-10-14). At a phone width (390 x 844) the page has no sideways scroll, the menu moves behind a menu button and the entity cards fit the screen.
test('BE-ENT-RESP-01-PAGE-FITS-MOBILE-SCREEN On a phone-sized screen the Entity page has no sideways scroll, a menu button, the Add Entity button and cards that fit the width', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openEntity(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'no horizontal scroll').toBe(true);
  await expect(page.locator('button.d-md-none').first(), 'menu button').toBeVisible();
  await expect(page.locator('button', { hasText: 'Add Entity' }).first(), 'Add Entity button').toBeVisible();
  const box = await cards(page).first().boundingBox();
  expect(box && box.x >= 0 && box.x + box.width <= 390 + 1, `the first card fits the width (${JSON.stringify(box)})`).toBe(true);
  const stats = await readStats(page);
  expect(Number.isNaN(stats.total), 'tiles are still readable').toBe(false);
});
