import { test, expect, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-12-DATE-TYPE-DEFAULTS-TO-INVOICE-DATE The Date Type filter starts on Invoice Date", async ({ page }) => {
  await openInvoiceMaster(page);
  await expect(page.locator('.ng-value-label', { hasText: 'Invoice Date' })).toBeVisible();
});
