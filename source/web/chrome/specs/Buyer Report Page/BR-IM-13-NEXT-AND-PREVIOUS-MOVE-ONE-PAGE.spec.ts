import { test, expect, showing, pageNav, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-13-NEXT-AND-PREVIOUS-MOVE-ONE-PAGE Next shows rows 11 to 20, Previous goes back to rows 1 to 10", async ({ page }) => {
  await openInvoiceMaster(page);
  await pageNav(page).nth(2).click();
  await page.waitForTimeout(1800);
  expect(await showing(page)).toMatchObject({ from: 11, to: 20 });
  await pageNav(page).nth(1).click();
  await page.waitForTimeout(1800);
  expect(await showing(page)).toMatchObject({ from: 1, to: 10 });
});
