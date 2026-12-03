import { test, expect, openAddEntity, currencyPill, addErrors } from './_support/entity';

// Manual: TC_ADDENT_CUR_02 expects "Currency is required" when left unselected. LIVE: Currency is preselected (AED) and cannot be left empty,
// so there is no "required" message to see (same pattern as Query Type in the Help page).
test('BE-ADDENT-CUR-02-CURRENCY-ALWAYS-SELECTED Currency always has a value (AED by default), so it can never be left unselected', async ({ page }) => {
  await openAddEntity(page);
  await expect(currencyPill(page)).toHaveText('AED');
  expect((await addErrors(page)).filter((e) => /currency/i.test(e)), 'no Currency error on an untouched form').toEqual([]);
  await currencyPill(page).click();
  const options = (await page.locator('.dropdown-menu.show .dropdown-item').allInnerTexts()).map((t) => t.trim());
  expect(options.every((o) => o.length > 0), 'no blank option in the list').toBe(true);
});
