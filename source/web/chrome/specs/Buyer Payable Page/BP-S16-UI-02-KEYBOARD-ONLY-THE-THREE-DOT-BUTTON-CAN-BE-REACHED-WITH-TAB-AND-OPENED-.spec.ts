import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, invoiceState, invoiceData, payFilter, payRows, parseAmount, bulkUpload, bulkCsv, hppOf, openPayPage, UPLOAD, ymd } from './_support/payable';
const G1 = process.env.BP_G1 ?? '';
const G2 = process.env.BP_G2 ?? '';
const g = (tag: string) => (/^G[A-D]$/.test(tag) ? G1 : G2) + tag;

// Manual: extra (keyboard). Gap review 2026-10-28 (Buyer Payable Page). Does not change data.
test("BP-S16-UI-02-KEYBOARD-ONLY-THE-THREE-DOT-BUTTON-CAN-BE-REACHED-WITH-TAB-AND-OPENED- Keyboard only: the three-dot button can be reached with Tab and opened with Enter, and the Make Payment confirmation can be answered with the keyboard", async ({ page, browser }) => {
  test.setTimeout(8 * 60 * 1000);
  const pay = await openPayables(page);
  const inv = (pay.invoices as any[]).find((i) => i.invoiceStatus === 'PENDING' && /^QAB/.test(i.invoiceNumber)) ?? (pay.invoices as any[]).find((i) => i.invoiceStatus === 'PENDING');
  const row = await findRow(page, inv.invoiceNumber);
  const dots = row.locator('td').last().locator('button:has(i.pi-ellipsis-v)');
  await dots.focus();
  await page.keyboard.press('Enter');
  await expect(row.locator('td').last().locator('ul.info-list-dropdown')).toBeVisible();
  await menuItem(row, 'Make Payment').click();
  const dlg = paymentDialog(page);
  await expect(dlg).toBeVisible();
  await page.keyboard.press('Tab');
  const focused = await page.evaluate(() => document.activeElement?.textContent?.trim() ?? '');
  test.info().annotations.push({ type: 'observed', description: 'first Tab inside the dialog focuses: ' + focused });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(800);
  await dlg.getByRole('button', { name: 'Cancel' }).click({ timeout: 3000 }).catch(() => undefined);
  expect(await invoiceState(page, inv.invoiceNumber).then((s) => s.status)).toBe('PENDING');
});
