import { test, expect } from './_support/dash';
// Manual: TC_SUP_NAV_02. The supplier list is answered empty locally (the account has 6 suppliers); nothing is written.
test("BD-SUP-02-NO-CONNECTED-SUPPLIERS-SHOWS-AN-EMPTY-STATE A buyer with no connected suppliers sees an empty-state message instead of a broken page @known-defect", async ({ page }) => {
  await page.route(/get-client-summary/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ code: 200, status: 'SUCCESS', message: 'Client summary data fetched successfully', data: [] }) }));
  await page.goto('/freightForwarders/clients');
  await expect(page.getByText(/haven.t added or mapped any suppliers yet/i)).toBeVisible({ timeout: 20000 });
  await expect(page.locator('.add-entity-btn')).toBeVisible();
  expect(await page.locator('tr.supplier-row').count()).toBe(0);
});
