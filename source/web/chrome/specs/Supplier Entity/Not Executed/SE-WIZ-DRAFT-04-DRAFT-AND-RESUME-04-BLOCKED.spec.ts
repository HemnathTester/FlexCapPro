import { test } from '../_support/wizard';

// Manual: TC_DRAFT_04. BLOCKED: Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.
test("SE-WIZ-DRAFT-04-DRAFT-AND-RESUME-04-BLOCKED Resuming does not duplicate stakeholders or bank accounts", async () => {
  test.fixme(true, "Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.");
});
