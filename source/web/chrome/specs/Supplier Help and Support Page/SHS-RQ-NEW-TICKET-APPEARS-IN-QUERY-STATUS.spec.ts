import { test, expect, openSupport, ensureTicket, ticketRow } from './_support/help';

// Manual: TC_RQFLOW_05. Uses the ticket raised earlier in the run (raises one only if none exists yet). Status and date of the ticket: SHS-QS-NEW-TICKET-ACTIVE-WITH-TODAYS-DATE.
test('SHS-RQ-NEW-TICKET-APPEARS-IN-QUERY-STATUS A newly raised ticket appears in the Query Status grid, once, with its Ticket No. and Subject', async ({ page }, testInfo) => {
  const ticket = await ensureTicket(page);
  testInfo.annotations.push({ type: 'ticket', description: ticket.id });
  await openSupport(page, 'Query Status');
  const row = await ticketRow(page, ticket.subject);
  expect(row.number, 'Ticket No. is the numeric part of the ticket ID').toBe(Number(ticket.id.replace(/\D/g, '')));
  expect(row.subject).toBe(ticket.subject);
});
