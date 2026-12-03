import { test, expect, openAddEntity, fillAddEntity, addDialog, addField } from './_support/entity';

// New (live-UI review 2026-10-14). A click on the dimmed page behind the pop-up does not close it, so half-typed data is not lost by accident.
test('SE-ADDENT-CLOSE-02-CLICK-OUTSIDE-KEEPS-POPUP-OPEN Clicking outside the Add New Entity pop-up leaves it open with the typed values', async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { name: 'QA OK', address: 'PO-56 STREET, GYNE BUILDING' });
  await page.mouse.click(5, 5);
  await page.waitForTimeout(600);
  await expect(addDialog(page)).toBeVisible();
  await expect(addField(page, 'businessLegalName')).toHaveValue('QA OK');
  await expect(addField(page, 'address')).toHaveValue('PO-56 STREET, GYNE BUILDING');
});
