import { test, expect, masterTab, savedTab, showingLabel, showing } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-E2E-02-DASHBOARD-TO-INVOICE-MASTER-SAVED-REPORTS-AND-BACK From the dashboard use the side menu to open Reports, go to Saved Reports and back to Invoice Master with the data intact", async ({ page }) => {
  await page.goto('/freightForwarders/dashboard');
  await page.locator('aside a', { hasText: 'Reports' }).first().click();
  await expect(masterTab(page)).toBeVisible({ timeout: 20000 });
  await expect(showingLabel(page)).toBeVisible({ timeout: 25000 });
  const total = (await showing(page)).total;
  await savedTab(page).click();
  await expect(page.locator('.report-header-controls')).toHaveCount(2, { timeout: 20000 });
  await masterTab(page).click();
  await expect(showingLabel(page)).toBeVisible({ timeout: 25000 });
  expect((await showing(page)).total, 'same invoices after coming back').toBe(total);
});
