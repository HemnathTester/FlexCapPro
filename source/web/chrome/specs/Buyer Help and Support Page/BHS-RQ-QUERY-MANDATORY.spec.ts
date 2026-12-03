import { test, expect, openSupport, subjectBox, queryBox, sendButton, ticketCalls } from './_support/help';

// Manual: TC_QUERY_03. Live message: "Message is required."; Send stays disabled; no ticket request.
test('BHS-RQ-QUERY-MANDATORY Clearing the query shows "Message is required.", keeps Send disabled and sends no ticket', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  const calls = await ticketCalls(page, async () => {
    await subjectBox(page).fill('Valid subject');
    await queryBox(page).fill('Temporary');
    await queryBox(page).fill('');
    await subjectBox(page).click();
    await expect(page.getByText('Message is required.')).toBeVisible();
    await expect(sendButton(page)).toBeDisabled();
    await sendButton(page).click({ force: true, timeout: 2000 }).catch(() => undefined);
  }, { block: true });
  expect(calls, 'no ticket request for an empty query').toBe(0);
});
