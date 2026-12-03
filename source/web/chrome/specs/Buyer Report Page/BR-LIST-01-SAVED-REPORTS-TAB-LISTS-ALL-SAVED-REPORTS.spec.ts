import { test, expect, openSaved, card, titlesIn } from './_support/report';

// Manual: TC_SAVEDLIST_01.
test("BR-LIST-01-SAVED-REPORTS-TAB-LISTS-ALL-SAVED-REPORTS The Saved Reports tab lists every saved report as its own card", async ({ page, qa }) => {
  const [a, b] = await qa.make(2);
  await openSaved(page);
  const saved = await titlesIn(page, 'saved');
  expect(saved, 'both new reports are listed').toEqual(expect.arrayContaining([a, b]));
  expect(new Set(saved.filter((t) => t === a)).size, 'each report is one card').toBe(1);
  expect(await card(page, a).count()).toBe(1);
  expect(await titlesIn(page, 'scheduled'), 'an unscheduled report is not in the Scheduled panel').not.toContain(a);
});
