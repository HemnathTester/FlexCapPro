import { test, expect, openEntity, expandCard, cards, cardHeader } from './_support/entity';

// Manual: TC_ENT_CARD_09. A document that cannot be loaded (simulated: GET /auth/business/business-docs/<id> answers 404) must give a clear message, not a crash or a raw error.
// KNOWN DEFECT (UAT): nothing at all is shown to the user when the document cannot be loaded (no message, no toast); the click silently does nothing.
test('SE-ENT-CARD-09-BROKEN-DOCUMENT-SHOWS-GRACEFUL-ERROR A document whose file cannot be loaded shows a clear error and the Entity page keeps working @known-defect', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  await openEntity(page);
  await expandCard(page, 0);

  await page.route('**/auth/business/business-docs/**', (route) =>
    route.fulfill({ status: 404, contentType: 'application/json', body: JSON.stringify({ code: 404, status: 'FAILURE', message: 'File not found', data: null }) }));
  await cards(page).nth(0).getByText('Commercial_License_Proof.pdf').first().click();
  await page.waitForTimeout(2500);

  expect(pageErrors, 'no uncaught page error').toEqual([]);
  await expect(page).toHaveURL(/\/entity$/);
  await expect(cardHeader(page, 0)).toBeVisible();
  const body = await page.locator('body').innerText();
  expect(body, 'no raw technical error text').not.toMatch(/stack|exception|<html|Cannot GET|undefined/i);
  const feedback = page.locator('.swal2-popup, .p-toast, .toast, [role=alert], .alert');
  await expect(feedback.first(), 'a clear message such as "File not found" is shown').toBeVisible();
});
