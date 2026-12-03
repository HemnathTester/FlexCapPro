import { test } from './_support/help';

// Manual: TC_QSTATUS_06. BLOCKED: needs a supplier user who has never raised a ticket (this user already has tickets, which cannot be deleted).
test('SHS-QS-EMPTY-STATE-NO-TICKETS Query Status shows a clear empty-state message when the user has raised no tickets', async () => {
  test.fixme(true, 'Blocked: needs a supplier user with no tickets. The available user already has tickets and tickets cannot be deleted.');
});
