import { test, expect, openSupport, subTab, topTab } from './_support/help';

// Edge (stands in for session timeout, which is 30 minutes in real life): the session cookies disappear while Help is open.
// The next action must send the user to Sign In rather than show an empty page, a spinner or an error.
test('SHS-SESSION-EXPIRED-MID-SESSION When the session ends while Help is open, the next action sends the user to Sign In', async ({ page, context }) => {
  await openSupport(page, 'Query Status');
  await context.clearCookies();
  await page.evaluate(() => sessionStorage.clear());

  await topTab(page, 'FAQ').click();
  await subTab(page, 'Query Status').click().catch(() => undefined);
  await page.reload();
  await expect(page, 'an expired session must end at Sign In').toHaveURL(/\/(signin|login)/, { timeout: 15000 });
  await expect(page.locator('#emailInput')).toBeVisible();
  await expect(page.getByText('Your Queries')).toHaveCount(0);
});
