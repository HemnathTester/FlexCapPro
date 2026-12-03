import { test, expect, newSupplier, rowOf, viewIcon, openSuppliers, supplierNames, rowFacts, addDialog, submitAdd, openAdd, fillAdd, tab } from './_support/supplier';
// Manual: TC-FUNC-019. REAL CREATION: a supplier cannot be deleted in UAT, so every run leaves one QA-AUTO-SUP-... supplier behind (owner decision 2026-10-21). The server message reads "New {} supplier created..." with an unfilled {} (KI-AS-010).
test("AS-ADD-02-VALID-SUPPLIER-IS-CREATED-AND-APPEARS-IN-THE-GRID Adding a supplier with all mandatory fields creates it, shows it in the grid and opens its profile", async ({ page }) => {
  const s = newSupplier();
  await openAdd(page);
  const before = (await supplierNames(page)).length;
  await fillAdd(page, s);
  const [res] = await Promise.all([page.waitForResponse((r) => /supplierCreationByBuyer/.test(r.url()) && r.request().method() === 'POST', { timeout: 20000 }), submitAdd(page).click()]);
  const body = await res.json();
  expect(body.status, body.message).toBe('SUCCESS');
  test.info().annotations.push({ type: 'observed', description: 'server message: ' + body.message });
  await expect(addDialog(page)).toHaveCount(0, { timeout: 15000 });
  await openSuppliers(page);
  const names = await supplierNames(page);
  expect(names, 'the new supplier is a row').toContain(s.businessLegalName);
  expect(names.length).toBe(before + 1);
  const f = await rowFacts(rowOf(page, s.businessLegalName).first());
  expect([f.invoices, f.health], 'a new supplier has no invoices yet').toEqual([0, 'NO DATA']);
  await viewIcon(rowOf(page, s.businessLegalName).first()).click();
  await expect(tab(page, 'Profile')).toBeVisible({ timeout: 20000 });
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(text).toContain(s.businessLegalName);
  expect(text).toContain(s.email);
  expect(text).toContain(s.clientUid);
  expect(text).toContain('United Arab Emirates');
});
