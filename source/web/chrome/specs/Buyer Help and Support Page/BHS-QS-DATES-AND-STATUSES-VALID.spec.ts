import { test, expect, openSupport, gridRows } from './_support/help';

// Extra (beyond the manual list), data quality of every listed ticket: Query Date is a real date in dd-Mon-yyyy and not in the future, and the
// Status is a known value. (Ticket numbers are checked by BHS-QS-TICKET-NUMBERS-UNIQUE-AND-INCREASING; the new ticket's date by BHS-QS-NEW-TICKET-ACTIVE-WITH-TODAYS-DATE.)
test('BHS-QS-DATES-AND-STATUSES-VALID Every ticket shows a real Query Date in dd-Mon-yyyy that is not in the future and a known Status', async ({ page }) => {
  await openSupport(page, 'Query Status');
  const rows = gridRows(page);
  const count = await rows.count();
  expect(count).toBeGreaterThan(0);

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const endOfToday = new Date(); endOfToday.setHours(23, 59, 59, 999);
  endOfToday.setDate(endOfToday.getDate() + 1); // allow one day of timezone difference
  const problems: string[] = [];

  for (let i = 0; i < count; i++) {
    const cells = (await rows.nth(i).locator('.table-cell').allInnerTexts()).map((c) => c.trim());
    const m = cells[3].match(/^(\d{2})-([A-Z][a-z]{2})-(\d{4})$/);
    if (!m || !months.includes(m[2])) { problems.push(`ticket ${cells[0]}: Query Date "${cells[3]}" is not dd-Mon-yyyy`); continue; }
    const date = new Date(Number(m[3]), months.indexOf(m[2]), Number(m[1]));
    if (date.getDate() !== Number(m[1])) problems.push(`ticket ${cells[0]}: Query Date "${cells[3]}" is not a real date`);
    if (date > endOfToday) problems.push(`ticket ${cells[0]}: Query Date "${cells[3]}" is in the future`);
    if (!/^(ACTIVE|OPEN|IN PROGRESS|RESOLVED|CLOSED)$/i.test(cells[4])) problems.push(`ticket ${cells[0]}: unknown Status "${cells[4]}"`);
  }
  expect(problems, problems.join(' || ')).toEqual([]);
});
