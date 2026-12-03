import { test } from '../_support/card';

// Manual: TC-VAL-007. Blocked: the gateway test values that make Geidea answer this way were not supplied. The values tried on 2026-10-22 (04/27, 08/28, 01/37, 02/37, 05/37) saved the card instead of failing, so the case cannot be checked until the business gives the test values.
test("BC-S4-GW-01-EXPIRED-CARD-TEST-EXPIRY The test expiry for an expired card returns \"Transaction failed - expired card\" and nothing is saved", async () => {
  test.fixme(true, "Blocked: the gateway test values that make Geidea answer this way were not supplied. The values tried on 2026-10-22 (04/27, 08/28, 01/37, 02/37, 05/37) saved the card instead of failing, so the case cannot be checked until the business gives the test values.");
});
