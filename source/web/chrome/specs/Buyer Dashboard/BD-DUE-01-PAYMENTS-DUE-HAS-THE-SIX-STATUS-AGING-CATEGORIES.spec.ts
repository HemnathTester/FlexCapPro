import { test, expect, openDashboard, chartDrawn, optionsOf } from './_support/dash';
// Manual: TC_BPAYDUE_STACK_01. The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it.
test("BD-DUE-01-PAYMENTS-DUE-HAS-THE-SIX-STATUS-AGING-CATEGORIES Payments Due offers PENDING, PARTIALLY PAID and DISPUTED, each split into Overdue and Current", async ({ page }) => {
  const api = await openDashboard(page);
  const statuses = await optionsOf(page, 'paymentDue', 'OVERALL');
  expect(statuses).toEqual(['OVERALL', 'PENDING', 'PARTIALLY PAID', 'DISPUTED']);
  for (const s of ['PENDING', 'PARTIALLY_PAID', 'DISPUTED']) {
    const all = api.due.data[s]['2026'].AllQuarters;
    expect(Object.keys(all).sort(), s).toEqual(['overDue', 'pending']);
  }
  expect(await chartDrawn(page, 'paymentDue')).toBe(true);
});
