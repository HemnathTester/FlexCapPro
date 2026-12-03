import { test, expect, openSupport, subjectBox, queryBox, sendButton, ticketCalls } from './_support/help';

// Manual: TC_SUBJECT_03. Live message: "Subject is required."; Send stays disabled; no ticket request.
test('BHS-RQ-SUBJECT-MANDATORY Clearing the Subject shows "Subject is required.", keeps Send disabled and sends no ticket', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  const calls = await ticketCalls(page, async () => {
    await subjectBox(page).fill('Temporary');
    await queryBox(page).fill('Some query text');
    await subjectBox(page).fill('');
    await queryBox(page).click();
    await expect(page.getByText('Subject is required.')).toBeVisible();
    await expect(sendButton(page)).toBeDisabled();
    await sendButton(page).click({ force: true, timeout: 2000 }).catch(() => undefined);
  }, { block: true });
  expect(calls, 'no ticket request for an empty Subject').toBe(0);
});
