import { test, expect, openSupport, ensureTicket, ticketRow } from './_support/help';

// Manual: TC_QSTATUS_04. A ticket nobody has acted on shows Remarks "-" and an empty or "-" Expected Resolution Date.
test('SHS-QS-REMARKS-AND-EXPECTED-DATE-DEFAULT A ticket with no support action shows "-" in Remarks and a blank or "-" Expected Resolution Date', async ({ page }) => {
  const ticket = await ensureTicket(page);
  await openSupport(page, 'Query Status');
  const row = await ticketRow(page, ticket.subject);
  expect(row.remarks).toBe('-');
  expect(['', '-'], 'Expected Resolution Date is blank or a dash until support sets it').toContain(row.expected);
});
