import { test, expect, openEntity, readStats, cards, cardBody, expandCard } from './_support/entity';

// New (live-UI review 2026-10-14). A refresh keeps the user on the Entity page, signed in, with the same tiles and cards (the first card open again).
test('SE-ENT-REFRESH-01-REFRESH-KEEPS-LIST-AND-TILES Refreshing the Entity page keeps the user signed in with the same tiles and entity cards', async ({ page }) => {
  await openEntity(page);
  const stats = await readStats(page);
  const names = await cards(page).locator('.entity-name-white').allInnerTexts();
  await expandCard(page, 0);

  await page.reload();
  await expect(cards(page).first()).toBeVisible({ timeout: 20000 });
  await expect(page).toHaveURL(/\/entity$/);
  expect(await readStats(page), 'same tiles').toEqual(stats);
  expect(await cards(page).locator('.entity-name-white').allInnerTexts(), 'same cards').toEqual(names);
  await expect(cardBody(page, 0), 'first card open again').toBeVisible();
});
