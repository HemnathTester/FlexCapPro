import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, pickInvoice, withinThreshold, pastThreshold, MENU_ALL, mpNum, MP_PREFIX, invoiceState, invoiceData, payFilter, payRows, parseAmount } from './_support/payable';

// Manual: TC_PAY_025. Page-level review 2026-10-26 (Action column > three-dot menu). Read only.
test("BP-S14-MENU-06-THE-DOWNLOAD-BUTTON-OF-THE-ACTION-COLUMN-AND-THE-DOWNLOAD-ITEM-OF-THE- The Download button of the Action column and the Download item of the menu ask for the same invoice file", async ({ page }) => {
  test.setTimeout(6 * 60 * 1000);
  const { inv } = await pickInvoice(page, withinThreshold);
  const row = await findRow(page, inv.invoiceNumber);
  const fs = await import('node:fs');
  const get = async (open: () => Promise<void>) => { const dl = page.waitForEvent('download', { timeout: 40000 }); await open(); const d = await dl; return { name: d.suggestedFilename(), size: fs.statSync((await d.path())!).size }; };
  const a = await get(async () => { await row.locator('td').last().locator('button:has(i.pi-download)').first().click(); });
  const b = await get(async () => { await openRowMenu(page, row); await menuItem(row, 'Download').click(); });
  expect(a.size).toBeGreaterThan(0);
  expect(b.name).toBe(a.name);
  expect(b.size).toBe(a.size);
});
