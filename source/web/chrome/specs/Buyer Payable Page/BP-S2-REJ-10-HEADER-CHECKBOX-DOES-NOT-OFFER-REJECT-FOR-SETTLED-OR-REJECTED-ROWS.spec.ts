import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case)
test("BP-S2-REJ-10-HEADER-CHECKBOX-DOES-NOT-OFFER-REJECT-FOR-SETTLED-OR-REJECTED-ROWS Ticking the header checkbox on the default view (REJECTED, DISPUTED and PAID rows) does not offer INVOICE REJECT @known-defect", async ({ page }) => {
  await openPayables(page);
  const statuses = [...new Set((await payRows(page)).map((r) => r['Payment Status']))];
  expect(statuses.some((s) => s !== 'PENDING'), 'the first page holds non-pending invoices: ' + statuses.join(', ')).toBe(true);
  await page.locator('input[type=checkbox]').first().check();
  await page.waitForTimeout(1500);
  const offered = await page.locator('button', { hasText: 'INVOICE REJECT' }).first().isEnabled().catch(() => false);
  expect(offered, 'INVOICE REJECT must not be offered while REJECTED / PAID rows are ticked (' + statuses.join(', ') + ')').toBe(false);
});
