import { test } from '../_support/wizard';

// Manual: TC_BIZ_TRADE_04. BLOCKED: Blocked: whether a repeated Commercial License Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)
test("BE-WIZ-BIZ-TRADE-04-DUPLICATE-COMMERCIAL-LICENSE-NUMBER-REJECTED A Commercial License Number that is already used is rejected (needs a real save)", async () => {
  test.fixme(true, "Blocked: whether a repeated Commercial License Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)");
});
