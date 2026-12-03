import { test, expect, openSaved, card, cardsOf, selectAllBox, isChecked } from './_support/report';

// Manual: TC_SELECTALL_03. LIVE: there is no paging on the Saved Reports tab, so the "other pages" part of the manual case does not apply; the panel boundary is checked instead.
test("BR-SELALL-03-SELECT-ALL-STAYS-INSIDE-ITS-OWN-PANEL Select All of the Saved panel does not select the cards of the Scheduled panel, and the list has no pages", async ({ page, qa }) => {
  await qa.make(1);
  await openSaved(page);
  await selectAllBox(page, 'saved').click();
  const sched = cardsOf(page, 'scheduled');
  for (let i = 0; i < (await sched.count()); i++) expect(await isChecked(sched.nth(i)), `scheduled card ${i + 1} stays unselected`).toBe(false);
  expect(await page.locator('.p-paginator, .pagination, [aria-label*=agination]').count(), 'the Saved Reports tab has no page buttons').toBe(0);
});
