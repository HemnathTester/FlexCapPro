import { test, expect, pageNav, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-16-PAGING-BUTTONS-ARE-DISABLED-AT-THE-ENDS First and Previous are disabled on the first page; Next and Last are disabled on the last page", async ({ page }) => {
  await openInvoiceMaster(page);
  await expect(pageNav(page).nth(0)).toBeDisabled();
  await expect(pageNav(page).nth(1)).toBeDisabled();
  await expect(pageNav(page).nth(2)).toBeEnabled();
  await pageNav(page).nth(3).click();
  await page.waitForTimeout(1800);
  await expect(pageNav(page).nth(2)).toBeDisabled();
  await expect(pageNav(page).nth(3)).toBeDisabled();
});
