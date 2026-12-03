import { test, expect, statsFor } from './_support/dash';
// Manual: TC_CALC_COMPARISON_PCT_03.
test("BD-CAL-10-BOTH-PERIODS-ZERO-GIVES-0-PERCENT-AND-NO-ARROW When both periods are 0 the percentage is 0.00% with a neutral trend", async ({ page }) => {
  const j = await statsFor(page, '2020-01-01', '2020-01-07');
  for (const [group, metrics] of Object.entries<any>(j.data.comparisons)) for (const [name, m] of Object.entries<any>(metrics)) {
    expect(m.percentageChange, group + '.' + name).toBe('0.00%');
    expect(m.trend, group + '.' + name).toBe('GRAY');
  }
});
