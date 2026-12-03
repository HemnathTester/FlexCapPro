import { test, expect, openDashboard, section } from './_support/dash';
// Manual: TC_BAGE_INTERVAL_04.
test("BD-AGE-04-LETTERS-IN-NUMBER-OF-INTERVALS-ARE-REJECTED Letters typed in Number of Intervals are not accepted", async ({ page }) => {
  await openDashboard(page);
  const interval = section(page, 'invoiceAgingByDays').locator('input').nth(0);
  const count = section(page, 'invoiceAgingByDays').locator('input').nth(1);
  await count.fill('abc');
  await count.press('Enter');
  await page.waitForTimeout(1500);
  expect(await count.inputValue()).not.toMatch(/[a-z]/i);
  expect((await section(page, 'invoiceAgingByDays').innerText()).replace(/\s+/g, ' ')).not.toMatch(/NaN|undefined/);
});
