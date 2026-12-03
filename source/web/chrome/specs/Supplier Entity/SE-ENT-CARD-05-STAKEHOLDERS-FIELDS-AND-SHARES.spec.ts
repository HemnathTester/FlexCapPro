import { test, expect, openEntity, expandCard } from './_support/entity';

// Manual: TC_ENT_CARD_05. Each stakeholder shows Name, Date of Birth, Nationality, Residency, Share Percentage, ID Type and ID Number; shares are valid and never
// add up to more than 100%. (The card lists only HELVIN PETER SON at 38%, so a total of 100% is not expected here.)
test('SE-ENT-CARD-05-STAKEHOLDERS-FIELDS-AND-SHARES Stakeholders show all seven fields and their share percentages are valid and total at most 100%', async ({ page }) => {
  await openEntity(page);
  const text = await expandCard(page, 0);
  const section = text.slice(text.indexOf('Stakeholders'), text.indexOf('Connected Buyers'));
  for (const label of ['Name :', 'Date of Birth :', 'Nationality :', 'Residency :', 'Share Percentage :', 'ID Type :', 'ID Number :']) {
    expect(section, `stakeholder field "${label}"`).toContain(label);
  }
  const shares = [...section.matchAll(/Share Percentage :\s*(\d+(?:\.\d+)?)%/g)].map((m) => Number(m[1]));
  expect(shares.length, 'at least one stakeholder').toBeGreaterThan(0);
  for (const s of shares) { expect(s).toBeGreaterThan(0); expect(s).toBeLessThanOrEqual(100); }
  expect(shares.reduce((a, b) => a + b, 0), 'total share').toBeLessThanOrEqual(100);
  expect(section).toContain('HELVIN PETER SON');
  expect(section).toContain('38%');
});
