import { test } from './_support/help';

// Manual: TC_QSTATUS_02. BLOCKED: needs a second supplier user. Live finding: tickets are listed per signed-in user ("raised-by/me"), so the two
// entities of this user (Dubai SUPPLIER and Dubai BPSP SUPPLIER) show the same tickets (see SHS-ENTITY-SWITCH-KEEPS-HELP-WORKING).
test('SHS-QS-OTHER-ENTITY-TICKETS-NOT-VISIBLE One user\'s tickets are not visible to another user', async () => {
  test.fixme(true, 'Blocked: needs a second, separate supplier user. Entities of the same user share the ticket list (per-user list).');
});
