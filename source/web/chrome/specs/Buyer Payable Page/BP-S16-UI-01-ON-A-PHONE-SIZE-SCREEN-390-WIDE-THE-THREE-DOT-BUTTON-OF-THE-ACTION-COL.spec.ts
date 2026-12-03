import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, invoiceState, invoiceData, payFilter, payRows, parseAmount, bulkUpload, bulkCsv, hppOf, openPayPage, UPLOAD, ymd } from './_support/payable';
const G1 = process.env.BP_G1 ?? '';
const G2 = process.env.BP_G2 ?? '';
const g = (tag: string) => (/^G[A-D]$/.test(tag) ? G1 : G2) + tag;

// Manual: extra (responsive). Gap review 2026-10-28 (Buyer Payable Page). Does not change data.
test("BP-S16-UI-01-ON-A-PHONE-SIZE-SCREEN-390-WIDE-THE-THREE-DOT-BUTTON-OF-THE-ACTION-COL @known-defect On a phone-size screen (390 wide) the three-dot button of the Action column can be reached and clicked after scrolling the grid to the right", async ({ page, browser }) => {
  test.setTimeout(8 * 60 * 1000);
  await page.setViewportSize({ width: 390, height: 800 });
  const pay = await openPayables(page);
  const inv = (pay.invoices as any[]).find((i) => i.invoiceStatus === 'PENDING');
  const row = await findRow(page, inv.invoiceNumber);
  await page.locator('.bh-table-responsive').evaluate((e) => { e.scrollLeft = e.scrollWidth; });
  await page.waitForTimeout(800);
  const dots = row.locator('td').last().locator('i.pi-ellipsis-v').first();
  const box = (await dots.boundingBox())!;
  const top = await dots.evaluate((el, p) => { const e = document.elementFromPoint(p.x + 5, p.y + 5) as HTMLElement | null; return e ? { tag: e.tagName, own: e.closest('td') === el.closest('td') } : null; }, box);
  expect(top?.own, 'the element at the three-dot button belongs to the Action cell (found ' + JSON.stringify(top) + ')').toBe(true);
  expect(await openRowMenu(page, row)).toContain('Make Payment');
});
