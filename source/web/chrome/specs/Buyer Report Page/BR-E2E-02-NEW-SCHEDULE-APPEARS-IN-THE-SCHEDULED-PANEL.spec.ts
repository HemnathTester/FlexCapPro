import { test, expect, openSaved, card, titlesIn, iconsOf, scheduleReport } from './_support/report';

// Manual: TC_E2E_02.
test("BR-E2E-02-NEW-SCHEDULE-APPEARS-IN-THE-SCHEDULED-PANEL A new schedule shows the card in the Scheduled panel with Refresh, Unschedule and Delete icons", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await scheduleReport(page, n, { headline: 'QA e2e card', time: { h: 11, m: 45, ap: 'PM' } });
  await openSaved(page);
  expect(await titlesIn(page, 'scheduled')).toContain(n);
  expect((await iconsOf(card(page, n))).sort(), 'schedule indicator: icons changed').toEqual(['Delete', 'Refresh', 'Unschedule']);
  expect(await titlesIn(page, 'saved')).not.toContain(n);
});
