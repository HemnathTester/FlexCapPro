import { test, expect, openSupport, fillQuery, attach, sendButton, ticketCalls, files } from './_support/help';

// Manual: TC_QUERY_05 (spaces). The ticket call is intercepted and aborted, so no ticket is ever created by this scenario.
test('SHS-RQ-WHITESPACE-ONLY-INPUT Subject and query made only of spaces are not accepted as a ticket', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await fillQuery(page, '     ', '     ');
  await attach(page, files.pdf());

  const calls = await ticketCalls(page, async () => {
    await sendButton(page).click({ force: true, timeout: 3000 }).catch(() => undefined);
    await page.waitForTimeout(1500);
  }, { block: true });

  expect(calls, 'a ticket request was sent for whitespace-only Subject and query').toBe(0);
  await expect(page.locator('.swal2-popup')).toHaveCount(0);
});
