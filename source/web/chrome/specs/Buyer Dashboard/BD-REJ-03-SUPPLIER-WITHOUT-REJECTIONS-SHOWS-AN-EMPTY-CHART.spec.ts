import { test, expect, openDashboard, section, chartDrawn, pick } from './_support/dash';
// Manual: TC_BREJ_FILTER_02.
test("BD-REJ-03-SUPPLIER-WITHOUT-REJECTIONS-SHOWS-AN-EMPTY-CHART A supplier with no withdrawn or rejected invoices gives an empty chart and no error @known-defect", async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await openDashboard(page);
  await pick(page, 'rejectOrWithdrawnStake', 'ALL SUPPLIERS', 'MILTON BUYERS');
  await expect(section(page, 'rejectOrWithdrawnStake')).toBeVisible();
  expect(await chartDrawn(page, 'rejectOrWithdrawnStake'), 'the chart area is still there').toBe(true);
  expect((await section(page, 'rejectOrWithdrawnStake').innerText()).replace(/\s+/g, ' ')).not.toMatch(/NaN|undefined|error/i);
  expect(errors).toEqual([]);
});
