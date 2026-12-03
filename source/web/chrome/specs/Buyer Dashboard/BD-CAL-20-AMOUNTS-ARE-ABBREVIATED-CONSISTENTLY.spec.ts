import { test, expect, parseAmount, abbr, openDashboard, pendingCard, statsTable, rawOf } from './_support/dash';
// Manual: TC_CALC_CURRENCY_ROUND_01.
test("BD-CAL-20-AMOUNTS-ARE-ABBREVIATED-CONSISTENTLY Amounts from a million up are written \"x.xx M\" and every other amount in full, consistently with the raw value", async ({ page }) => {
  const api = await openDashboard(page);
  for (const r of (await statsTable(page)).slice(0, 2)) for (const c of r.cells) {
    const raw = rawOf(c);
    expect(c.text, r.label + ' raw ' + c.title).toBe(abbr(raw));
  }
  const c = api.week.data.current.combined;
  expect(await pendingCard(page, 'Total')).toBeCloseTo(parseAmount(abbr(c.totalAmountPending)), 0);
});
