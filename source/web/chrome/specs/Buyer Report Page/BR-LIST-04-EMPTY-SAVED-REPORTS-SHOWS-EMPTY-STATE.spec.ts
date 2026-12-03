import { test, expect, openSaved, card, cardsOf, mutateReports } from './_support/report';

// Manual: TC_SAVEDLIST_04. The list answer (GET /auth/report/all-by-me) is replaced locally by an empty list; nothing is written.
test("BR-LIST-04-EMPTY-SAVED-REPORTS-SHOWS-EMPTY-STATE With no saved reports the Saved Reports tab shows an empty-state message, not a blank panel", async ({ page }) => {
  await mutateReports(page, () => []);
  await openSaved(page);
  expect(await cardsOf(page, 'saved').count(), 'no cards').toBe(0);
  const panel = page.locator('.report-list-container').nth(1);
  const text = ((await panel.innerText()) + ' ' + (await page.locator('.card').first().innerText())).replace(/\s+/g, ' ');
  expect(text, 'an empty-state message is shown').toMatch(/no (saved )?reports?|nothing|empty|not found|no data/i);
});
