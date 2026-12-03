import { test, expect, openSupport, queryBox, counters } from './_support/help';

// Manual: TC_QUERY_02. Boundary: 249, 250 accepted; 251 and 300 stopped at 250.
test('BHS-RQ-QUERY-250-CHARACTER-LIMIT The query accepts 249 and 250 characters and stops at 250 when 251 or 300 are entered', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  for (const n of [249, 250]) {
    await queryBox(page).fill('a'.repeat(n));
    expect((await queryBox(page).inputValue()).length).toBe(n);
    expect((await counters(page))[1]).toBe(`${n}/250 characters`);
  }
  for (const n of [251, 300]) {
    await queryBox(page).fill('b'.repeat(n));
    expect((await queryBox(page).inputValue()).length, `${n} characters entered`).toBe(250);
    expect((await counters(page))[1]).toBe('250/250 characters');
  }
});
