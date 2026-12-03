import { test, expect, openAddEntity, currencyPill, addErrors } from './_support/entity';

// Manual: TC_ADDENT_CUR_01 (Currency: AED). The currency pill opens a list; the chosen value is kept.
test('SE-ADDENT-CUR-01-VALID-CURRENCY-SELECTED Choosing a Currency from the list keeps the selection with no validation error', async ({ page }) => {
  await openAddEntity(page);
  await currencyPill(page).click();
  const options = page.locator('.dropdown-menu.show .dropdown-item');
  await expect(options.first()).toBeVisible();
  const texts = (await options.allInnerTexts()).map((t) => t.trim());
  expect(texts, 'AED is offered').toContain('AED');
  await options.filter({ hasText: /^\s*AED\s*$/ }).first().click();
  await expect(currencyPill(page)).toHaveText('AED');
  expect((await addErrors(page)).filter((e) => /currency/i.test(e))).toEqual([]);
});
