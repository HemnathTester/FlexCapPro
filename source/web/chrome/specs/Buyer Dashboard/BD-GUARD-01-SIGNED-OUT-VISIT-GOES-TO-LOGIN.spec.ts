import { test, expect, DASH, PAYABLES, signedOutPage } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21).
test("BD-GUARD-01-SIGNED-OUT-VISIT-GOES-TO-LOGIN Opening the Dashboard or Payables without being signed in goes to the login page", async ({ page, browser }) => {
  const so = await signedOutPage(browser);
  for (const url of [DASH, PAYABLES]) {
    await so.page.goto(url);
    await expect(so.page, url).toHaveURL(/signin|login/, { timeout: 20000 });
  }
  await so.context.close();
});
