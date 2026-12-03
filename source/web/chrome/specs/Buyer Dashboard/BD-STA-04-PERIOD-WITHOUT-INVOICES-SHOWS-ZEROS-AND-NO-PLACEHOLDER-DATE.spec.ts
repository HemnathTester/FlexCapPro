import { test, expect, openDashboard, statsTable, zeroStatistics, statsFor } from './_support/dash';
// Manual: TC_BDASH_STATS_04. The page part answers the statistics request with zeros locally; the service part asks the real service for an old, empty period.
test("BD-STA-04-PERIOD-WITHOUT-INVOICES-SHOWS-ZEROS-AND-NO-PLACEHOLDER-DATE A period with no invoices shows 0 everywhere, 0.00% in the comparison and no 1970 placeholder date @known-defect", async ({ page }) => {
  await zeroStatistics(page);
  await openDashboard(page);
  const rows = await statsTable(page);
  for (const r of rows.slice(0, 2)) for (const c of r.cells) expect(c.text, r.label).toBe('0');
  for (const c of rows[2].cells) expect(c.text).toBe('0.00%');
  const text = (await page.locator('#statistics').innerText()).replace(/\s+/g, ' ');
  expect(text).not.toMatch(/Jan 01, 1970|NaN|Infinity|undefined/);
  const real = await statsFor(page, '2020-01-01', '2020-01-07');
  expect(JSON.stringify(real.data.current.raisedInRange), 'the service gives real dates for an empty period').not.toContain('1970');
});
