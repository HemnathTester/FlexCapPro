import { test, expect, openEntity, expandCard, cards } from './_support/entity';

// Manual: TC_ENT_CARD_06 ("count equals the number of chips"). LIVE: a card shows at most three buyer chips; when the entity has more, a SEE ALL button
// opens the Buyers page. An entity with no buyers says "No Client Details found".
test('SE-ENT-CARD-06-CONNECTED-BUYERS-COUNT-AND-SEE-ALL The Connected Buyers header count matches the buyers shown: up to three chips, SEE ALL for more, and an empty message for none', async ({ page }) => {
  await openEntity(page);
  const text = await expandCard(page, 0);
  const count = Number(text.match(/Connected Buyers \((\d+)\)/)![1]);
  const chips = await cards(page).nth(0).locator('.buyer-btn-simple').count();
  expect(chips, 'chips shown').toBe(Math.min(count, 3));
  if (count > 3) {
    const seeAll = cards(page).nth(0).locator('.see-all-btn-simple');
    await expect(seeAll).toBeVisible();
    await seeAll.click();
    await expect(page).toHaveURL(/\/airlines\/clients/);
    await page.goBack();
    await expect(page).toHaveURL(/\/entity$/);
  }

  // The entity without buyers.
  const third = await expandCard(page, 2);
  expect(third).toContain('Connected Buyers (0)');
  expect(third).toContain('No Client Details found');
});
