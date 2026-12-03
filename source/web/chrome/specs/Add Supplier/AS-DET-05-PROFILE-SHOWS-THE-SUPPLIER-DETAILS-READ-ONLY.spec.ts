import { test, expect, BIG, openDetail, editBtn } from './_support/supplier';
// Manual: TC-FUNC-015.
test("AS-DET-05-PROFILE-SHOWS-THE-SUPPLIER-DETAILS-READ-ONLY The Profile tab shows Business Name, City, Licence, Country, TRN, Business Email and Supplier Unique ID without any input box", async ({ page }) => {
  await openDetail(page, BIG);
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  for (const l of ['Business Name', 'City', 'Commercial License Number', 'Country', 'TRN Number', 'Business Email', 'Supplier Unique ID']) expect(text, l).toContain(l);
  expect(text).toContain('PRODUBAI AIRLINES');
  expect(text).toContain('United Arab Emirates');
  await expect(editBtn(page), 'the way to edit').toBeVisible();
  expect(await page.locator('input:visible').count(), 'no editable box before Edit Supplier is pressed').toBe(0);
});
