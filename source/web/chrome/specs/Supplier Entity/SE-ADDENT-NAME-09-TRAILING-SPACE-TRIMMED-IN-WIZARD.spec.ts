import { test, expect, openAddEntity, fillAddEntity, addSubmit, wizardField, afterSubmitWizard } from './_support/entity';

// New (UI gap review 2026-10-14). KNOWN DEFECT (UAT): the trailing space is carried into the wizard Business Name (see KI-SE-024). Nothing is created in UAT (the pop-up only stores a browser draft).
test("SE-ADDENT-NAME-09-TRAILING-SPACE-TRIMMED-IN-WIZARD A Business Name typed with a trailing space arrives in the wizard without that space @known-defect", async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { name: 'Acme Trading ', address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Supplier' });
  await addSubmit(page).click();
  await afterSubmitWizard(page);
  await page.waitForTimeout(800);
  await expect(wizardField(page, 'businessLegalName'), 'no trailing space').toHaveValue('Acme Trading');
});
