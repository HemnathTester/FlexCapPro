import { test, expect, openSupport, raiseTicket, uniqueStamp, files } from './_support/help';

// Manual: TC_RQFLOW_04. CREATES ONE REAL TICKET in UAT (cannot be deleted). Live: the attachment is mandatory, so a file is attached.
test('SHS-RQ-VALID-FORM-RAISES-TICKET A valid Business query with a PDF raises a ticket (Business ticket ID, entity name) and the confirmation closes with OK', async ({ page }, testInfo) => {
  await openSupport(page, 'Raise Query');
  const subject = uniqueStamp('BIZ');
  const ticket = await raiseTicket(page, { category: 'Business Query', type: 'Invoice Related Queries', subject, message: `Automated check ${subject}`, file: files.pdf() });
  testInfo.annotations.push({ type: 'ticket', description: ticket.id });

  expect(ticket.id, 'Business ticket ID format').toMatch(/^BUS[A-Z]{3}\d{9}$/);
  expect(ticket.entity).toBe('PRODUBAI AIRLINES');
  await page.locator('.swal2-confirm').click();
  await expect(page.locator('.swal2-popup')).toHaveCount(0);
});
