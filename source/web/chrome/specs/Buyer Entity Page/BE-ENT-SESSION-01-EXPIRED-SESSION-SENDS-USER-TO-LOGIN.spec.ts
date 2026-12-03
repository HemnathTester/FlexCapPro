import { test, expect, mockBusinesses } from './_support/entity';

// New (UI gap review 2026-10-14). The 401 is simulated locally; the real session is untouched.
test("BE-ENT-SESSION-01-EXPIRED-SESSION-SENDS-USER-TO-LOGIN When the list request answers 401 (session expired) the Entity page sends the user to the login page", async ({ page }) => {
  await mockBusinesses(page, 401);
  await page.goto('/entity');
  await expect(page, 'sent to the login page').toHaveURL(/login|signin/i, { timeout: 15000 });
});
