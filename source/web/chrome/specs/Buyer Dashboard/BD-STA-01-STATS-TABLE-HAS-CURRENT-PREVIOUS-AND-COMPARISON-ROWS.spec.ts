import { test, expect, openDashboard, statsTable, STAT_COLUMNS } from './_support/dash';
// Manual: TC_BDASH_STATS_01.
test("BD-STA-01-STATS-TABLE-HAS-CURRENT-PREVIOUS-AND-COMPARISON-ROWS The Stats table shows Current Period, Previous Period and Comparison rows under the eight documented columns, for consecutive 7-day periods", async ({ page }) => {
  await openDashboard(page);
  const heads = (await page.locator('#statistics table.stats-table th').allInnerTexts()).map((h) => h.replace(/\s+/g, ' ').trim());
  expect(heads).toEqual(['Period', ...STAT_COLUMNS]);
  const rows = await statsTable(page);
  expect(rows.map((r) => r.label.split('(')[0].trim())).toEqual(['Current Period', 'Previous Period', 'Comparison between Periods']);
  for (const r of rows) expect(r.cells.length, r.label).toBe(8);
  const range = (s: string) => s.match(/([A-Z][a-z]{2} \d{2}, \d{4}) - ([A-Z][a-z]{2} \d{2}, \d{4})/)!.slice(1, 3).map((d) => new Date(d + ' 12:00:00').getTime());
  const [cs, ce] = range(rows[0].label);
  const [ps, pe] = range(rows[1].label);
  expect(Math.round((ce - cs) / 86400000), 'current period is 7 days').toBe(6);
  expect(Math.round((pe - ps) / 86400000), 'previous period is 7 days').toBe(6);
  expect(Math.round((cs - pe) / 86400000), 'the periods follow each other').toBe(1);
});
