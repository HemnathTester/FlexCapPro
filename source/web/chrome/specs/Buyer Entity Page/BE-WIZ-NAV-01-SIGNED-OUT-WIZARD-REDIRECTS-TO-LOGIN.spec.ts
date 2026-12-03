import { test, expect } from './_support/wizard';
import { signedOutPage } from './_support/entity';

// New (live-UI review 2026-10-14). The onboarding wizard (identity documents, bank accounts) is not reachable without a session: the login page opens instead.
test('BE-WIZ-NAV-01-SIGNED-OUT-WIZARD-REDIRECTS-TO-LOGIN Opening the onboarding wizard address without being signed in goes to the login page', async ({ browser }) => {
  const { context, page } = await signedOutPage(browser);
  try {
    await page.goto('/freightForwarders/onBoarding');
    await expect(page).toHaveURL(/\/login/, { timeout: 20000 });
    await expect(page.getByPlaceholder('Registered Email')).toBeVisible();
    expect(await page.locator('#businessLegalNameInput').count(), 'no wizard field is shown').toBe(0);
  } finally {
    await context.close();
  }
});
