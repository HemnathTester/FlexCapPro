import { test, expect, UPLOAD, openPayables } from './_support/payable';

// Manual: extra (failure case: the bulk file charges the saved card). Needs BP_NOCARD=yes: no card is saved on the Buyer account (owner approved deleting it on 2026-10-26; save it again with BC-S5-ADD-01 afterwards). Nothing is uploaded or paid.
test("BP-S12-BULK-30-WITHOUT-A-SAVED-CARD-THE-BULK-UPLOAD-PAGE-ASKS-FOR-A-CARD-FIRST Without a saved card the bulk payment page shows \"No Saved Card Found\" with Add Card and Cancel; Add Card leads to Payment Methods and nothing can be uploaded", async ({ page }) => {
  test.skip(process.env.BP_NOCARD !== 'yes', 'BP_NOCARD=yes is not set (this script needs a Buyer account without a saved card)');
  test.setTimeout(5 * 60 * 1000);
  await openPayables(page);
  const uploads: string[] = [];
  page.on('request', (r) => { if (/payable\/upload|scan-for-malware/.test(r.url()) && r.method() === 'POST') uploads.push(r.url()); });
  await page.goto(UPLOAD);
  const dlg = page.locator('.swal2-popup, [role=dialog], mat-dialog-container').filter({ hasText: 'No Saved Card Found' }).first();
  await expect(dlg).toBeVisible({ timeout: 30000 });
  const t = (await dlg.innerText()).replace(/\s+/g, ' ');
  expect(t).toContain('Please save a card to proceed with bulk payment and upload payment details.');
  await expect(dlg.getByRole('button', { name: 'Add Card' })).toBeVisible();
  await expect(dlg.getByRole('button', { name: 'Cancel' })).toBeVisible();
  // Cancel: nothing is sent
  await dlg.getByRole('button', { name: 'Cancel' }).click();
  await page.waitForTimeout(1500);
  test.info().annotations.push({ type: 'observed', description: 'after Cancel: ' + page.url() + ' | ' + (await page.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 200) });
  expect(uploads).toEqual([]);
  // Add Card leads to Payment Methods
  await page.goto(UPLOAD);
  await expect(dlg).toBeVisible({ timeout: 30000 });
  await dlg.getByRole('button', { name: 'Add Card' }).click();
  await expect(page).toHaveURL(/transaction|card|payment/i, { timeout: 20000 });
  expect(uploads).toEqual([]);
});
