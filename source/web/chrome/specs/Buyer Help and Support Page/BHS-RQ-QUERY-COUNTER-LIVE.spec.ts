import { test, expect, openSupport, queryBox, counters } from './_support/help';

// Manual: TC_QUERY_01. A 20-character query reads 20/250 and follows every keystroke.
test('BHS-RQ-QUERY-COUNTER-LIVE The query character counter shows 20/250 for a 20-character text and updates as characters are typed and deleted', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await queryBox(page).fill('abcdefghij1234567890');
  expect((await counters(page))[1]).toBe('20/250 characters');
  await queryBox(page).pressSequentially('xyz');
  expect((await counters(page))[1]).toBe('23/250 characters');
  await queryBox(page).press('Backspace');
  expect((await counters(page))[1]).toBe('22/250 characters');
  await queryBox(page).fill('');
  expect((await counters(page))[1]).toBe('0/250 characters');
});
