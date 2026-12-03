import { test, expect, statsFor, ymd } from './_support/dash';
// Manual: TC_CALC_COMPARISON_PCT_02. Real calls to the statistics service for past 7-day windows; nothing is written.
test("BD-CAL-09-PREVIOUS-ZERO-AND-CURRENT-ABOVE-ZERO-GIVES-A-SENSIBLE-PERCENT When the previous period is 0 and the current one is not, the service gives a sensible percentage, not NaN, Infinity or nothing", async ({ page }) => {
  let found: any = null;
  for (let start = new Date('2026-01-01').getTime(); start < Date.now() && !found; start += 7 * 86400000) {
    const to = new Date(start + 6 * 86400000);
    const j = await statsFor(page, ymd(new Date(start)), ymd(to));
    const m = j.data.comparisons.raisedInRange.totalAmountRaised;
    if (m.previousValue === 0 && m.currentValue > 0) found = { window: ymd(new Date(start)) + '..' + ymd(to), m };
  }
  test.skip(!found, 'no 7-day window of 2026 with activity after an empty week was found');
  test.info().annotations.push({ type: 'observed', description: JSON.stringify(found) });
  expect(found.m.percentageChange, 'percentage for previous 0').toMatch(/^-?\d+(\.\d+)?%$|^N\/A$|^—$/);
  expect(found.m.percentageChange).not.toMatch(/NaN|Infinity|null|undefined/i);
});
