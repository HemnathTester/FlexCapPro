import { test, expect, openSaved, card, cardsOf, selectAllBox, isChecked } from './_support/report';

// Manual: TC_SELECTALL_01.
test("BR-SELALL-01-SELECT-ALL-SELECTS-EVERY-CARD-OF-ITS-PANEL Select All ticks every card of its own panel at once", async ({ page, qa }) => {
  await qa.make(2);
  await openSaved(page);
  await selectAllBox(page, 'saved').click();
  const cards = cardsOf(page, 'saved');
  const n = await cards.count();
  expect(n).toBeGreaterThanOrEqual(2);
  for (let i = 0; i < n; i++) expect(await isChecked(cards.nth(i)), `card ${i + 1}`).toBe(true);
});
