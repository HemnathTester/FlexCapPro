import { test, expect, openEntity, expandCard, cardHeader } from './_support/entity';

// Manual: TC_ENT_CARD_01 (entity PRODUBAI AIRLINES, APPROVED).
test('SE-ENT-CARD-01-CARD-SHOWS-ALL-SECTIONS An entity card shows its name, status badge and all seven information sections', async ({ page }) => {
  await openEntity(page);
  const text = await expandCard(page, 0);
  await expect(cardHeader(page, 0)).toContainText('PRODUBAI AIRLINES');
  await expect(cardHeader(page, 0)).toContainText('APPROVED');
  for (const section of ['Basic Information', 'Verification Status', 'Contact Information', 'Stakeholders', 'Connected Buyers', 'Bank Account Information', 'Uploaded Documents']) {
    expect(text, `section "${section}"`).toContain(section);
  }
});
