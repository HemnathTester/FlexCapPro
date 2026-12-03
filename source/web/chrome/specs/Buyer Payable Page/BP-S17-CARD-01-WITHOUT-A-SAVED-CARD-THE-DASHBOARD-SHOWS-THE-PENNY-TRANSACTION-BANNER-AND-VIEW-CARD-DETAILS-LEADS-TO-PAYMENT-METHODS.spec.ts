import { test, expect } from './_support/payable';

// Manual: extra (what the Buyer sees when no card is saved). Needs BP_NOCARD=yes: the saved card is deleted (owner approved on 2026-10-26 and 2026-10-28) and must be saved again afterwards with BC-S5-ADD-01 of the Buyer Add Card Page.
test("BP-S17-CARD-01-WITHOUT-A-SAVED-CARD-THE-DASHBOARD-SHOWS-THE-PENNY-TRANSACTION-BANNER Without a saved card the Dashboard shows the bulk payment penny transaction banner and VIEW CARD DETAILS leads to Payment Methods", async ({ page }) => {
  test.skip(process.env.BP_NOCARD !== 'yes', 'BP_NOCARD=yes is not set (this script deletes the saved card)');
  test.setTimeout(5 * 60 * 1000);
  const cards = page.waitForResponse((r) => /business-card\/getBusinessCardsByBusinessId/.test(r.url()), { timeout: 40000 });
  await page.goto('/freightForwarders/transaction');
  await cards;
  await page.waitForTimeout(1000);
  while ((await page.locator('button.delete-btn').count()) > 0) {
    const before = await page.locator('button.delete-btn').count();
    await page.locator('button.delete-btn').first().click();
    await page.locator('.swal2-confirm').click();
    await expect.poll(() => page.locator('button.delete-btn').count(), { timeout: 20000 }).toBeLessThan(before);
  }
  await page.goto('/freightForwarders/dashboard');
  const t = page.getByText('To enable bulk payments, a penny transaction is required to verify your payment method.');
  await expect(t).toBeVisible({ timeout: 40000 });
  const body = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(body).toContain('usually 1 AED');
  expect(body).toContain('The penny transaction amount will be refunded automatically within 24 hours.');
  await page.getByRole('button', { name: /VIEW CARD DETAILS/i }).click();
  await expect(page).toHaveURL(/transaction/, { timeout: 20000 });
});
