import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_063. Download of the sample is also checked by BD-UPL-02; this script adds the column list.
test("BP-S4-UPL-09-SAMPLE-TEMPLATE-HAS-THE-ELEVEN-DOCUMENTED-COLUMNS The sample payment CSV has the eleven columns Invoice Number ... Reason", async ({ page }) => {
  const seen = await blockWrites(page);
  await page.goto('/freightForwarders/uploadFile');
  await expect(page.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
  const [sample] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.getByText('Click here to download sample format Payment CSV file').click()]);
  const header = (await import('node:fs')).readFileSync((await sample.path())!, 'utf8').split(/\r?\n/)[0];
  const row = header.split(',').map((c, i) => (i === 0 ? 'QA-NOSUCH-0001' : /amount/i.test(c) ? '1' : /date/i.test(c) ? '2026-12-31' : 'x')).join(',');
  const csv = header + '\n' + row + '\n';
  const generate = page.getByRole('button', { name: 'Generate Payment File' });
  expect(header.split(',')).toEqual(['Invoice Number', 'Supplier Business Legal Name', 'Buyer Unique ID', 'Invoice Date', 'Invoice Due Date', 'Invoice Amount', 'Payment Amount', 'Payment Currency', 'Suppliers email ID', 'Buyers email ID', 'Reason']);
  expect(seen).toEqual([]);
});
