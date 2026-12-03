import { test, expect, dashboardToHelp, topTab, subTab, chooseCategory, chooseType, subjectBox, queryBox, attach, sendButton, successPopup, files } from './_support/help';

// Manual: TC_E2E_03 (query "App is slow when loading invoices", type Application Issue, attachment). CREATES ONE REAL TICKET in UAT.
test('SHS-E2E-RAISE-TICKET-FULL-FLOW From the Dashboard: Help, Support, Raise Query, Technical "Application Issue", Subject auto-fills, query, PNG attached, Send creates a Technical ticket', async ({ page }, testInfo) => {
  await dashboardToHelp(page);
  await topTab(page, 'Support').click();
  await subTab(page, 'Raise Query').click();
  await chooseCategory(page, 'Technical Query');
  await chooseType(page, 'Application Issue');
  await expect(subjectBox(page)).toHaveValue('Application Issue');
  await queryBox(page).fill('App is slow when loading invoices');
  await attach(page, files.png('shs-e2e.png'));
  await sendButton(page).click();

  await expect(successPopup(page)).toContainText(/successfully raised by PRODUBAI AIRLINES/);
  const id = (await successPopup(page).innerText()).match(/Ticket with ID:\s*([A-Z0-9]+)/)?.[1] ?? '';
  testInfo.annotations.push({ type: 'ticket', description: id });
  expect(id, 'Technical ticket ID (manual example TECAPI000000008)').toMatch(/^TECAPI\d{9}$/);
  await page.locator('.swal2-confirm').click();
});
