import { test, expect, openDashboard, openPayables } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21).
test("BD-RESP-01-DASHBOARD-AND-PAYABLES-FIT-A-PHONE-SCREEN On a 390 x 844 screen the Dashboard and Payables do not scroll sideways", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  await openDashboard(page);
  expect(await fits(), 'Dashboard').toBe(true);
  await openPayables(page);
  expect(await fits(), 'Payables').toBe(true);
});
