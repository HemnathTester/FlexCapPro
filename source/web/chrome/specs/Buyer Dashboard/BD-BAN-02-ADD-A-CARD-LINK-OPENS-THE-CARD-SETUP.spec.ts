import { test, expect, openDashboard } from './_support/dash';
// Manual: TC_BDASH_BANNER_02. VERIFIED 2026-10-21: the click opens nothing (no dialog, no new tab, same address).
test("BD-BAN-02-ADD-A-CARD-LINK-OPENS-THE-CARD-SETUP Clicking \"Click to add a card & complete setup\" opens the card setup flow @known-defect", async ({ page, context }) => {
  await openDashboard(page);
  const url0 = page.url();
  const popup = context.waitForEvent('page', { timeout: 5000 }).then(() => true).catch(() => false);
  await page.getByText('Click to add a card & complete setup').click();
  await page.waitForTimeout(2500);
  const dialogs = await page.locator('mat-dialog-container, .modal-dialog, .p-dialog, [role=dialog]').count();
  expect(dialogs > 0 || page.url() !== url0 || (await popup), 'a card setup flow opens (dialog, new page or new address)').toBe(true);
});
