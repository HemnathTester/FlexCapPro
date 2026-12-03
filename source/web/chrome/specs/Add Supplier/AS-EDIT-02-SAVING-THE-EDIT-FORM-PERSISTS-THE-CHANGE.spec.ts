import { test, expect, SHARED, proceedBtn, openEdit, fillEditValid } from './_support/supplier';
// Manual: TC-FUNC-017. VERIFIED 2026-10-21 on the shared QA supplier: the save sends only {"buyerCode": ...} and the server answers 403 "This business does not match the requested business type."; step 2 (Update Relationship Manager) has empty, disabled fields.
test("AS-EDIT-02-SAVING-THE-EDIT-FORM-PERSISTS-THE-CHANGE Changing the mobile number and saving the supplier is accepted by the server @known-defect", async ({ page }) => {
  await openEdit(page, SHARED);
  await fillEditValid(page, { mobile: '501234567' });
  await proceedBtn(page).click();
  await page.waitForTimeout(2500);
  const [res] = await Promise.all([page.waitForResponse((r) => /updateClientDetails/.test(r.url()) && r.request().method() === 'PUT', { timeout: 15000 }), page.locator('button.btn-submit').click()]);
  const body = await res.json().catch(() => ({}));
  expect(res.status(), 'save answered ' + res.status() + ': ' + (body.message ?? '')).toBeLessThan(300);
  expect(body.status).toBe('SUCCESS');
});
