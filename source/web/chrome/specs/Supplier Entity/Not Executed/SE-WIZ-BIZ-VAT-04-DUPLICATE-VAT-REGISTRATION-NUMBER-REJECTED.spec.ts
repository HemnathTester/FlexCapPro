import { test } from '../_support/wizard';

// Manual: TC_BIZ_VAT_04. BLOCKED: Blocked: whether a repeated VAT Registration Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)
test("SE-WIZ-BIZ-VAT-04-DUPLICATE-VAT-REGISTRATION-NUMBER-REJECTED A VAT Registration Number that is already used is rejected (needs a real save)", async () => {
  test.fixme(true, "Blocked: whether a repeated VAT Registration Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)");
});
