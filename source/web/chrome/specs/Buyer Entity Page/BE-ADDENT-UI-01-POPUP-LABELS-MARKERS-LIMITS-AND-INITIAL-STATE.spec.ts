import { test, expect, openAddEntity, addSubmit, addField, addDialog, currencyPill } from './_support/entity';

// New (UI gap review 2026-10-14). UI ground truth captured 2026-10-14.
test("BE-ADDENT-UI-01-POPUP-LABELS-MARKERS-LIMITS-AND-INITIAL-STATE The Add New Entity pop-up opens with * on all five labels, a 100-character limit on the three text boxes, AED selected, no Business Type chosen and Add Entity disabled", async ({ page }) => {
  await openAddEntity(page);
  await expect(addDialog(page)).toContainText('Add New Entity');
  const labels = (await addDialog(page).locator('label').allInnerTexts()).map((l) => l.trim());
  expect(labels).toEqual(['Business Name *', 'Address *', 'City *', 'Currency *', 'Business Type *']);
  for (const name of ['businessLegalName', 'address', 'city'] as const) await expect(addField(page, name), `${name} limit`).toHaveAttribute('maxlength', '100');
  await expect(currencyPill(page)).toContainText('AED');
  await expect(addDialog(page).locator('button.pill-btn.active'), 'no Business Type chosen yet').toHaveCount(0);
  await expect(addSubmit(page)).toBeDisabled();
});
