import { test, expect, showing, pageNav, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-15-FIRST-AND-LAST-BUTTONS-GO-TO-THE-ENDS Last opens the final page and First returns to rows 1 to 10", async ({ page }) => {
  await openInvoiceMaster(page);
  const total = (await showing(page)).total;
  await pageNav(page).nth(3).click();
  await page.waitForTimeout(1800);
  const last = await showing(page);
  expect(last.to, 'the last page ends at the last invoice').toBe(total);
  await pageNav(page).nth(0).click();
  await page.waitForTimeout(1800);
  expect(await showing(page)).toMatchObject({ from: 1, to: 10 });
});
