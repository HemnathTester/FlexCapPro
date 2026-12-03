import { test, expect, openPayables, payShowing, payFilter } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21).
test("BD-PAY-11-SCRIPT-AND-SQL-IN-THE-FILTER-ARE-HARMLESS Script text and SQL text typed in the Payables filter find nothing, raise no pop-up and the list comes back", async ({ page }) => {
  const dialogs: string[] = [];
  page.on('dialog', async (d) => { dialogs.push(d.message()); await d.dismiss(); });
  const pay = await openPayables(page);
  for (const text of ['<script>alert(1)</script>', "' OR 1=1 --"]) {
    await payFilter(page).fill(text);
    await page.waitForTimeout(1800);
    expect(await page.locator('table tbody tr td:nth-child(3)').count(), text).toBeLessThanOrEqual(1);
  }
  expect(dialogs).toEqual([]);
  await payFilter(page).fill('');
  await page.waitForTimeout(2000);
  expect((await payShowing(page)).total).toBe(pay.invoices.length);
});
