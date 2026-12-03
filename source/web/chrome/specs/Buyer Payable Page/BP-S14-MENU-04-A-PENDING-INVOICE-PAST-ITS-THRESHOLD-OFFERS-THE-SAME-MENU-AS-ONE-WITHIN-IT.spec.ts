import { test, expect, findRow, openRowMenu, menuItem, pickInvoice, pastThreshold, MENU_ALL, invoiceState, blockWrites } from './_support/payable';

// Manual: extra. Corrected 2026-10-31 (was tagged as a defect on a wrong assumption). Read only. Open question OQ-BP-14: should the menu hide Make Payment when the click is always refused?
test("BP-S14-MENU-04-A-PENDING-INVOICE-PAST-ITS-THRESHOLD-OFFERS-THE-SAME-MENU-AS-ONE-WITHIN-IT A Pending invoice past its threshold still offers Make Payment and Reject Invoice in its three-dot menu (the same two items as on Beyond Threshold; Download is only the button of the Action column)", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  const { inv } = await pickInvoice(page, pastThreshold);
  expect(inv, 'a Pending invoice past its threshold exists').toBeTruthy();
  const row = await findRow(page, inv.invoiceNumber);
  const menu = await openRowMenu(page, row);
  test.info().annotations.push({ type: "observed", description: inv.invoiceNumber + ": " + menu.join(" / ") });
  expect(menu, inv.invoiceNumber + ' threshold ' + String(inv.thresholdDate).slice(0, 10)).toEqual(expect.arrayContaining(["Make Payment", "Reject Invoice"]));
});
