import { test, expect, newSupplier, submitAdd, openAdd, fillAdd, guardCreate } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21). Checked locally (nothing is created). VERIFIED 2026-10-21: the email is trimmed, but the Country is sent with the spaces that were typed.
test("AS-ADD-12-SPACES-AROUND-EMAIL-AND-COUNTRY-ARE-TRIMMED Spaces typed around the email and the country are removed before the request is sent @known-defect", async ({ page }) => {
  const seen = await guardCreate(page, 'fake');
  const s = newSupplier();
  await openAdd(page);
  await fillAdd(page, { ...s, email: '  ' + s.email + '  ', country: '  United Arab Emirates  ' });
  await submitAdd(page).click();
  await expect.poll(() => seen.length, { timeout: 8000 }).toBe(1);
  expect(seen[0].email, 'email sent').toBe(s.email);
  expect(seen[0].country, 'country sent').toBe('United Arab Emirates');
});
