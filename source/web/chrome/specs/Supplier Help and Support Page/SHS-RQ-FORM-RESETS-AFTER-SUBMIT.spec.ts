import { test, expect, openSupport, raiseTicket, subjectBox, queryBox, sendButton, counters, fileNameBox, typeDropdown, uniqueStamp, files } from './_support/help';

// Manual: TC_RQFLOW_06. CREATES ONE REAL TICKET in UAT. After a successful send the form is empty and ready for the next query.
test('SHS-RQ-FORM-RESETS-AFTER-SUBMIT After a successful send the Raise Query form is cleared (type, Subject, query, file, counters, Send)', async ({ page }, testInfo) => {
  await openSupport(page, 'Raise Query');
  const subject = uniqueStamp('RESET');
  const ticket = await raiseTicket(page, { category: 'Business Query', type: 'Transaction Error', subject, message: `Automated reset check ${subject}`, file: files.pdf() });
  testInfo.annotations.push({ type: 'ticket', description: ticket.id });
  await page.locator('.swal2-confirm').click();

  await expect(typeDropdown(page)).toHaveText(/Others/);
  await expect(subjectBox(page)).toHaveValue('');
  await expect(queryBox(page)).toHaveValue('');
  await expect(fileNameBox(page)).toHaveValue('');
  expect(await counters(page)).toEqual(['0/50 characters', '0/250 characters']);
  await expect(sendButton(page)).toBeDisabled();
  await expect(page.locator('button.nav-link_.active')).toHaveText('Business Query');
});
