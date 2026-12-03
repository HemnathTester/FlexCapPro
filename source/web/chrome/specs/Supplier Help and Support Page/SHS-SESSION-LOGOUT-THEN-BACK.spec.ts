import { test, expect } from '../../fixtures/base';
import { signInToDashboard, openHelp, clearAuthCache } from './_support/help';

// Edge: after Log out, browser Back must not show Help again, and the Help address must send the user to Sign In.
// Uses its own login; afterwards the run's cached session is dropped (the next scenario logs in again).
test('SHS-SESSION-LOGOUT-THEN-BACK After logging out, Back does not bring Help back and the Help address leads to Sign In', async ({ browser }) => {
  const context = await browser.newContext({ baseURL: process.env.BASE_URL, viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  try {
    await signInToDashboard(page);
    await openHelp(page);
    await page.locator('aside img[src*="logout"]').click();
    await expect(page.getByText('Are you sure want to exit?')).toBeVisible();
    await page.getByRole('button', { name: 'Logout' }).click();
    await expect(page).toHaveURL(/\/(signin|login)/);

    await page.goBack();
    await page.waitForTimeout(1500);
    await expect(page.getByText('Frequently Asked Question'), 'Back after logout showed Help content').toHaveCount(0);

    await page.goto('/help');
    await expect(page).toHaveURL(/\/(signin|login)/);
  } finally {
    clearAuthCache(); // this login ended the run's cached session and the logout ended its own
    await context.close();
  }
});
