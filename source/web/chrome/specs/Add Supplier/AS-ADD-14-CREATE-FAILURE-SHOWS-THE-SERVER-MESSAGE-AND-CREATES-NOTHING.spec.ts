import { test, expect, CREATE_API, newSupplier, openSuppliers, supplierNames, submitAdd, openAdd, fillAdd } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21). The failure is simulated locally; nothing is written.
test("AS-ADD-14-CREATE-FAILURE-SHOWS-THE-SERVER-MESSAGE-AND-CREATES-NOTHING When the create request fails (HTTP 500) the server message is shown and the supplier list does not change", async ({ page }) => {
  await page.route(CREATE_API, (r) => r.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 500, status: 'FAILURE', message: 'QA simulated failure', data: null }) }));
  await openAdd(page);
  const before = await supplierNames(page);
  await fillAdd(page, newSupplier());
  await submitAdd(page).click();
  await expect(page.getByText('QA simulated failure').first()).toBeVisible({ timeout: 10000 });
  await page.getByRole('button', { name: 'OK' }).click().catch(() => undefined);
  await page.unroute(CREATE_API);
  await openSuppliers(page);
  expect(await supplierNames(page)).toEqual(before);
});
