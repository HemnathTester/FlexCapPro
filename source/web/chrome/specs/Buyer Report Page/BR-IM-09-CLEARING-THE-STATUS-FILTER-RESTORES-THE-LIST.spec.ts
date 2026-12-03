import { test, expect, showing, statusSelect, pickStatus, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-09-CLEARING-THE-STATUS-FILTER-RESTORES-THE-LIST Removing the chosen status brings the full invoice list back", async ({ page }) => {
  await openInvoiceMaster(page);
  const all = (await showing(page)).total;
  await pickStatus(page, 'PAID OFFLINE');
  await statusSelect(page).locator('.ng-clear-wrapper').click();
  await page.waitForTimeout(2200);
  expect((await showing(page)).total).toBe(all);
});
