import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-FUNC-003. KNOWN DEFECT: Only AED (United Arab Emirates Dirham) is offered for this Buyer; the manual case expects AED, USD and KWD. Confirm with the BA whether the list depends on the account.
test("BC-S2-CUR-01-CURRENCY-LIST-HAS-AED-USD-KWD The Add New Card currency list offers AED, USD and KWD @known-defect", async ({ page }) => {
  await openCards(page);
  const text = await pageText(page);
  for (const c of ['AED United Arab Emirates Dirham', 'USD United States Dollar', 'KWD Kuwaiti Dinar']) expect(text.replace(/\s+/g, ' '), c).toContain(c.replace(/\s+/g, ' '));
});
