import { test, expect, openSuppliers } from './_support/supplier';
// Manual: TC-FUNC-007.
test("AS-CRIT-02-POPUP-SHOWS-THE-GOOD-AVERAGE-POOR-THRESHOLDS The pop-up lists GOOD, AVERAGE and POOR with their settlement, payment and pending thresholds", async ({ page }) => {
  await openSuppliers(page);
  await page.getByText('Click here to know the Status Criteria Reference').click();
  const table = page.locator('.criteria-table');
  await expect(table).toBeVisible();
  const text = (await table.innerText()).replace(/\s+/g, ' ');
  for (const h of ['Overall Settlement', 'Payment in Threshold', 'Pending Payment', 'Pending Threshold']) expect(text, h).toContain(h);
  expect(text).toMatch(/GOOD\s*>\s*80%/);
  expect(text).toMatch(/AVERAGE\s*<\s*80%/);
  expect(text).toMatch(/POOR\s*<\s*50%/);
  expect(text).toMatch(/GOOD.*≥\s*80% within threshold.*≤\s*20%/);
  expect(text).toMatch(/AVERAGE.*≥\s*50% before threshold.*>\s*50%/);
  expect(text).toMatch(/POOR.*Only 30% before threshold.*>\s*30%/);
});
