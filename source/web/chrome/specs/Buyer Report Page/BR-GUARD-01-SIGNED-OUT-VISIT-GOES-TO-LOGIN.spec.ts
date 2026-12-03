import { test, expect, card, signedOutPage } from './_support/report';

// Manual: extra (live-UI review).
test("BR-GUARD-01-SIGNED-OUT-VISIT-GOES-TO-LOGIN Opening the Reports page without being signed in goes to the login page and shows no reports", async ({ page, browser, context }) => {
  const { context: ctx, page: visitor } = await signedOutPage(browser);
  try {
    await visitor.goto('/freightForwarders/report');
    await expect(visitor).toHaveURL(/login|signin/i, { timeout: 20000 });
    expect(await visitor.locator('.report-card').count()).toBe(0);
  } finally {
    await ctx.close();
  }
});
