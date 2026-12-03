import { test, expect, openSaved, card, cardsOf, selectAllBox, isChecked } from './_support/report';

// Manual: TC_SELECTALL_02.
test("BR-SELALL-02-DESELECTING-SELECT-ALL-CLEARS-EVERY-CARD Unticking Select All clears every card", async ({ page, qa }) => {
  await qa.make(2);
  await openSaved(page);
  await selectAllBox(page, 'saved').click();
  await selectAllBox(page, 'saved').click();
  const cards = cardsOf(page, 'saved');
  const n = await cards.count();
  for (let i = 0; i < n; i++) expect(await isChecked(cards.nth(i)), `card ${i + 1}`).toBe(false);
});
