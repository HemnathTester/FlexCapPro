import { test } from '../_support/wizard';

// Manual: TC_DRAFT_07. BLOCKED: Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.
test("BE-WIZ-DRAFT-07-DRAFT-AND-RESUME-07-BLOCKED A browser refresh in the middle of a step keeps the steps already saved", async () => {
  test.fixme(true, "Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.");
});
