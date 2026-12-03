import { test, expect, openPayables, statsFor, round2, MP_PREFIX } from './_support/payable';

// Manual: extra (Dashboard after a payment). Read only. 26-Oct-2026 is the day the BP-S14 invoices were paid (BP_MP_PREFIX).
test("BP-S18-FX-04-DASHBOARD-FIGURES-AGREE-WITH-THE-PAYABLES-PAGE-FOR-PAYMENTS-MADE-WITH-MAKE-PAYMENT The Dashboard stats for 26-Oct-2026 (Amount Settled, settled count) equal what the Payables list holds as paid on that day", async ({ page }) => {
  test.skip(!MP_PREFIX, 'BP_MP_PREFIX is not set');
  test.setTimeout(3 * 60 * 1000);
  const pay = await openPayables(page);
  const day = '2026-10-26';
  const paidThatDay = (pay.invoices as any[]).filter((i) => String(i.paymentDate ?? '').slice(0, 10) === day && i.invoiceStatus === 'PAID');
  const c = (await statsFor(page, day, day)).data.current.combined;
  console.log('dashboard', JSON.stringify({ settled: c.totalAmountSettled, n: c.countSettledWithinThreshold + c.countSettledAfterThreshold }), 'payables', JSON.stringify({ settled: paidThatDay.reduce((a, i) => a + i.paidAmount, 0), n: paidThatDay.length }));
  expect(round2(c.totalAmountSettled), 'Dashboard Amount Settled of the day').toBe(round2(paidThatDay.reduce((a, i) => a + i.paidAmount, 0)));
  expect(c.countSettledWithinThreshold + c.countSettledAfterThreshold, 'Dashboard settled count of the day').toBe(paidThatDay.length);
});
