import { test, expect, SUPPLIERS_URL, signedOutPage } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-GUARD-01-SIGNED-OUT-VISIT-GOES-TO-LOGIN Opening the Suppliers page without being signed in goes to the login page", async ({ page, browser }) => {
  const so = await signedOutPage(browser);
  const visitor = so.page;
  await visitor.goto(SUPPLIERS_URL);
  await expect(visitor).toHaveURL(/signin|login/, { timeout: 20000 });
  await so.context.close();
});
