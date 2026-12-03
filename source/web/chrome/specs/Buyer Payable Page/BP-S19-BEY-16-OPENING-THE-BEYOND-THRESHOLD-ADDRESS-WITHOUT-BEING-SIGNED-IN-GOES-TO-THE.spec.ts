import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-16-OPENING-THE-BEYOND-THRESHOLD-ADDRESS-WITHOUT-BEING-SIGNED-IN-GOES-TO-THE Opening the Beyond Threshold address without being signed in goes to the sign-in page and shows no invoice", async ({ page, browser }) => {
  test.setTimeout(4 * 60 * 1000);
  const { context, page: p } = await signedOutPage(browser);
  await p.goto(BEYOND, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(6000);
  expect(p.url()).toMatch(/signin|login/i);
  expect(await p.locator('table tbody tr').count()).toBe(0);
  await context.close();
});
