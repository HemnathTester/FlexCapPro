import { test, expect, SHARED, editField, EDIT, proceedBtn, openEdit, fillEditValid } from './_support/supplier';
// Manual: TC-VAL-014. VERIFIED 2026-10-21: "abc" stays in the box and the form moves to step 2 with no message.
test("AS-EDIT-06-NON-NUMERIC-AGREED-PAYDAYS-IS-REFUSED Typing letters in Agreed Paydays is refused with a message that a number is needed @known-defect", async ({ page }) => {
  await openEdit(page, SHARED);
  await fillEditValid(page, { payDays: 'abc' });
  const typed = await editField(page, EDIT.payDays).inputValue();
  await proceedBtn(page).click();
  await page.waitForTimeout(1500);
  const moved = await page.getByText('Update Relationship Manager').count();
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(typed !== 'abc' || moved === 0 || /numeric|digits only|only numbers|enter a number|valid number|numbers only/i.test(text), 'letters are blocked, refused, or explained').toBe(true);
});
