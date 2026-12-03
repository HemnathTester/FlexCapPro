import { test, expect, openDashboard, statsTable } from './_support/dash';
// Manual: TC_CALC_CURRENCY_ROUND_02. The statistics answer is changed locally (pending amount 999,999); nothing is written.
test("BD-CAL-21-VALUE-JUST-BELOW-A-MILLION-IS-NOT-ROUNDED-UP An opening balance of 999,999 is not shown as 1.00 M", async ({ page }) => {
  await page.route(/invoice-statistics/, async (route) => {
    const res = await route.fetch().catch(() => null);
    if (!res) return;
    const j = await res.json();
    const set = (o: any): void => { if (o && typeof o === 'object') for (const k of Object.keys(o)) { if (k === 'totalAmountPending' && typeof o[k] === 'number') o[k] = 999999; else if (k === 'totalAmountPending' && o[k] && typeof o[k] === 'object') { o[k].currentValue = 999999; o[k].previousValue = 999999; } else set(o[k]); } };
    set(j);
    await route.fulfill({ response: res, json: j }).catch(() => undefined);
  });
  await openDashboard(page);
  const [cur] = await statsTable(page);
  expect(cur.cells[0].text, 'Opening Payable Balance of 999,999').not.toBe('1.00 M');
  expect(cur.cells[0].text).toMatch(/^999,999$|^1000\.00 K$|^999\.\d+ K$/);
});
