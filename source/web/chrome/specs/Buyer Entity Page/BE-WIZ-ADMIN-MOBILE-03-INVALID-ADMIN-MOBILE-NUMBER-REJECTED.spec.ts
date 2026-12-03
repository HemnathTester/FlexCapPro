import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, proceed, advanced, fillAdmin } from './_support/wizard';

// Manual: TC_ADMIN_MOBILE_03.
const adminMsg = async (page: import('@playwright/test').Page) => {
  const inline = await errorText(page, 'adminContactNumber');
  const pop = page.locator('.swal2-popup:visible');
  const popup = (await pop.allInnerTexts()).join(' ').replace(/\s+/g, ' ').trim();
  if (popup) await page.locator('.swal2-confirm').click();
  return inline || popup;
};

test("BE-WIZ-ADMIN-MOBILE-03-INVALID-ADMIN-MOBILE-NUMBER-REJECTED An invalid Admin Mobile Number (123 / 37845abc4) is rejected with a message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  await fillAdmin(w, { adminContactNumber: "123" });
  const before = w.saves.length;
  await proceed(w);
  {
    expect(await adminMsg(page), 'a message for 123').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  }
  await setValue(page, "adminContactNumber", "37845abc4");
  await proceed(w);
  {
    expect(await adminMsg(page), 'a message for 37845abc4').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  }
  expectNoWrites(w);
});
