import { test, expect, FIELD, openAdd } from './_support/supplier';
// Manual: TC-VAL-020.
test("AS-VAL-11-OVER-LONG-VALUES-ARE-CUT-IN-THE-BOXES A 300-character Business Name is cut to 80 characters (and Licence and TRN to 30) instead of being accepted whole", async ({ page }) => {
  await openAdd(page);
  await page.locator(FIELD.name).fill('A'.repeat(300));
  await page.locator(FIELD.license).fill('9'.repeat(60));
  await page.locator(FIELD.trn).fill('9'.repeat(60));
  expect((await page.locator(FIELD.name).inputValue()).length).toBe(80);
  expect((await page.locator(FIELD.license).inputValue()).length).toBe(30);
  expect((await page.locator(FIELD.trn).inputValue()).length).toBe(30);
});
