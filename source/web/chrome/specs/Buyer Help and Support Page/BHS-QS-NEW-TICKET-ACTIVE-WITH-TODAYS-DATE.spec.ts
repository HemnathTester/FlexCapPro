import { test, expect, openSupport, ensureTicket, ticketRow } from './_support/help';

// Manual: TC_QSTATUS_03 (status OPEN in the manual suite; ACTIVE live). Uses the ticket raised earlier in the run.
test('BHS-QS-NEW-TICKET-ACTIVE-WITH-TODAYS-DATE A newly raised ticket shows status ACTIVE and today\'s date as its Query Date', async ({ page }) => {
  const ticket = await ensureTicket(page);
  await openSupport(page, 'Query Status');
  const row = await ticketRow(page, ticket.subject);
  expect(row.status).toBe('ACTIVE');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const m = row.date.match(/^(\d{2})-([A-Z][a-z]{2})-(\d{4})$/);
  expect(m, `Query Date "${row.date}" is dd-Mon-yyyy`).not.toBeNull();
  const shown = new Date(Number(m![3]), months.indexOf(m![2]), Number(m![1])).getTime();
  expect(Math.abs(shown - new Date().setHours(0, 0, 0, 0)), 'Query Date is today (±1 day for time zones)').toBeLessThanOrEqual(86400000);
});
