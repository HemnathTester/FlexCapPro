import { test, expect, ensureTicket, dashboardToHelp, topTab, subTab, gridRows } from './_support/help';

// Manual: TC_E2E_04. Dashboard -> Help -> Support -> Query Status: "Your Queries" lists the entity's tickets with status and dates.
test('BHS-E2E-CHECK-TICKET-STATUS From the Dashboard a user opens Help, Support, Query Status and sees "Your Queries" with tickets, statuses and dates', async ({ page }) => {
  await dashboardToHelp(page);
  await topTab(page, 'Support').click();
  await subTab(page, 'Query Status').click();
  await expect(page.getByText('Your Queries')).toBeVisible();
  await expect(gridRows(page).first()).toBeVisible({ timeout: 20000 });
  const first = (await gridRows(page).first().locator('.table-cell').allInnerTexts()).map((c) => c.trim());
  expect(first[3]).toMatch(/^\d{2}-[A-Z][a-z]{2}-\d{4}$/);
  expect(first[4]).toMatch(/\S/);
});
