import { test, expect, openSupport, subjectBox, queryBox, attach, sendButton, captureTicketRequest, files } from './_support/help';

// Manual: TC_QUERY_05 (query ' sample query '): spaces are trimmed before saving, or CONSISTENTLY flagged. The request is captured and aborted (no ticket).
// KNOWN DEFECT (UAT, client side): the Subject is trimmed but the query is sent with its padding, so handling is inconsistent. Whether the server
// trims afterwards cannot be seen without creating a ticket, so this is unconfirmed on the server side.
test('SHS-RQ-QUERY-LEADING-TRAILING-SPACES-TRIMMED A query with leading and trailing spaces is trimmed (or flagged) before it is sent, like the Subject @known-defect', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await subjectBox(page).fill('  Spaces check  ');
  await queryBox(page).fill('   sample query   ');
  await attach(page, files.pdf());
  const body = await captureTicketRequest(page, async () => { await sendButton(page).click({ timeout: 5000 }).catch(() => undefined); });

  const flagged = await page.getByText(/required|invalid|spaces/i).first().isVisible().catch(() => false);
  if (body === null) {
    expect(flagged, 'the form refused the padded text with a message').toBe(true);
    return;
  }
  expect(body, 'query is sent').toContain('sample query');
  expect(body, 'padded query is not sent as typed').not.toContain('   sample query   ');
  expect(body, 'padded Subject is not sent as typed').not.toContain('  Spaces check  ');
});
