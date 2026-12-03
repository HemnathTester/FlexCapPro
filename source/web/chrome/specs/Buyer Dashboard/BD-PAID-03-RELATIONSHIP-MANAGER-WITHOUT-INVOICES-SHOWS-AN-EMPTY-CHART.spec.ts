import { test, expect, openDashboard, section, chartDrawn, pick } from './_support/dash';
// Manual: TC_BPAID_RM_02.
test("BD-PAID-03-RELATIONSHIP-MANAGER-WITHOUT-INVOICES-SHOWS-AN-EMPTY-CHART A Relationship Manager with no invoices gives an empty chart and no error @known-defect", async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await openDashboard(page);
  await pick(page, 'invoicePending', "All RM's", 'gayu');
  await expect(section(page, 'invoicePending')).toBeVisible();
  expect(await chartDrawn(page, 'invoicePending')).toBe(true);
  expect((await section(page, 'invoicePending').innerText()).replace(/\s+/g, ' ')).not.toMatch(/NaN|undefined|error/i);
  expect(errors).toEqual([]);
});
