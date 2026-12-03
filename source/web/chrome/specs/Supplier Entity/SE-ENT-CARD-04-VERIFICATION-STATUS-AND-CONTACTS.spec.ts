import { test, expect, openEntity, expandCard } from './_support/entity';

// Manual: TC_ENT_CARD_04 ("PSP Verified by / KYC Verified by"). LIVE: the Verification Status section shows PSP Verified and KYC Verified as YES/NO, and the
// verifier names with e-mail and assigned date are in the Contact Information section next to it.
test('SE-ENT-CARD-04-VERIFICATION-STATUS-AND-CONTACTS An approved entity shows PSP Verified and KYC Verified as YES and lists both verifiers with e-mail and assigned date', async ({ page }) => {
  await openEntity(page);
  const text = await expandCard(page, 0);
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const after = (label: string) => lines[lines.indexOf(label) + 1];
  expect(after('PSP Verified :')).toBe('YES');
  expect(after('KYC Verified :')).toBe('YES');

  const contacts = text.slice(text.indexOf('Contact Information'), text.indexOf('Stakeholders'));
  expect(contacts.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? [], 'verifier e-mail addresses').toHaveLength(2);
  expect(contacts.match(/Assigned :\s*[A-Z][a-z]{2} \d{1,2}, \d{4}/g) ?? [], 'assigned dates').toHaveLength(2);
});
