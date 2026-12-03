import { test, expect, openSaved, controlsOf, scheduleDialog } from './_support/report';

// Manual: TC_BR_02.
test("BR-RULE-02-A-SCHEDULE-CANNOT-BE-STARTED-WITHOUT-A-REPORT The Create Schedule Report pop-up is only reachable from a report card, never on its own", async ({ page }) => {
  await openSaved(page);
  expect(await scheduleDialog(page).count(), 'not open on arrival').toBe(0);
  expect(await page.getByRole('button', { name: /schedule report/i }).count(), 'no stand-alone Schedule Report button').toBe(0);
  expect(await controlsOf(page, 'saved').locator('[title="Schedule"]').count(), 'no Schedule in the panel header').toBe(0);
  await page.goto('/freightForwarders/report#schedule');
  await page.waitForTimeout(1500);
  expect(await scheduleDialog(page).count(), 'a made-up address does not open it').toBe(0);
});
