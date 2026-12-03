import { test, expect, openAddEntity, fillAddEntity, addSubmit, cards } from './_support/entity';

// Manual: TC_ENT_DEFECT_01 (confirmed in the manual recording: "raise as a bug; expected behaviour to be confirmed with BA/Product").
// EXPECTED: submitting a valid Add New Entity pop-up adds the new entity as a card on the Entity list (the user stays on the Entity page).
// ACTUAL (UAT 2026-10-13): the application redirects the user into the full multi-step onboarding wizard ("Hi Produbai Airlines! Welcome to AmpliFi...").
// Only a browser draft is stored by the submit, so this is safe to run: nothing is created in UAT.
test('SE-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST After a valid Add New Entity submit the user stays on the Entity list and the new entity appears as a card, not in the full onboarding wizard @known-defect', async ({ page }) => {
  await openAddEntity(page);
  const before = await cards(page).count();
  await fillAddEntity(page, { name: 'QA AUTOMATION SUPPLIER 01', address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Supplier' });
  await addSubmit(page).click();
  await page.waitForTimeout(5000);

  expect(page.url(), 'the user is taken into the full onboarding wizard instead of staying on the Entity list').not.toMatch(/onBoarding/i);
  await expect(cards(page)).toHaveCount(before + 1);
});
