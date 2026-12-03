import { test, expect, openDashboard, statsTable, rawOf } from './_support/dash';
// Manual: TC_CALC_PERIOD_ROLLFWD_02.
test("BD-CAL-07-PREVIOUS-CLOSING-EQUALS-CURRENT-OPENING The Previous Period closing balance equals the Current Period opening balance", async ({ page }) => {
  await openDashboard(page);
  const [cur, prev] = await statsTable(page);
  expect(rawOf(prev.cells[7]), 'previous closing vs current opening').toBe(rawOf(cur.cells[0]));
});
