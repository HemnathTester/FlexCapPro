import { test, expect, openAddEntity, fillAddEntity, addSubmit, addField, addDialog } from './_support/entity';

// New (UI gap review 2026-10-14). LIVE: Enter does not submit even a complete form (only the button does); the script covers the safe case.
test("BE-ADDENT-KEY-02-ENTER-ON-INCOMPLETE-FORM-DOES-NOT-SUBMIT Pressing Enter in an incomplete Add New Entity form submits nothing and the pop-up stays open", async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { name: 'QA Trading' });
  await addField(page, 'businessLegalName').press('Enter');
  await page.waitForTimeout(1000);
  await expect(addDialog(page), 'pop-up still open').toBeVisible();
  expect(page.url(), 'still on the Entity page').toMatch(/\/entity/);
  await expect(addSubmit(page)).toBeDisabled();
});
