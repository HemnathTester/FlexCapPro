import { test, expect, openAddEntity, fillAddEntity, addSubmit, wizardField, afterSubmitWizard } from './_support/entity';

// New (live-UI review 2026-10-14). The pop-up City box accepts digits and punctuation, but the wizard's City box only keeps letters, so what the user typed arrives changed
// ("Port 7 (North)" becomes "Port  North"). The two screens must agree. KNOWN DEFECT (see KI-BE-014). Nothing is created in UAT.
test('BE-ADDENT-CITY-06-CITY-KEPT-AS-TYPED-IN-WIZARD The City typed in the Add New Entity pop-up arrives unchanged in the wizard (or the pop-up refuses what the wizard cannot keep) @known-defect', async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { name: 'QA OK', address: 'PO-56 STREET, GYNE BUILDING', city: 'Port 7 (North)', type: 'Supplier' });
  const accepted = await addSubmit(page).isEnabled();
  if (!accepted) return; // refusing the value in the pop-up is also correct
  await addSubmit(page).click();
  await afterSubmitWizard(page);
  await page.waitForTimeout(1000);
  await expect(wizardField(page, 'city'), 'the wizard shows the City exactly as it was typed').toHaveValue('Port 7 (North)');
});
