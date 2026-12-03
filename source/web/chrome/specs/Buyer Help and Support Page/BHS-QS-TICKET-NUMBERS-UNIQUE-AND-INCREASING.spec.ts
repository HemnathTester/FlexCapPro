import { test, expect, openSupport, ensureTicket, gridRows } from './_support/help';

// Manual: TC_QSTATUS_08 (sequential and unique). The ticket numbers listed are unique and the list runs in increasing order, and the ticket
// raised in this run is in the list. (Gaps are normal: the sequence is shared. Later scenarios in a run raise more tickets, so "newest is highest" is not checked.)
test('BHS-QS-TICKET-NUMBERS-UNIQUE-AND-INCREASING Ticket numbers are unique and increase down the list, and the ticket raised in this run is listed', async ({ page }) => {
  const ticket = await ensureTicket(page);
  await openSupport(page, 'Query Status');
  const rows = gridRows(page);
  const numbers: number[] = [];
  for (let i = 0; i < await rows.count(); i++) numbers.push(Number((await rows.nth(i).locator('.table-cell').first().innerText()).trim()));
  expect(new Set(numbers).size, `unique numbers in ${numbers.join(',')}`).toBe(numbers.length);
  expect(numbers, 'listed in increasing order').toEqual([...numbers].sort((a, b) => a - b));
  const newest = Number(ticket.id.replace(/\D/g, ''));
  expect(numbers).toContain(newest);
});
