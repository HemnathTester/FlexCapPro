import { test, expect, openSupport, ensureTicket, ticketRow } from './_support/help';

// KNOWN DEFECT (UAT): every ticket downloads a file named "invoice.pdf", whatever was attached. Uses the ticket raised earlier in the run
// (attachment shs-clean.pdf); raises one only if none exists yet.
test('SHS-QS-DOWNLOAD-FILENAME-MATCHES-ATTACHMENT The downloaded file is the one attached to the ticket, with its own file name @known-defect', async ({ page }) => {
  const ticket = await ensureTicket(page);
  await openSupport(page, 'Query Status');
  const { row } = await ticketRow(page, ticket.subject);
  const download = page.waitForEvent('download', { timeout: 15000 });
  await row.locator('.action-icon').click();
  expect((await download).suggestedFilename(), `attached file was ${ticket.file}`).toBe(ticket.file);
});
