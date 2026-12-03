import { test, expect, BIG, openInvoices } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21).
test("AS-DET-14-INVOICE-DATES-AND-OVERDUE-DAYS-ARE-VALID Invoice and due dates are written DD-Mon-YYYY and overdue days are never negative", async ({ page }) => {
  await openInvoices(page, BIG);
  await page.locator('select.page-size-select').selectOption('50');
  await page.waitForTimeout(3000);
  const rows = await page.locator('table tbody tr').evaluateAll((trs) => trs.map((t) => [...t.querySelectorAll('td')].map((c) => (c as HTMLElement).innerText.trim())));
  expect(rows.length).toBe(50);
  for (const r of rows) {
    expect(r[1], 'invoice date of ' + r[0]).toMatch(/^\d{2}-[A-Z][a-z]{2}-\d{4}$/);
    expect(r[2], 'due date of ' + r[0]).toMatch(/^\d{2}-[A-Z][a-z]{2}-\d{4}$/);
    expect(Number(r[5]), 'overdue days of ' + r[0]).toBeGreaterThanOrEqual(0);
    expect(r[4], 'currency of ' + r[0]).toBe('AED');
  }
});
