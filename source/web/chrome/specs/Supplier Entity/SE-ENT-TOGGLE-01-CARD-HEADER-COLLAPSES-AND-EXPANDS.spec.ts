import { test, expect, openEntity, cardHeader, cardBody, cards } from './_support/entity';

// New (live-UI review 2026-10-14). The first card is open when the page loads and the others are closed; clicking a card's header collapses or expands it.
test('SE-ENT-TOGGLE-01-CARD-HEADER-COLLAPSES-AND-EXPANDS The first entity card starts open, the others closed, and a click on the header collapses and expands a card', async ({ page }) => {
  await openEntity(page);
  const total = await cards(page).count();
  await expect(cardBody(page, 0), 'first card is open on load').toBeVisible();
  for (let i = 1; i < total; i++) await expect(cardBody(page, i), `card ${i + 1} is closed on load`).toHaveCount(0);

  await cardHeader(page, 0).click();
  await expect(cardBody(page, 0), 'collapsed by the header click').toHaveCount(0);
  await cardHeader(page, 0).click();
  await expect(cardBody(page, 0), 'expanded again').toBeVisible();
  await expect(cards(page).nth(0).locator('.entity-name-white'), 'the header (name and badge) stays visible while collapsed').toBeVisible();
});
