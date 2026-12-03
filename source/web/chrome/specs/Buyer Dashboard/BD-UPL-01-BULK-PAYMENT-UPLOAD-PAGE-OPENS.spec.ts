import { test, expect, openUpload } from './_support/dash';
// Manual: TC_PAY_UPLOAD_01. LIVE: the manual text says "Upload Payment ++" at the bottom-left of the grid; the flow is the side-menu item "Pay Invoices in Bulk".
test("BD-UPL-01-BULK-PAYMENT-UPLOAD-PAGE-OPENS Pay Invoices in Bulk opens the Upload Payment File page that takes one CSV file", async ({ page }) => {
  await openUpload(page);
  await expect(page.getByText('Click here to download sample format Payment CSV file')).toBeVisible();
  await expect(page.getByText('Only CSV files are allowed')).toBeVisible();
  await expect(page.getByText('MAXIMUM FILE SIZE : 10 MB')).toBeVisible();
  await expect(page.locator('input[type=file]')).toHaveAttribute('accept', '.csv');
  await expect(page.getByRole('button', { name: 'Generate Payment File' })).toBeVisible();
});
