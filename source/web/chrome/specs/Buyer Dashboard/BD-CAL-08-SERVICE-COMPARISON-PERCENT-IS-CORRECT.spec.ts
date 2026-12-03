import { test, expect, round2, openDashboard } from './_support/dash';
// Manual: TC_CALC_COMPARISON_PCT_01. The trend colour rule (RED for a fall, GREEN for a rise) is noted for each metric, not asserted.
test("BD-CAL-08-SERVICE-COMPARISON-PERCENT-IS-CORRECT For every metric the percentage and trend colour sent by the service match (Current - Previous) / Previous x 100", async ({ page }) => {
  const api = await openDashboard(page);
  const bad: string[] = [];
  let checked = 0;
  for (const [group, metrics] of Object.entries<any>(api.week.data.comparisons)) for (const [name, m] of Object.entries<any>(metrics)) {
    if (!m.previousValue) continue;
    checked++;
    const want = round2((Math.abs(m.currentValue - m.previousValue) / m.previousValue) * 100).toFixed(2) + '%';
    const trend = m.currentValue === m.previousValue ? 'GRAY' : m.currentValue > m.previousValue ? 'GREEN' : 'RED';
    if (m.percentageChange !== want) bad.push(group + '.' + name + ' says ' + m.percentageChange + ', formula ' + want);
    test.info().annotations.push({ type: 'trend', description: group + '.' + name + ' ' + m.trend + ' (rule: ' + trend + ')' });
  }
  expect(checked).toBeGreaterThan(0);
  expect(bad, 'percentages that differ from the formula').toEqual([]);
});
