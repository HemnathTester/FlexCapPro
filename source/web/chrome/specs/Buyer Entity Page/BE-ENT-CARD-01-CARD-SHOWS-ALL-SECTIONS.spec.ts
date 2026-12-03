import { test, expect, openEntity, expandCard, cardHeader } from './_support/entity';

// Manual: TC_ENT_CARD_01 (entity MILTON BUYERS, APPROVED). LIVE (Buyer): there is no Bank Account Information section and the connected list is called Connected Suppliers.
test('BE-ENT-CARD-01-CARD-SHOWS-ALL-SECTIONS An entity card shows its name, status badge and all six information sections', async ({ page }) => {
  await openEntity(page);
  const text = await expandCard(page, 0);
  await expect(cardHeader(page, 0)).toContainText('MILTON BUYERS');
  await expect(cardHeader(page, 0)).toContainText('APPROVED');
  for (const section of ['Basic Information', 'Verification Status', 'Contact Information', 'Stakeholders', 'Connected Suppliers', 'Uploaded Documents']) {
    expect(text, `section "${section}"`).toContain(section);
  }
});
