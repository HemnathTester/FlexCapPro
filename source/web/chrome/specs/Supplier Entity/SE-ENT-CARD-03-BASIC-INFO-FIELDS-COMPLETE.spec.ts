import { test, expect, openEntity, expandCard, valuesOf } from './_support/entity';

// Manual: TC_ENT_CARD_03. All Basic Information fields show non-empty values. Some values are masked (****9384), which is fine.
// KNOWN DEFECT (UAT data): the approved entity PRODUBAI AIRLINES (id 6) has an empty Customer ID (the API returns customerUniqueId null);
// the BPSP entity shows FCP-UAE-38.
const LABELS = ['Customer ID', 'License Number', 'Mobile', 'Location', 'Address', 'Currency', 'Created', 'Updated'];

test('SE-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE Basic Information shows Customer ID, License Number, Mobile, Location, Address, Currency, Created and Updated with non-empty values @known-defect', async ({ page }) => {
  await openEntity(page);
  const values = valuesOf(await expandCard(page, 0), LABELS);
  const empty = LABELS.filter((l) => values[l] === '');
  expect(empty, `empty Basic Information fields on the first card: ${empty.join(', ')}`).toEqual([]);
  expect(values.Currency).toBe('AED');
  expect(values.Created).toMatch(/^[A-Z][a-z]{2} \d{1,2}, \d{4}$/);
  expect(values.Updated).toMatch(/^[A-Z][a-z]{2} \d{1,2}, \d{4}$/);
});
