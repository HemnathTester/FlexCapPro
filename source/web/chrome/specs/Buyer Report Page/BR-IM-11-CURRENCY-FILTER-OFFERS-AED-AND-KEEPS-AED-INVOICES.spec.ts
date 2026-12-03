import { test, expect, currencySelect, optionList, openSelect, columnValues, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-11-CURRENCY-FILTER-OFFERS-AED-AND-KEEPS-AED-INVOICES The Currency filter lists AED and choosing it keeps only AED invoices", async ({ page }) => {
  await openInvoiceMaster(page);
  await openSelect(page, currencySelect(page));
  const options = (await optionList(page).allInnerTexts()).map((o) => o.trim());
  expect(options).toContain('AED');
  await optionList(page).filter({ hasText: 'AED' }).first().click();
  await page.waitForTimeout(2200);
  const values = await columnValues(page, 'Currency');
  expect(values.length).toBeGreaterThan(0);
  for (const v of values) expect(v).toBe('AED');
});
