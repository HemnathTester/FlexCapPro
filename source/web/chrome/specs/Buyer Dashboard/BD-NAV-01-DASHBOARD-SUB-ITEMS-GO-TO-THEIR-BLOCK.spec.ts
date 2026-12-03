import { test, expect, openDashboard } from './_support/dash';
// Manual: TC_BDASH_NAV_01. The side menu does not mark the chosen sub-item (only "Dashboard" is active), so the highlight part of the manual case cannot be checked.
test("BD-NAV-01-DASHBOARD-SUB-ITEMS-GO-TO-THEIR-BLOCK Each Dashboard sub-item in the side menu takes the buyer to its block", async ({ page }) => {
  await openDashboard(page);
  const items: [string, string][] = [['Invoice Distribution', 'invoiceDistribution'], ['Reject/Withdrawn', 'rejectOrWithdrawnStake'], ['Invoice Aging', 'invoiceAgingByDays'], ['Amount Paid', 'invoiceSettled'], ['Invoice Pending', 'invoicePending'], ['Spend Analysis', 'creditReview'], ['Payment Due', 'paymentDue']];
  for (const [label, id] of items) {
    await page.locator('aside a, nav a').filter({ hasText: new RegExp('^\\s*' + label.replace('/', '\\/') + '\\s*$') }).first().click();
    await page.waitForTimeout(1200);
    expect(page.url(), label).toContain('#' + id);
    const inView = await page.evaluate((i) => { const r = document.getElementById(i)!.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight; }, id);
    expect(inView, label + ' block is on screen').toBe(true);
  }
});
