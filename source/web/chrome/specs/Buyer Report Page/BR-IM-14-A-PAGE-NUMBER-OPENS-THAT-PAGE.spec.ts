import { test, expect, showing, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-14-A-PAGE-NUMBER-OPENS-THAT-PAGE Clicking page number 3 shows rows 21 to 30", async ({ page }) => {
  await openInvoiceMaster(page);
  await page.getByText('3', { exact: true }).last().click();
  await page.waitForTimeout(1800);
  expect(await showing(page)).toMatchObject({ from: 21, to: 30 });
});
