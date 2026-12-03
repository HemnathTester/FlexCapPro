import { test, expect, openSupport, chooseType, fillQuery, attach, sendButton, successPopup, subTab, gridRows, uniqueStamp, files } from './_support/help';

// Edge: double-click on Send Request must raise exactly one ticket. CREATES ONE REAL TICKET in UAT (a second would be a defect).
test('SHS-RQ-DOUBLE-CLICK-SEND Double-clicking Send Request sends one request and creates exactly one ticket', async ({ page }, testInfo) => {
  await openSupport(page, 'Raise Query');
  const subject = uniqueStamp('DBL');
  await chooseType(page, 'Payment Related Queries');
  await fillQuery(page, subject, `Automated double-click check ${subject}`);
  await attach(page, files.pdf());

  let raiseRequests = 0;
  page.on('request', (r) => { if (/\/auth\/ticket\/raise$/.test(r.url()) && r.method() === 'POST') raiseRequests++; });
  await sendButton(page).dblclick();
  await expect(successPopup(page)).toContainText(/successfully raised/i);
  const id = (await successPopup(page).innerText()).match(/Ticket with ID:\s*([A-Z0-9]+)/)?.[1] ?? '?';
  testInfo.annotations.push({ type: 'ticket', description: id });
  await page.waitForTimeout(1500);
  expect(raiseRequests, 'ticket requests sent by a double-click').toBe(1);
  await page.locator('.swal2-confirm').click();

  await subTab(page, 'Query Status').click();
  await expect(gridRows(page).filter({ hasText: subject }), 'tickets with this subject').toHaveCount(1);
});
