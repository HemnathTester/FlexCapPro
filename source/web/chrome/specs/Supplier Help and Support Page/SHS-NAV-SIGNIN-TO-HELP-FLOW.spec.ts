import { test, expect } from '../../fixtures/base';
import { signInToDashboard, saveAuthFrom, topTab, faqQuestions } from './_support/help';

// Critical regression flow named in the brief: Sign In -> OTP -> select an entity -> Dashboard -> Help.
// Does its own login through the UI on purpose; that session then replaces the run's cached one (a login ends the previous session).
test('SHS-NAV-SIGNIN-TO-HELP-FLOW Sign In, OTP, entity selection and Dashboard lead to the Help page with its tabs working', async ({ browser }) => {
  const context = await browser.newContext({ baseURL: process.env.BASE_URL, viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  try {
    await signInToDashboard(page);
    await expect(page.getByText('Dashboard').first()).toBeVisible();
    await saveAuthFrom(context, page); // UAT allows one active session per user: this login becomes the run's cached session

    await page.locator('aside').getByText('Help', { exact: true }).click();
    await expect(page).toHaveURL(/\/help$/);
    await expect(page.locator('a.nav-link.active').filter({ hasText: /^FAQ$/ })).toBeVisible();
    await expect(faqQuestions(page)).toHaveCount(3);
    await topTab(page, 'Terms & Conditions').click();
    await expect(page.getByText('Privacy Policy', { exact: true })).toBeVisible();
    await topTab(page, 'Support').click();
    await expect(page.getByText('Your Queries')).toBeVisible();
  } finally {
    await context.close();
  }
});
