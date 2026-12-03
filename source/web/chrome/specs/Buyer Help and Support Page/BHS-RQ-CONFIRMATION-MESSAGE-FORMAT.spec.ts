import { test, expect, ensureTicket } from './_support/help';

// Manual: TC_NOTIF_02. Uses the ticket raised earlier in the run. Exact format: "Ticket with ID: <TicketID> successfully raised by <Entity Name>".
test('BHS-RQ-CONFIRMATION-MESSAGE-FORMAT The success message follows the exact format "Ticket with ID: <TicketID> successfully raised by <Entity Name>"', async ({ page }) => {
  const ticket = await ensureTicket(page);
  expect(ticket.text).toMatch(/^Ticket with ID: [A-Z]{6}\d{9} successfully raised by MILTON BUYERS$/);
  expect(ticket.text).toContain(ticket.id);
  expect(ticket.text).toContain(ticket.entity);
});
