import { test } from '../_support/wizard';

// Manual: TC_BIZ_ZIP_04. BLOCKED: Blocked: whether a repeated ZIP Code is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)
test("SE-WIZ-BIZ-ZIP-04-DUPLICATE-ZIP-CODE-REJECTED A ZIP Code that is already used is rejected (needs a real save)", async () => {
  test.fixme(true, "Blocked: whether a repeated ZIP Code is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)");
});
