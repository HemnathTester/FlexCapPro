import { test, expect, openPayables } from './_support/dash';
// Manual: TC_PAY_STATUS_01.
test("BD-PAY-07-STATUS-BADGES-SHOW-TEXT-AND-COLOUR PAID is shown in green and REJECTED in red", async ({ page }) => {
  await openPayables(page);
  const colour = async (status: string) => page.locator('.rounded-4.text-capitalize', { hasText: new RegExp('^\\s*' + status + '\\s*$') }).first().evaluate((e) => { const c = getComputedStyle(e); return [c.backgroundColor, c.color].join(' '); });
  const rgb = (s: string) => (s.match(/\d+/g) ?? []).slice(0, 3).map(Number);
  const [paidBg] = (await colour('PAID')).split(') ');
  const [rejBg] = (await colour('REJECTED')).split(') ');
  const [pr, pg, pb] = rgb(paidBg);
  const [rr, rg, rb] = rgb(rejBg);
  expect(pg, 'PAID is green').toBeGreaterThan(Math.max(pr, pb));
  expect(rr, 'REJECTED is red').toBeGreaterThan(Math.max(rg, rb));
});
