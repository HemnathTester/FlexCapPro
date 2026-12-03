import { test, expect, openSaved, card, bulkAction, cardCheck, scheduleReport, bulkItems } from './_support/report';

// Manual: extra (live-UI review). LIVE: bulk Unschedule runs at once without a question.
test("BR-BULK-06-BULK-UNSCHEDULE-NAMES-THE-COUNT-AND-ASKS-FOR-CONFIRMATION Selecting 2 scheduled reports offers \"Unschedule Selected (2)\" and asks for confirmation before removing them @known-defect", async ({ page, qa }) => {
  const [a, b] = await qa.make(2);
  await scheduleReport(page, a, { headline: 'QA bulk 1' });
  await scheduleReport(page, b, { headline: 'QA bulk 2' });
  await openSaved(page);
  await cardCheck(card(page, a)).click();
  await cardCheck(card(page, b)).click();
  await bulkAction(page, 'scheduled').click();
  expect((await bulkItems(page, 'scheduled').allInnerTexts()).join(' ')).toContain('Unschedule Selected (2)');
  await bulkItems(page, 'scheduled').filter({ hasText: 'Unschedule Selected' }).click();
  await page.waitForTimeout(700);
  expect(await page.locator('[role=dialog], .p-dialog').filter({ hasText: /sure|confirm|do you want/i }).count(), 'asked to confirm first').toBeGreaterThan(0);
});
