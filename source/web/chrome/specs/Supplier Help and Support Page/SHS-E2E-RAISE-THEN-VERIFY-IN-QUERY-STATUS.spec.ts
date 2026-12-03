import { test, expect, openSupport, raiseTicket, subTab, ticketRow, uniqueStamp, files } from './_support/help';

// Manual: TC_E2E_05. CREATES ONE REAL TICKET in UAT. Raise with distinctive values, go straight to Query Status, find the ticket.
// (The Query Type column is not asserted here: it shows N/A on every ticket, tracked by SHS-QS-QUERY-TYPE-COLUMN-SHOWS-TYPE.)
test('SHS-E2E-RAISE-THEN-VERIFY-IN-QUERY-STATUS A ticket raised with distinctive values is in Query Status straight away with the same Subject, today\'s date and status ACTIVE', async ({ page }, testInfo) => {
  await openSupport(page, 'Raise Query');
  const subject = uniqueStamp('E2E');
  const ticket = await raiseTicket(page, { category: 'Business Query', type: 'Payment Related Queries', subject, message: `Distinct E2E query ${subject}`, file: files.pdf('shs-e2e-status.pdf') });
  testInfo.annotations.push({ type: 'ticket', description: ticket.id });
  await page.locator('.swal2-confirm').click();

  await subTab(page, 'Query Status').click();
  const row = await ticketRow(page, subject);
  expect(row.subject).toBe(subject);
  expect(row.status).toBe('ACTIVE');
  expect(row.number).toBe(Number(ticket.id.replace(/\D/g, '')));
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const m = row.date.match(/^(\d{2})-([A-Z][a-z]{2})-(\d{4})$/)!;
  const shown = new Date(Number(m[3]), months.indexOf(m[2]), Number(m[1])).getTime();
  expect(Math.abs(shown - new Date().setHours(0, 0, 0, 0)), 'Query Date is today (±1 day)').toBeLessThanOrEqual(86400000);
});
