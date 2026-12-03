import { test, expect, openHelp, topTab, subTab, answerNoTickets } from './_support/help';

// Manual: TC_QSTATUS_06. The ticket list is answered EMPTY locally (nothing is written): the buyer account has tickets from earlier runs and a ticket cannot be deleted.
// LIVE (before the first ticket was raised on 2026-10-21): the page said "No Tickets has been raised."
test('BHS-QS-EMPTY-STATE-NO-TICKETS Query Status shows a clear empty-state message when the user has raised no tickets', async ({ page }) => {
  await answerNoTickets(page);
  await openHelp(page);
  await topTab(page, 'Support').click();
  await subTab(page, 'Query Status').click();
  await expect(page.getByText('Your Queries')).toBeVisible();
  await expect(page.getByText(/No Tickets has been raised/i)).toBeVisible({ timeout: 20000 });
  await expect(page.locator('.table-row')).toHaveCount(0);
});
