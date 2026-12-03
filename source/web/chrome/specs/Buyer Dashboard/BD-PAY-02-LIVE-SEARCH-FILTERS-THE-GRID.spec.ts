import { test, expect, openPayables, payShowing, payFilter, payRows } from './_support/dash';
// Manual: TC_PAY_SEARCH_01. VERIFIED 2026-10-21 on the supplier detail grid (same grid component): the rows narrow but "Showing ... of N" keeps the old total (KI-AS-008). Checked here for Payables.
test("BD-PAY-02-LIVE-SEARCH-FILTERS-THE-GRID Typing in the filter box narrows the grid and updates \"Showing x to y of z\"", async ({ page }) => {
  const pay = await openPayables(page);
  await payFilter(page).fill('Invoicee_0025');
  await page.waitForTimeout(2200);
  const rows = await payRows(page);
  expect(rows.map((r) => r['Invoice Number'].toLowerCase())).toEqual(['invoicee_0025']);
  expect((await payShowing(page)).total, 'the total follows the filter').toBe(1);
  await payFilter(page).fill('PRODUBAI');
  await page.waitForTimeout(2200);
  for (const r of await payRows(page)) expect(r['Business Name']).toContain('PRODUBAI');
});
