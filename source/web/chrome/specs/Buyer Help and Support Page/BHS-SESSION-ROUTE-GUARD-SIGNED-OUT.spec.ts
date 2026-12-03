import { test, expect } from '../../fixtures/base';

// Negative: the Help page cannot be opened without signing in.
test('BHS-SESSION-ROUTE-GUARD-SIGNED-OUT Opening the Help address without a session sends the user to Sign In and shows no Help content', async ({ browser }) => {
  const context = await browser.newContext({ baseURL: process.env.BASE_URL });
  const page = await context.newPage();
  try {
    for (const address of ['/help', '/freightForwarders/dashboard']) {
      await page.goto(address);
      await expect(page, `${address} while signed out`).toHaveURL(/\/(signin|login)/);
      await expect(page.locator('#emailInput')).toBeVisible();
      await expect(page.getByText('Frequently Asked Question')).toHaveCount(0);
    }
  } finally {
    await context.close();
  }
});
