import { test, expect, signedOutPage } from './_support/entity';

// New (live-UI review 2026-10-14). The Entity page holds bank accounts and stakeholders: a visitor with no session must land on the login page, never see data.
test('SE-ENT-GUARD-01-SIGNED-OUT-VISIT-REDIRECTS-TO-LOGIN Opening the Entity page without being signed in goes to the login page and shows no entity data', async ({ browser }) => {
  const { context, page } = await signedOutPage(browser);
  try {
    await page.goto('/entity');
    await expect(page).toHaveURL(/\/login/, { timeout: 20000 });
    await expect(page.getByPlaceholder('Registered Email')).toBeVisible();
    const body = await page.locator('body').innerText();
    for (const t of ['Total Businesses', 'Bank Account Information', 'Stakeholders', 'Uploaded Documents']) expect(body, `"${t}" must not be shown`).not.toContain(t);
  } finally {
    await context.close();
  }
});
