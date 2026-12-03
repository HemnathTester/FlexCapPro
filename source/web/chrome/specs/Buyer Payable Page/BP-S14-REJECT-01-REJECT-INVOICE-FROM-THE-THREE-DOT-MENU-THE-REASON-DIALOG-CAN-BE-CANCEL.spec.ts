import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, pickInvoice, withinThreshold, pastThreshold, MENU_ALL, mpNum, MP_PREFIX, invoiceState, invoiceData, payFilter, payRows, parseAmount } from './_support/payable';

// Manual: TC_PAY_020..024 (menu route). Page-level review 2026-10-26 (Action column > three-dot menu). REAL ACTION on an invoice raised for this purpose (owner approved 2026-10-26); runs once per invoice.
test("BP-S14-REJECT-01-REJECT-INVOICE-FROM-THE-THREE-DOT-MENU-THE-REASON-DIALOG-CAN-BE-CANCEL Reject Invoice from the three-dot menu: the reason dialog can be cancelled without change, and rejecting with a reason makes the invoice REJECTED", async ({ page }) => {
  test.setTimeout(6 * 60 * 1000);
  test.skip(!MP_PREFIX, 'BP_MP_PREFIX is not set: this script really pays / rejects an invoice raised for the Make Payment checks');
  const n = mpNum('MPD');
  const s0 = await invoiceState(page, n);
  test.skip(s0.status !== 'PENDING', 'the invoice is not Pending any more');
  const dialog = () => page.locator('mat-dialog-container, [role=dialog], .swal2-popup').filter({ has: page.locator('select#reasonType') }).first();
  const row = await findRow(page, n);
  await openRowMenu(page, row);
  await menuItem(row, 'Reject Invoice').click();
  await expect(dialog()).toBeVisible({ timeout: 15000 });
  console.log('REJECT dialog:', (await dialog().innerText()).replace(/\s+/g, ' ').slice(0, 400), '| options:', JSON.stringify(await dialog().locator('select#reasonType option').allInnerTexts()));
  await dialog().getByRole('button', { name: /Cancel|Close/i }).first().click().catch(() => page.keyboard.press('Escape'));
  await page.waitForTimeout(1000);
  expect((await invoiceState(page, n)).status).toBe('PENDING');
  const row2 = await findRow(page, n);
  await openRowMenu(page, row2);
  await menuItem(row2, 'Reject Invoice').click();
  await expect(dialog()).toBeVisible({ timeout: 15000 });
  const opts = (await dialog().locator('select#reasonType option').allInnerTexts()).map((o) => o.trim());
  const pick = opts.find((o) => o && !/select|choose/i.test(o) && !/other/i.test(o))!;
  await dialog().locator('select#reasonType').selectOption({ label: pick });
  await dialog().getByRole('button', { name: /^Reject/ }).click();
  await page.getByRole('button', { name: 'Proceed' }).click();
  await expect.poll(async () => (await invoiceState(page, n)).status, { timeout: 60000, intervals: [2000] }).toMatch(/REJECT/);
});
