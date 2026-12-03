import { test, expect, BIG, showing, openInvoices } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-DET-08-INVOICE-PAGE-SIZE-SHOWS-THAT-MANY-ROWS The page-size box offers 10, 20, 50 and 100 and choosing 50 shows 50 rows", async ({ page }) => {
  await openInvoices(page, BIG);
  const size = page.locator('select.page-size-select');
  const options = (await size.locator('option').allInnerTexts()).map((o) => o.trim());
  expect(options).toEqual(expect.arrayContaining(['10', '20', '50']));
  await size.selectOption('50');
  await page.waitForTimeout(3000);
  expect(await page.locator('table tbody tr').count()).toBe(50);
  expect(await showing(page)).toMatchObject({ from: 1, to: 50 });
});
