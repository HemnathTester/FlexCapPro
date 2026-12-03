import { test, expect, openSaved, openSchedule, nameInput, submitSchedule } from './_support/report';

// Manual: extra (live-UI review). LIVE: three spaces are accepted and sent as the name.
test("BR-NAME-07-A-REPORT-NAME-OF-SPACES-ONLY-IS-REFUSED A Report Name made only of spaces is treated as empty: \"Report Name is required\" and nothing is scheduled @known-defect", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await nameInput(d).fill('   ');
  let sent = 0;
  page.on('request', (r) => { if (/save-schedule/.test(r.url())) sent++; });
  await submitSchedule(d).click();
  await page.waitForTimeout(2000);
  expect(sent, 'nothing is scheduled with a blank name').toBe(0);
  await expect(d).toContainText('Report Name is required');
});
