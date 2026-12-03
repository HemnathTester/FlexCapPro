import { test, expect, openHelp, topTab, subTab, subjectBox, queryBox, sendButton, typeDropdown, counters } from './_support/help';

// Manual: TC_RQFLOW_01, TC_QSTATUS_01 (layout), TC_NOTIF_03. Live behaviour: Support opens on Query Status; Raise Query starts empty with Send disabled.
test('BHS-SUPPORT-TABS-AND-DEFAULT-VIEW Support shows Raise Query and Query Status; Raise Query opens empty (Business, Others, counters at zero, Send disabled)', async ({ page }) => {
  await openHelp(page);
  await expect(page.locator('a.nav-link.active').filter({ hasText: /^(FAQ|Terms & Conditions|Support)$/ })).toHaveText('FAQ');
  await topTab(page, 'Support').click();
  await expect(subTab(page, 'Raise Query')).toBeVisible();
  await expect(subTab(page, 'Query Status')).toBeVisible();
  await expect(page.locator('.support-pill-btn.active'), 'Support opens on Query Status').toHaveText(/Query Status/);
  await expect(page.getByText('Your Queries')).toBeVisible();

  await subTab(page, 'Raise Query').click();
  await expect(page.getByText('Raise Request or Query')).toBeVisible();
  await expect(page.locator('button.nav-link_.active')).toHaveText('Business Query');
  await expect(page.locator('button.nav-link_').filter({ hasText: 'Technical Query' })).toBeVisible();
  await expect(typeDropdown(page)).toHaveText(/Others/);
  await expect(subjectBox(page)).toHaveAttribute('placeholder', 'Add Subject');
  await expect(subjectBox(page)).toHaveValue('');
  await expect(queryBox(page)).toHaveAttribute('placeholder', 'Add your query');
  await expect(queryBox(page)).toHaveValue('');
  expect(await counters(page)).toEqual(['0/50 characters', '0/250 characters']);
  await expect(page.locator('.custom-file-input-wrapper input[type=text]')).toHaveAttribute('placeholder', /Max size: 1 MB/);
  await expect(sendButton(page)).toBeDisabled();

  await subTab(page, 'Query Status').click();
  await expect(page.getByText('Your Queries')).toBeVisible();
});
