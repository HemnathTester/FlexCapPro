import { test, expect, openEntityWithData, cardHeader } from './_support/entity';

// Manual: TC_ENT_CARD_02. Each card's badge must reflect the entity's real status (API data). Approved: APPROVED (BPSP entities also show BPSP SUPPLIER).
// KNOWN DEFECT (UAT): the third entity (not approved, KYC pending, PSP not verified) shows NO status badge at all.
test('SE-ENT-CARD-02-BADGE-MATCHES-ACTUAL-STATUS Every entity card shows a status badge that matches the entity\'s real approval and PSP status @known-defect', async ({ page }) => {
  const businesses = await openEntityWithData(page);
  const problems: string[] = [];
  for (let i = 0; i < businesses.length; i++) {
    const b = businesses[i];
    const badges = (await cardHeader(page, i).innerText()).split('\n').map((s) => s.trim()).filter(Boolean).slice(2);
    if (b.isVerified && !badges.includes('APPROVED')) problems.push(`card ${i + 1} (id ${b.id}) is approved but shows [${badges.join(', ')}]`);
    if (b.isBpsp && !badges.includes('BPSP SUPPLIER')) problems.push(`card ${i + 1} (id ${b.id}) is a BPSP entity but shows [${badges.join(', ')}]`);
    if (!b.isVerified && badges.length === 0) problems.push(`card ${i + 1} (id ${b.id}, ${b.backofficeVerificationStatus}, PSP verified: ${b.isPspVerified}) is not approved but shows no status badge`);
  }
  expect(problems, problems.join(' || ')).toEqual([]);
});
