import { test, expect, openSaved, card, scheduleReport } from './_support/report';

// Manual: extra (live-UI review).
test("BR-ACT-10-REFRESH-RELOADS-THE-REPORT-DATA Refresh on a scheduled card reloads its data without an error and keeps the page working", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await scheduleReport(page, n, { headline: 'QA refresh' });
  await openSaved(page);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const call = page.waitForResponse((r) => /invoice\/filter/.test(r.url()));
  await card(page, n).locator('i[title="Refresh"]').click();
  expect((await call).status(), 'the data was asked for again').toBe(200);
  expect(errors).toEqual([]);
  await expect(card(page, n)).toHaveCount(1);
});
