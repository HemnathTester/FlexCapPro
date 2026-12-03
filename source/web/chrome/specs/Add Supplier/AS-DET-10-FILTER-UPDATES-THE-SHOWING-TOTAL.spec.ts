import { test, expect, BIG, filterBox, showing, openInvoices } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21). VERIFIED 2026-10-21: with one row left the label still reads "Showing 1 to 10 of 1201".
test("AS-DET-10-FILTER-UPDATES-THE-SHOWING-TOTAL After filtering to one invoice, \"Showing ... of N\" says 1 @known-defect", async ({ page }) => {
  await openInvoices(page, BIG);
  const first = (await page.locator('table tbody tr').first().locator('td').first().innerText()).trim();
  await filterBox(page).fill(first);
  await page.waitForTimeout(2200);
  expect(await page.locator('table tbody tr').count()).toBe(1);
  expect((await showing(page)).total, 'the total follows the filter').toBe(1);
});
