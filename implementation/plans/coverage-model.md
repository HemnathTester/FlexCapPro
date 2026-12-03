# Coverage Model

Why each scenario earns its place. Fill one row per scenario ID; mark each dimension Y (covered by this
scenario) or - (not applicable). Keep the set small and high-value.

Dimensions: Functional, Negative, Boundary/Edge, State, Role, Data, Integration, Recovery, UI/Visual, API, Regression impact

| ID | Functional | Negative | Boundary/Edge | State | Role | Data | Integration | Recovery | UI/Visual | API | Regression impact | Rationale |
|----|-----------|----------|---------------|-------|------|------|-------------|----------|-----------|-----|-------------------|-----------|
| UA-REG-SUPPLIER-VALID-REGISTRATION | Y | - | - | - | Y | Y | Y | - | - | - | - | REQ-UM-001, REQ-UM-009 |
| UA-REG-BUYER-VALID-REGISTRATION | Y | - | - | - | Y | Y | Y | - | - | - | - | REQ-UM-001, REQ-UM-009 |
| UA-REG-REQUIRED-FIELDS-AND-EMAIL-FORMAT | - | Y | - | - | - | - | - | - | Y | - | - | Manual: TC_REG_AIR_07/08 |
| UA-REG-DUPLICATE-EMAIL | - | Y | Y | - | - | Y | - | - | - | - | - | Manual: TC_REG_AIR_09, TC_REG_FF_10 |
| UA-REG-PASSWORD-RULES | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_REG_AIR_10/11 |
| UA-REG-FIELD-LENGTH-LIMITS | - | - | Y | - | - | Y | - | - | - | - | - | Manual: TC_REG_AIR_12/14/16. Dummy mobile numbers only |
| UA-REG-INJECTION-STRINGS | - | Y | Y | - | - | Y | - | - | - | - | - | Manual: TC_REG_AIR_13 |
| UA-REG-DOUBLE-CLICK-SIGNUP | - | - | Y | Y | - | - | Y | - | - | - | - | Manual: TC_REG_AIR_15 |
| UA-REG-VERIFY-LINK-ONCE-AND-TAMPERED | Y | Y | - | Y | - | - | Y | - | - | - | - | Manual: TC_EMAILVER_01/03/05. Expiry is time-based: manual only (see Plan) |
| UA-REG-RESEND-VERIFICATION-EMAIL | Y | - | - | - | - | - | Y | Y | - | - | - | KNOWN DEFECT: manual TC_VERPOPUP_04, TC_LOGIN_UNVER_02 (Resend does nothing) |
| UA-LOGIN-SUPPLIER-VALID-LOGIN-OTP | Y | - | - | Y | Y | - | Y | - | - | - | - | REQ-UM-002. Account: supplier01@yopmail.com |
| UA-LOGIN-BUYER-VALID-LOGIN-OTP | Y | - | - | Y | Y | - | Y | - | - | - | - | REQ-UM-002. Account: buyer01@yopmail.com |
| UA-LOGIN-NEW-USER-GOES-TO-ONBOARDING | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_ONBOARD_REDIR_01 |
| UA-LOGIN-WRONG-PASSWORD-UNKNOWN-EMAIL-EMPTY | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_LOGIN_06/07/08 |
| UA-LOGIN-UNVERIFIED-ACCOUNT-PROMPT | Y | Y | - | Y | - | - | - | - | - | - | - | KNOWN DEFECT: manual TC_LOGIN_UNVER_01 failed (shows "Invalid credentials") |
| UA-LOGIN-WRONG-OTP-REJECTED | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_LOGIN_OTP_08 |
| UA-LOGIN-EXPIRED-OTP-REJECTED | - | - | Y | Y | - | - | - | Y | - | - | - | Manual: TC_LOGIN_OTP_09. OTP validity period: confirm on live screen |
| UA-LOGIN-LOCKOUT-AFTER-WRONG-PASSWORDS | - | Y | Y | Y | - | - | - | - | - | - | - | BR-022. Disposable account only (never buyer01/supplier01) |
| UA-LOGIN-LOCKOUT-AFTER-WRONG-OTPS | - | Y | Y | Y | - | - | - | - | - | - | - | Manual: TC_LOGIN_OTP_10. Disposable account only |
| UA-LOGIN-OTP-INPUT-AND-RESEND-RULES | - | - | Y | Y | - | - | - | Y | Y | - | - | Manual: TC_LOGIN_OTP_03/05/06/11/12/13. Known failures on resend/expiry messages |
| UA-LOGIN-ROUTE-GUARD-SIGNED-OUT | - | Y | - | Y | Y | - | - | - | - | - | - | REQ-UM-003, BR-024. Manual: TC_ONBOARD_REDIR_03 |
| UA-LOGIN-SESSION-TIMEOUT | - | - | Y | Y | - | - | - | - | - | - | - | REQ-UM-006, BR-021. Slow: tag @slow, opt-in only |
| UA-LOGIN-LOGOUT-ENDS-SESSION | Y | - | - | Y | - | - | - | - | - | - | - | REQ-UM-002 |
| UA-LOGIN-ROLE-SWITCH | - | - | - | Y | Y | Y | - | - | - | - | - | REQ-UM-004. Needs a dual-role UAT account (pending) |
| UA-LOGIN-PROFILE-UPDATE | Y | - | - | - | - | Y | - | - | - | - | - | REQ-UM-005. Screen location to confirm on live app |
| UA-FP-FULL-RESET-BY-LINK | Y | - | - | Y | - | - | Y | Y | - | - | - | Disposable account only |
| UA-FP-UNKNOWN-AND-INVALID-EMAIL | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_FP_EMAIL_05/06/07/09/10 |
| UA-FP-TAMPERED-AND-USED-LINK | - | Y | Y | Y | - | - | - | - | - | - | - | Reset is link-based in UAT (not OTP): tampered/used link. Manual: TC_FP_OTP_* not applicable |
| UA-FP-NEW-PASSWORD-RULES | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_FP_CHANGEPW_04-07 |
| UA-FP-REUSE-OLD-PASSWORD | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_FP_CHANGEPW_08 |
| UA-FP-RESET-PAGE-WITHOUT-TOKEN | - | Y | - | Y | Y | - | - | - | - | - | - | Manual: TC_FP_CHANGEPW_10 |
| UA-FP-NEW-REQUEST-INVALIDATES-OLD-LINK | - | - | Y | Y | - | - | - | Y | - | - | - | Manual: TC_FP_OTP_13, TC_FP_CHANGEPW_09 |
| UA-FP-RATE-LIMIT | - | Y | Y | - | - | - | - | - | - | - | - | Manual: TC_FP_EMAIL_08 |
| SHS-E2E-CHECK-TICKET-STATUS | Y | - | - | Y | - | - | - | - | - | - | Y | Manual: TC_E2E_04 |
| SHS-E2E-FIND-ANSWER-VIA-FAQ | Y | - | - | Y | - | - | - | - | - | - | Y | Manual: TC_E2E_01 |
| SHS-E2E-RAISE-THEN-VERIFY-IN-QUERY-STATUS | Y | - | - | Y | - | Y | Y | - | - | - | Y | Manual: TC_E2E_05 |
| SHS-E2E-RAISE-TICKET-FULL-FLOW | Y | - | - | Y | - | Y | Y | - | - | - | Y | Manual: TC_E2E_03 |
| SHS-E2E-REVIEW-LEGAL-TERMS | Y | - | - | Y | - | - | - | - | - | - | Y | Manual: TC_E2E_02 |
| SHS-ENTITY-SWITCH-KEEPS-HELP-WORKING | Y | - | - | Y | Y | Y | - | - | - | - | - | Replaces manual TC_QSTATUS_02 (entity isolation): tickets turned out to be per user |
| SHS-FAQ-ACCORDION-SINGLE-OPEN | Y | - | Y | Y | - | - | - | - | Y | - | - | Manual: TC_FAQ_05 |
| SHS-FAQ-ALL-THREE-QA-PAIRS-DISPLAY | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_FAQ_03 |
| SHS-FAQ-COLLAPSE-OPEN-QUESTION | Y | - | - | Y | - | - | - | - | Y | - | - | Manual: TC_FAQ_04 |
| SHS-FAQ-EMPTY-STATE-MESSAGE | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_FAQ_07 |
| SHS-FAQ-EXPAND-SHOWS-CORRECT-ANSWER | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_FAQ_02 |
| SHS-FAQ-OTHER-QUESTIONS-STAY-VISIBLE | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_FAQ_06 |
| SHS-FAQ-TAB-SHOWS-ACCORDION-LIST | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_FAQ_01 |
| SHS-NAV-OTHER-MENUS-UNAFFECTED | Y | - | - | Y | - | - | - | - | - | - | Y | Regression: other menus after using Help |
| SHS-NAV-REFRESH-AND-BACK-ON-HELP | - | - | - | Y | - | - | - | - | - | - | Y | Refresh, Back and Forward |
| SHS-NAV-SIGNIN-TO-HELP-FLOW | Y | - | - | Y | Y | - | Y | - | - | - | Y | Flow from the brief: Sign In > OTP > entity > Dashboard > Help |
| SHS-QS-DATES-AND-STATUSES-VALID | - | - | Y | - | - | Y | - | - | - | - | - | Extra (beyond the manual list): data quality of dates and statuses |
| SHS-QS-DOWNLOAD-ACTION | Y | - | - | - | - | - | Y | - | - | - | - | Manual: TC_QSTATUS_05 (live Action is a Download icon, not View) |
| SHS-QS-DOWNLOAD-FILENAME-MATCHES-ATTACHMENT | - | Y | - | - | - | Y | Y | - | - | - | - | New |
| SHS-QS-EMPTY-STATE-NO-TICKETS | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_QSTATUS_06 |
| SHS-QS-GRID-COLUMNS-AND-ROWS | Y | - | - | - | - | Y | - | - | Y | - | - | Manual: TC_QSTATUS_01 |
| SHS-QS-NEW-TICKET-ACTIVE-WITH-TODAYS-DATE | Y | - | - | Y | - | Y | - | - | - | - | - | Manual: TC_QSTATUS_03 |
| SHS-QS-OTHER-ENTITY-TICKETS-NOT-VISIBLE | - | Y | - | - | Y | Y | - | - | - | - | - | Manual: TC_QSTATUS_02 |
| SHS-QS-QUERY-TYPE-COLUMN-SHOWS-TYPE | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_QSTATUS_07 (N/A question) |
| SHS-QS-REMARKS-AND-EXPECTED-DATE-DEFAULT | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_QSTATUS_04 |
| SHS-QS-TICKET-NUMBERS-UNIQUE-AND-INCREASING | - | - | Y | - | - | Y | - | - | - | - | - | Manual: TC_QSTATUS_08 |
| SHS-RQ-ATTACHMENT-REQUIRED | - | Y | - | Y | - | - | - | - | - | Y | - | Manual: TC_UPLOAD_03 (corrected 2026-10-13: the attachment is mandatory) |
| SHS-RQ-AUTOFILLED-SUBJECT-STAYS-EDITABLE | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_RQFLOW_03 |
| SHS-RQ-BOTH-COUNTERS-INDEPENDENT-LIVE | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_NOTIF_03 |
| SHS-RQ-CONFIRMATION-MESSAGE-FORMAT | Y | - | - | - | - | Y | - | - | Y | - | - | Manual: TC_NOTIF_02 |
| SHS-RQ-DOUBLE-CLICK-SEND | - | - | Y | Y | - | - | Y | - | - | Y | - | Duplicate submission |
| SHS-RQ-FORM-RESETS-AFTER-SUBMIT | - | - | - | Y | - | - | - | - | Y | Y | - | Manual: TC_RQFLOW_06 |
| SHS-RQ-NETWORK-FAILURE-ON-SEND | - | Y | - | - | - | - | - | Y | - | Y | - | Failed submission: network |
| SHS-RQ-NEW-TICKET-APPEARS-IN-QUERY-STATUS | Y | - | - | Y | - | - | Y | - | - | - | Y | Manual: TC_RQFLOW_05 |
| SHS-RQ-ONLY-ONE-QUERY-TYPE-ACTIVE | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_QTYPE_03 |
| SHS-RQ-QUERY-250-CHARACTER-LIMIT | - | Y | Y | - | - | Y | - | - | - | - | - | Manual: TC_QUERY_02 |
| SHS-RQ-QUERY-COUNTER-LIVE | Y | - | - | - | - | Y | - | - | Y | - | - | Manual: TC_QUERY_01 |
| SHS-RQ-QUERY-INJECTION-SAFE | - | Y | Y | - | - | - | - | - | - | Y | - | Manual: TC_QUERY_04 |
| SHS-RQ-QUERY-LEADING-TRAILING-SPACES-TRIMMED | - | - | Y | - | - | Y | - | - | - | Y | - | Manual: TC_QUERY_05 |
| SHS-RQ-QUERY-MANDATORY | - | Y | - | Y | - | - | - | - | - | Y | - | Manual: TC_QUERY_03 |
| SHS-RQ-QUERY-TYPE-ALWAYS-SELECTED | - | Y | - | Y | - | - | - | - | Y | - | - | Manual: TC_QTYPE_02 (expects "Query Type is required"; live: cannot be left empty) |
| SHS-RQ-QUERY-TYPE-OPTIONS | Y | - | - | - | - | Y | - | - | Y | - | - | Manual: TC_QTYPE_01 (live app splits types into Business and Technical) |
| SHS-RQ-REFRESH-AND-TAB-SWITCH-STATE | - | - | - | Y | - | - | - | Y | - | - | Y | Refresh and tab switching mid-draft |
| SHS-RQ-SERVER-ERROR-ON-SEND | - | Y | - | - | - | - | - | Y | - | Y | - | Failed submission: server error |
| SHS-RQ-SUBJECT-50-CHARACTER-LIMIT | - | Y | Y | - | - | Y | - | - | - | - | - | Manual: TC_SUBJECT_02 |
| SHS-RQ-SUBJECT-COUNTER-LIVE | Y | - | - | - | - | Y | - | - | Y | - | - | Manual: TC_SUBJECT_01 |
| SHS-RQ-SUBJECT-INJECTION-SAFE | - | Y | Y | - | - | - | - | - | - | Y | - | Manual: TC_SUBJECT_04 |
| SHS-RQ-SUBJECT-MANDATORY | - | Y | - | Y | - | - | - | - | - | Y | - | Manual: TC_SUBJECT_03 |
| SHS-RQ-TYPE-AUTOFILLS-SUBJECT | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_RQFLOW_02 |
| SHS-RQ-UPLOAD-ACCEPTED-FORMATS | Y | - | - | - | - | Y | - | - | Y | Y | - | Extra (beyond the manual list): all accepted formats incl. JPEG |
| SHS-RQ-UPLOAD-ALWAYS-SHOWS-SCANNING-STATE | Y | - | - | - | - | - | - | - | Y | - | Y | Manual: TC_NOTIF_01 |
| SHS-RQ-UPLOAD-CLEAN-FILE-SCAN-THEN-ATTACH | Y | - | - | - | - | - | - | - | Y | Y | - | Manual: TC_UPLOAD_01 |
| SHS-RQ-UPLOAD-CORRUPT-FILE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_UPLOAD_07 |
| SHS-RQ-UPLOAD-DOC-DOCX-HINT-MISMATCH | - | Y | - | - | - | Y | - | - | Y | - | - | New (found while checking TC_UPLOAD_05) |
| SHS-RQ-UPLOAD-EMPTY-FILE | - | Y | Y | - | - | - | - | - | - | - | - | Boundary: zero bytes |
| SHS-RQ-UPLOAD-EXACTLY-1MB-REJECTED | - | Y | Y | - | - | Y | - | - | - | - | - | Owner decision 2026-10-09 (limit is "less than 1 MB") |
| SHS-RQ-UPLOAD-MALWARE-EICAR-REJECTED | - | Y | - | - | - | - | - | Y | - | Y | - | Manual: TC_UPLOAD_04 |
| SHS-RQ-UPLOAD-REJECTED-FORMATS | - | Y | - | - | - | Y | - | - | Y | - | - | Manual: TC_UPLOAD_05 |
| SHS-RQ-UPLOAD-REMOVE-ATTACHED-FILE | Y | - | - | Y | - | - | - | - | Y | - | - | Manual: TC_UPLOAD_02 |
| SHS-RQ-UPLOAD-REPLACE-ATTACHED-FILE | Y | - | - | Y | - | - | - | - | - | Y | - | Manual: TC_UPLOAD_08 |
| SHS-RQ-UPLOAD-SIZE-BOUNDARY | - | Y | Y | - | - | Y | - | - | - | - | - | Manual: TC_UPLOAD_06 (1 MB confirmed on the live hint) |
| SHS-RQ-VALID-FORM-RAISES-TICKET | Y | - | - | Y | - | Y | Y | - | - | Y | - | Manual: TC_RQFLOW_04 |
| SHS-RQ-WHITESPACE-ONLY-INPUT | - | Y | Y | - | - | - | - | - | - | Y | - | Manual: TC_QUERY_05 |
| SHS-SESSION-EXPIRED-MID-SESSION | - | Y | - | Y | - | - | - | Y | - | - | - | Session ending while Help is open (stands in for the 30-minute timeout) |
| SHS-SESSION-LOGOUT-THEN-BACK | - | Y | - | Y | Y | - | - | - | - | - | - | Logout and Back |
| SHS-SESSION-ROUTE-GUARD-SIGNED-OUT | - | Y | - | Y | Y | - | - | - | - | - | - | Route guard |
| SHS-SUPPORT-TABS-AND-DEFAULT-VIEW | Y | - | - | Y | - | - | - | - | Y | - | - | Manual: TC_RQFLOW_01 |
| SHS-TNC-LONG-TEXT-SCROLLS-WITHOUT-LAYOUT-BREAK | - | - | - | - | - | - | - | - | Y | - | Y | Manual: TC_TNC_05 |
| SHS-TNC-NO-PLACEHOLDER-TEXT | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_TNC_04 |
| SHS-TNC-SECTIONS-READ-ONLY | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_TNC_03 |
| SHS-TNC-SHOWS-PRIVACY-POLICY-SECTION | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_TNC_02 |
| SHS-TNC-SHOWS-TERMS-SECTION | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_TNC_01 |
| SE-ADDENT-ADDR-01-VALID-ADDRESS-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_ADDENT_ADDR_01 |
| SE-ADDENT-ADDR-02-EMPTY-ADDRESS-REJECTED | - | Y | - | - | - | - | - | - | Y | - | - | Manual: TC_ADDENT_ADDR_02 |
| SE-ADDENT-CANCEL-01-CLOSE-CREATES-NO-ENTITY | Y | - | - | Y | - | - | - | Y | - | - | - | Manual: TC_ADDENT_CANCEL_01 |
| SE-ADDENT-CITY-01-VALID-CITY-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_ADDENT_CITY_01 |
| SE-ADDENT-CITY-02-EMPTY-CITY-REJECTED | - | Y | - | - | - | - | - | - | Y | - | - | Manual: TC_ADDENT_CITY_02 |
| SE-ADDENT-CUR-01-VALID-CURRENCY-SELECTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_ADDENT_CUR_01 |
| SE-ADDENT-CUR-02-CURRENCY-ALWAYS-SELECTED | - | Y | - | Y | - | - | - | - | Y | - | - | Manual: TC_ADDENT_CUR_02 (live behaviour differs) |
| SE-ADDENT-DUP-01-DUPLICATE-BUSINESS-NAME-HANDLED | - | Y | - | Y | - | Y | - | - | - | - | - | Manual: TC_ADDENT_DUP_01 (rule to be confirmed) |
| SE-ADDENT-INJ-01-SCRIPT-IN-BUSINESS-NAME-INERT | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC_ADDENT_INJ_01 |
| SE-ADDENT-NAME-01-VALID-BUSINESS-NAME-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_ADDENT_NAME_01 |
| SE-ADDENT-NAME-02-EMPTY-BUSINESS-NAME-REJECTED | - | Y | - | - | - | - | - | - | Y | - | - | Manual: TC_ADDENT_NAME_02 |
| SE-ADDENT-OPEN-01-MODAL-OPENS-WITH-FIELDS | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_ADDENT_OPEN_01 |
| SE-ENT-CARD-01-CARD-SHOWS-ALL-SECTIONS | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_ENT_CARD_01 |
| SE-ENT-CARD-02-BADGE-MATCHES-ACTUAL-STATUS | Y | - | - | - | - | Y | - | - | Y | Y | - | Manual: TC_ENT_CARD_02 |
| SE-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_ENT_CARD_03 |
| SE-ENT-CARD-04-VERIFICATION-STATUS-AND-CONTACTS | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_ENT_CARD_04 |
| SE-ENT-CARD-05-STAKEHOLDERS-FIELDS-AND-SHARES | Y | - | Y | - | - | Y | - | - | - | - | - | Manual: TC_ENT_CARD_05 |
| SE-ENT-CARD-06-CONNECTED-BUYERS-COUNT-AND-SEE-ALL | Y | - | Y | - | - | Y | Y | - | - | - | - | Manual: TC_ENT_CARD_06 |
| SE-ENT-CARD-07-BANK-ACCOUNTS-COMPLETE | Y | - | - | - | - | Y | - | - | Y | - | - | Manual: TC_ENT_CARD_07 |
| SE-ENT-CARD-08-UPLOADED-DOCUMENTS-LISTED-AND-OPEN | Y | - | - | - | - | Y | Y | - | - | - | - | Manual: TC_ENT_CARD_08 |
| SE-ENT-CARD-09-BROKEN-DOCUMENT-SHOWS-GRACEFUL-ERROR | - | Y | - | - | - | - | - | Y | Y | Y | - | Manual: TC_ENT_CARD_09 |
| SE-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST | Y | - | - | Y | - | - | Y | - | - | - | Y | Manual: TC_ENT_DEFECT_01 |
| SE-ENT-DEFECT-02-ENTERED-DATA-CARRIED-INTO-WIZARD | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_ENT_DEFECT_02 |
| SE-ENT-DEFECT-03-STEPPER-SHOWS-ONE-CURRENT-STEP | - | - | - | Y | - | - | - | - | Y | - | - | Manual: TC_ENT_DEFECT_03 |
| SE-ENT-DEFECT-04-ABANDONED-DRAFT-LEAVES-NO-ENTITY | - | - | - | Y | - | Y | - | Y | - | - | - | Manual: TC_ENT_DEFECT_04 |
| SE-ENT-DEFECT-05-WIZARD-BUSINESS-INFO-NO-OVERLAP | - | - | - | - | - | - | - | - | Y | - | - | Manual: TC_ENT_DEFECT_05 |
| SE-ENT-EMPTY-01-NO-ENTITIES-EMPTY-STATE | Y | - | Y | Y | - | - | - | - | Y | - | - | Manual: TC_ENT_EMPTY_01 |
| SE-ENT-MULTI-01-CARDS-ARE-INDEPENDENT | Y | - | - | Y | - | Y | - | - | - | - | - | Manual: TC_ENT_MULTI_01 |
| SE-ENT-NAV-01-ENTITY-MENU-IS-ACTIVE | - | - | - | - | - | - | - | - | Y | - | - | Manual: TC_ENT_NAV_01 |
| SE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS | Y | - | - | - | - | Y | Y | - | - | Y | - | Manual: TC_ENT_STATS_01 |
| SE-ENT-STATS-02-ZERO-ENTITIES-STATS-BAR-STABLE | - | Y | Y | Y | - | - | - | - | Y | - | - | Manual: TC_ENT_STATS_02 |
| SE-ADDENT-A11Y-01-POPUP-IS-A-MODAL-DIALOG | Y | - | - | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-ADDR-03-ADDRESS-100-CHARACTER-LIMIT | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-ADDR-04-LEADING-SPACES-BLOCKED-IN-ADDRESS | - | - | Y | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-ADDR-05-WHITESPACE-ONLY-ADDRESS-REJECTED | - | Y | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-CITY-03-CITY-100-CHARACTER-LIMIT | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-CITY-04-LEADING-SPACES-BLOCKED-IN-CITY | - | - | Y | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-CITY-05-WHITESPACE-ONLY-CITY-REJECTED | - | Y | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-CITY-06-CITY-KEPT-AS-TYPED-IN-WIZARD | - | - | Y | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-CLOSE-02-CLICK-OUTSIDE-KEEPS-POPUP-OPEN | Y | - | Y | - | - | Y | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-CLOSE-03-REOPEN-AFTER-CLOSE-IS-CONSISTENT | Y | - | Y | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-ERR-01-MESSAGE-DISAPPEARS-WHEN-FIELD-IS-CORRECTED | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-INJ-02-SCRIPT-IN-ADDRESS-AND-CITY-INERT | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-INJ-03-SQL-STRING-IN-ALL-FIELDS-INERT | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-KEY-01-TAB-ORDER-FOLLOWS-FIELD-ORDER | - | - | Y | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-KEY-02-ENTER-ON-INCOMPLETE-FORM-DOES-NOT-SUBMIT | - | Y | - | - | - | - | Y | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-NAME-03-BUSINESS-NAME-100-CHARACTER-LIMIT | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-NAME-04-LEADING-SPACES-BLOCKED-IN-BUSINESS-NAME | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-NAME-06-BUSINESS-NAME-MINIMUM-LENGTH | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-NAME-07-SHORT-NAME-MESSAGE-EXPLAINS-MINIMUM-LENGTH | - | Y | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-NAME-08-NUMBERS-OR-SYMBOLS-ONLY-NAME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-NAME-09-TRAILING-SPACE-TRIMMED-IN-WIZARD | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-OPEN-02-DIRECT-LINK-OPENS-POPUP | Y | - | - | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-RESP-01-POPUP-FITS-MOBILE-SCREEN | - | - | Y | - | - | Y | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-SPEC-01-SPECIAL-CHARACTERS-AND-UNICODE-ACCEPTED | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-SUBMIT-01-ENABLED-ONLY-WHEN-EVERY-REQUIRED-FIELD-IS-SET | - | Y | - | - | - | - | Y | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-SUBMIT-02-DOUBLE-CLICK-SUBMITS-ONCE | - | - | Y | - | - | - | Y | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-TYPE-01-BUSINESS-TYPE-REQUIRED | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-TYPE-02-ONLY-ONE-TYPE-SELECTED | Y | - | Y | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-TYPE-03-BUYER-SUBMIT-STARTS-ONBOARDING | - | - | Y | - | - | - | Y | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-ADDENT-UI-01-POPUP-LABELS-MARKERS-LIMITS-AND-INITIAL-STATE | Y | - | Y | Y | - | Y | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-API-01-LIST-FAILURE-SHOWS-ERROR-NOT-EMPTY-STATE | - | Y | - | Y | - | - | Y | Y | - | Y | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-CARD-10-DATES-AND-CONTACTS-ARE-VALID | Y | - | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-EYE-02-EVERY-MASKED-VALUE-CAN-BE-REVEALED | Y | - | - | - | - | - | Y | - | Y | Y | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-EYE-03-REVEAL-FAILURE-KEEPS-VALUE-MASKED | - | Y | - | - | - | - | Y | Y | Y | Y | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-GUARD-01-SIGNED-OUT-VISIT-REDIRECTS-TO-LOGIN | - | Y | - | - | - | - | Y | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-HDR-01-PAGE-HEADER-AND-SIDEBAR-SHOW-CONTEXT | Y | - | - | - | - | Y | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-MASK-01-SENSITIVE-VALUES-MASKED-BY-DEFAULT | Y | - | - | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-MOCK-01-SCRIPT-IN-ENTITY-NAME-INERT | - | - | Y | - | - | Y | Y | - | - | Y | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-MOCK-02-TWELVE-ENTITIES-ALL-LISTED-AND-COUNTED | - | - | Y | - | - | - | Y | - | - | Y | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-MOCK-03-VERY-LONG-ENTITY-NAME-KEEPS-LAYOUT | - | - | Y | - | - | Y | Y | - | - | Y | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-MOCK-04-CARD-WITHOUT-BANKS-STAKEHOLDERS-DOCUMENTS-SHOWS-CLEAN-PAGE | - | - | Y | - | - | - | Y | - | - | Y | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-REFRESH-01-REFRESH-KEEPS-LIST-AND-TILES | Y | - | - | - | - | - | - | Y | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-RESP-01-PAGE-FITS-MOBILE-SCREEN | - | - | Y | - | - | Y | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-SELECT-01-ENTITY-SELECTION-LISTS-ENTITIES-WITH-STATUS | Y | - | - | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-SELECT-02-SELECTION-REGION-TABS-FILTER-LIST | Y | - | - | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-SELECT-03-ADD-NEW-ENTITY-IN-SELECTION-OPENS-POPUP | Y | - | - | - | - | - | - | - | Y | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-SESSION-01-EXPIRED-SESSION-SENDS-USER-TO-LOGIN | - | Y | - | Y | - | - | Y | Y | - | Y | - | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-TOGGLE-01-CARD-HEADER-COLLAPSES-AND-EXPANDS | Y | - | - | Y | - | - | - | - | Y | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-ENT-TOGGLE-02-SEVERAL-CARDS-CAN-BE-OPEN-TOGETHER | Y | - | Y | Y | - | - | - | - | Y | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-ADMIN-EIDCOPY-U01-EMIRATES-ID-COPY-CLEAN-FILE-ACCEPTED | Y | - | Y | - | - | Y | - | - | - | - | - | Manual: TC_ADMIN_EIDCOPY_U01 |
| SE-WIZ-ADMIN-EIDCOPY-U02-EMIRATES-ID-COPY-REQUIRED | - | Y | Y | - | - | Y | - | - | - | - | - | Manual: TC_ADMIN_EIDCOPY_U02 |
| SE-WIZ-ADMIN-EIDCOPY-U03-EMIRATES-ID-COPY-MALWARE-REJECTED | - | Y | Y | - | - | Y | Y | - | - | - | - | Manual: TC_ADMIN_EIDCOPY_U03 |
| SE-WIZ-ADMIN-EIDCOPY-U04-EMIRATES-ID-COPY-UNSUPPORTED-FORMAT-REJECTED | - | Y | Y | - | - | Y | Y | - | - | - | - | Manual: TC_ADMIN_EIDCOPY_U04 |
| SE-WIZ-ADMIN-EIDCOPY-U05-EMIRATES-ID-COPY-OVERSIZE-REJECTED | - | Y | Y | - | - | Y | Y | - | - | - | - | Manual: TC_ADMIN_EIDCOPY_U05 |
| SE-WIZ-ADMIN-EIDCOPY-U06-EMIRATES-ID-COPY-CORRUPT-FILE-REJECTED | - | Y | Y | - | - | Y | Y | - | - | - | - | Manual: TC_ADMIN_EIDCOPY_U06 |
| SE-WIZ-ADMIN-EIDCOPY-U07-EMIRATES-ID-COPY-REPLACE-FILE-UPDATES-NAME | Y | - | Y | - | - | Y | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-ADMIN-EIDCOPY-U08-EMIRATES-ID-COPY-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN | - | Y | Y | - | - | Y | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-ADMIN-EIDNUM-01-VALID-EMIRATES-ID-NUMBER-ACCEPTED | Y | - | Y | - | - | Y | - | - | - | - | - | Manual: TC_ADMIN_EIDNUM_01 |
| SE-WIZ-ADMIN-EIDNUM-02-EMPTY-EMIRATES-ID-NUMBER-REJECTED | - | Y | Y | - | - | Y | - | - | - | - | - | Manual: TC_ADMIN_EIDNUM_02 |
| SE-WIZ-ADMIN-EIDNUM-03-INVALID-EMIRATES-ID-NUMBER-REJECTED | - | Y | Y | - | - | Y | - | - | - | - | - | Manual: TC_ADMIN_EIDNUM_03 |
| SE-WIZ-ADMIN-EIDNUM-04-DUPLICATE-EMIRATES-ID-NUMBER-REJECTED | - | Y | Y | - | - | Y | - | - | - | - | - | Manual: TC_ADMIN_EIDNUM_04 |
| SE-WIZ-ADMIN-EIDNUM-05-EMIRATES-ID-MUST-BE-EXACTLY-15-DIGITS | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-ADMIN-MAIL-01-VALID-ADMIN-EMAIL-ACCEPTED | Y | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-ADMIN-MAIL-02-EMPTY-ADMIN-EMAIL-REJECTED | - | Y | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-ADMIN-MAIL-03-INVALID-ADMIN-EMAIL-REJECTED | - | Y | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-ADMIN-MAIL-04-OVERLONG-ADMIN-EMAIL-REJECTED | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-ADMIN-MAIL-05-PLUS-ADDRESS-ACCEPTED | Y | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-ADMIN-MCC-01-ADMIN-COUNTRY-CODE-OPTIONS-AND-DEFAULT | Y | - | Y | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-ADMIN-MOBILE-01-VALID-ADMIN-MOBILE-NUMBER-ACCEPTED | Y | - | Y | - | - | Y | - | - | - | - | - | Manual: TC_ADMIN_MOBILE_01 |
| SE-WIZ-ADMIN-MOBILE-02-EMPTY-ADMIN-MOBILE-NUMBER-REJECTED | - | Y | Y | - | - | Y | - | - | - | - | - | Manual: TC_ADMIN_MOBILE_02 |
| SE-WIZ-ADMIN-MOBILE-03-INVALID-ADMIN-MOBILE-NUMBER-REJECTED | - | Y | Y | - | - | Y | - | - | - | - | - | Manual: TC_ADMIN_MOBILE_03 |
| SE-WIZ-ADMIN-MOBILE-04-EIGHT-DIGITS-REJECTED-NINE-ACCEPTED | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-ADMIN-NAME-01-VALID-ADMIN-NAME-ACCEPTED | Y | - | Y | - | - | Y | - | - | - | - | - | Manual: TC_ADMIN_NAME_01 |
| SE-WIZ-ADMIN-NAME-02-EMPTY-ADMIN-NAME-REJECTED | - | Y | Y | - | - | Y | - | - | - | - | - | Manual: TC_ADMIN_NAME_02 |
| SE-WIZ-ADMIN-NAME-04-WHITESPACE-ONLY-ADMIN-NAME-REJECTED | - | Y | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-ADMIN-NAME-05-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-AOA-U01-ARTICLES-OF-ASSOCIATION-PROOF-CLEAN-FILE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_AOA_U01 |
| SE-WIZ-AOA-U02-ARTICLES-OF-ASSOCIATION-PROOF-REQUIRED | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_AOA_U02 |
| SE-WIZ-AOA-U03-ARTICLES-OF-ASSOCIATION-PROOF-MALWARE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_AOA_U03 |
| SE-WIZ-AOA-U04-ARTICLES-OF-ASSOCIATION-PROOF-UNSUPPORTED-FORMAT-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_AOA_U04 |
| SE-WIZ-AOA-U05-ARTICLES-OF-ASSOCIATION-PROOF-OVERSIZE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_AOA_U05 |
| SE-WIZ-AOA-U06-ARTICLES-OF-ASSOCIATION-PROOF-CORRUPT-FILE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_AOA_U06 |
| SE-WIZ-AOA-U07-ARTICLES-OF-ASSOCIATION-PROOF-REPLACE-FILE-UPDATES-NAME | Y | - | - | - | - | Y | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-AOA-U08-ARTICLES-OF-ASSOCIATION-PROOF-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN | - | Y | - | - | - | - | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-AS-DESIG-01-VALID-DESIGNATION-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_DESIG_01 |
| SE-WIZ-AS-DESIG-02-EMPTY-DESIGNATION-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_DESIG_02 |
| SE-WIZ-AS-DESIG-03-SCRIPT-IN-DESIGNATION-INERT | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_AS_DESIG_03 |
| SE-WIZ-AS-DESIG-04-DESIGNATION-MAX-LENGTH-ENFORCED | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_AS_DESIG_04 |
| SE-WIZ-AS-DESIG-05-WHITESPACE-ONLY-DESIGNATION-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-AS-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_DOB_01 |
| SE-WIZ-AS-DOB-02-EMPTY-DATE-OF-BIRTH-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_DOB_02 |
| SE-WIZ-AS-DOB-03-FUTURE-DATE-OF-BIRTH-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_DOB_03 |
| SE-WIZ-AS-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED | - | Y | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-AS-EMAIL-01-VALID-EMAIL-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_EMAIL_01 |
| SE-WIZ-AS-EMAIL-02-EMPTY-EMAIL-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_EMAIL_02 |
| SE-WIZ-AS-EMAIL-03-INVALID-EMAIL-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_EMAIL_03 |
| SE-WIZ-AS-EMAIL-04-EMAIL-WITHOUT-DOMAIN-EXTENSION-REJECTED | - | Y | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-AS-EMAIL-05-OVERLONG-EMAIL-REJECTED | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-AS-EMAIL-06-PLUS-ADDRESS-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-AS-IDNUM-01-VALID-ID-NUMBER-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_IDNUM_01 |
| SE-WIZ-AS-IDNUM-02-EMPTY-ID-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_IDNUM_02 |
| SE-WIZ-AS-IDNUM-03-INVALID-ID-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_IDNUM_03 |
| SE-WIZ-AS-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_IDNUM_04 |
| SE-WIZ-AS-IDTYPE-01-VALID-ID-TYPE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_IDTYPE_01 |
| SE-WIZ-AS-IDTYPE-02-EMPTY-ID-TYPE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_IDTYPE_02 |
| SE-WIZ-AS-IDTYPE-03-ID-TYPE-OPTIONS-COMPLETE | Y | - | - | - | - | Y | - | - | Y | - | - | Manual: TC_AS_IDTYPE_03 |
| SE-WIZ-AS-IDTYPE-04-CHANGING-ID-TYPE-REVALIDATES-ID-NUMBER | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-AS-NAME-01-VALID-AUTHORIZED-SIGNATORY-NAME-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_NAME_01 |
| SE-WIZ-AS-NAME-02-EMPTY-AUTHORIZED-SIGNATORY-NAME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_NAME_02 |
| SE-WIZ-AS-NAME-03-SCRIPT-IN-AUTHORIZED-SIGNATORY-NAME-INERT | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_NAME_03 |
| SE-WIZ-AS-NAME-04-AUTHORIZED-SIGNATORY-NAME-MAX-LENGTH-ENFORCED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_NAME_04 |
| SE-WIZ-AS-NAME-05-WHITESPACE-ONLY-AUTHORIZED-SIGNATORY-NAME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-AS-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-AS-NAT-01-VALID-NATIONALITY-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_NAT_01 |
| SE-WIZ-AS-NAT-02-EMPTY-NATIONALITY-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_NAT_02 |
| SE-WIZ-AS-RES-01-VALID-RESIDENCY-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_RES_01 |
| SE-WIZ-AS-RES-02-EMPTY-RESIDENCY-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_RES_02 |
| SE-WIZ-AS-UPLOAD-CHK01-NO-ID-COPY-UPLOAD-ON-SIGNATORY | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_AS_UPLOAD_CHK01 |
| SE-WIZ-BANK-ACCCUR-01-VALID-ACCOUNT-CURRENCY-ACCEPTED | Y | - | - | - | - | Y | - | - | Y | - | - | Manual: TC_BANK_ACCCUR_01 |
| SE-WIZ-BANK-ACCCUR-02-EMPTY-ACCOUNT-CURRENCY-REJECTED | - | Y | - | - | - | Y | - | - | Y | - | - | Manual: TC_BANK_ACCCUR_02 |
| SE-WIZ-BANK-ACCCUR-03-ACCOUNT-CURRENCY-OPTIONS-COMPLETE | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_BANK_ACCCUR_03 |
| SE-WIZ-BANK-ACCNAME-01-VALID-ACCOUNT-NAME-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_ACCNAME_01 |
| SE-WIZ-BANK-ACCNAME-02-EMPTY-ACCOUNT-NAME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_ACCNAME_02 |
| SE-WIZ-BANK-ACCNAME-03-SCRIPT-IN-ACCOUNT-NAME-INERT | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_ACCNAME_03 |
| SE-WIZ-BANK-ACCNAME-04-ACCOUNT-NAME-MAX-LENGTH-ENFORCED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_ACCNAME_04 |
| SE-WIZ-BANK-ACCNAME-05-WHITESPACE-ONLY-ACCOUNT-NAME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BANK-ACCNAME-06-ACCOUNT-NAME-WITH-AMPERSAND-HYPHEN-DOT-KEPT | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BANK-ACCNUM-01-VALID-ACCOUNT-NUMBER-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_ACCNUM_01 |
| SE-WIZ-BANK-ACCNUM-02-EMPTY-ACCOUNT-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_ACCNUM_02 |
| SE-WIZ-BANK-ACCNUM-03-INVALID-ACCOUNT-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_ACCNUM_03 |
| SE-WIZ-BANK-ACCNUM-04-DUPLICATE-ACCOUNT-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_ACCNUM_04 |
| SE-WIZ-BANK-ADD01-MULTIPLE-BANK-ACCOUNTS-LISTED | Y | - | - | - | - | - | - | - | - | - | - | Manual: TC_BANK_ADD01 |
| SE-WIZ-BANK-BRANCH-01-VALID-BANK-BRANCH-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_BRANCH_01 |
| SE-WIZ-BANK-BRANCH-02-EMPTY-BANK-BRANCH-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_BRANCH_02 |
| SE-WIZ-BANK-BRANCH-03-SCRIPT-IN-BANK-BRANCH-INERT | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_BANK_BRANCH_03 |
| SE-WIZ-BANK-BRANCH-04-BANK-BRANCH-MAX-LENGTH-ENFORCED | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_BANK_BRANCH_04 |
| SE-WIZ-BANK-BRANCH-05-WHITESPACE-ONLY-BANK-BRANCH-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BANK-DEL-01-DELETE-ACCOUNT-REMOVES-ROW | Y | - | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BANK-EDIT-01-EDIT-ACCOUNT-UPDATES-ROW | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BANK-EMIRATE-01-VALID-BANK-EMIRATE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_EMIRATE_01 |
| SE-WIZ-BANK-EMIRATE-02-EMPTY-BANK-EMIRATE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_EMIRATE_02 |
| SE-WIZ-BANK-EMIRATE-04-WHITESPACE-ONLY-BANK-EMIRATE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BANK-IBAN-01-VALID-IBAN-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_IBAN_01 |
| SE-WIZ-BANK-IBAN-02-EMPTY-IBAN-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_IBAN_02 |
| SE-WIZ-BANK-IBAN-03-INVALID-IBAN-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_IBAN_03 |
| SE-WIZ-BANK-IBAN-04-DUPLICATE-IBAN-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_IBAN_04 |
| SE-WIZ-BANK-IBAN-05-IBAN-LETTERS-UPPERCASED-AND-SPACES-REMOVED | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BANK-LETTER-U01-BANK-LETTER-CLEAN-FILE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_LETTER_U01 |
| SE-WIZ-BANK-LETTER-U02-BANK-LETTER-REQUIRED | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_BANK_LETTER_U02 |
| SE-WIZ-BANK-LETTER-U03-BANK-LETTER-MALWARE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_BANK_LETTER_U03 |
| SE-WIZ-BANK-LETTER-U04-BANK-LETTER-UNSUPPORTED-FORMAT-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_BANK_LETTER_U04 |
| SE-WIZ-BANK-LETTER-U05-BANK-LETTER-OVERSIZE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_BANK_LETTER_U05 |
| SE-WIZ-BANK-LETTER-U06-BANK-LETTER-CORRUPT-FILE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_BANK_LETTER_U06 |
| SE-WIZ-BANK-LETTER-U07-BANK-LETTER-REPLACE-FILE-UPDATES-NAME | Y | - | - | - | - | Y | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BANK-LETTER-U08-BANK-LETTER-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN | - | Y | - | - | - | - | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BANK-MIN01-AT-LEAST-ONE-BANK-ACCOUNT-REQUIRED | - | Y | Y | - | - | - | - | - | - | - | - | Manual: TC_BANK_MIN01 |
| SE-WIZ-BANK-NAME-01-VALID-BANK-NAME-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_NAME_01 |
| SE-WIZ-BANK-NAME-02-EMPTY-BANK-NAME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_NAME_02 |
| SE-WIZ-BANK-NAME-03-SCRIPT-IN-BANK-NAME-INERT | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_NAME_03 |
| SE-WIZ-BANK-NAME-04-BANK-NAME-MAX-LENGTH-ENFORCED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BANK_NAME_04 |
| SE-WIZ-BANK-PRIMARY-01-ONE-PRIMARY-ACCOUNT-CAN-BE-CHOSEN | Y | - | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BANK-RESET-01-FORM-CLEARS-AFTER-ADDING-ACCOUNT | Y | - | - | Y | - | - | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BANK-SEARCH-01-TYPING-FILTERS-BANK-LIST | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BANK-SEARCH-02-NO-MATCH-SHOWS-NO-ITEMS | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BANK-SETCUR-01-VALID-SETTLEMENT-CURRENCY-ACCEPTED | Y | - | - | - | - | Y | - | - | Y | - | - | Manual: TC_BANK_SETCUR_01 |
| SE-WIZ-BANK-SETCUR-02-EMPTY-SETTLEMENT-CURRENCY-REJECTED | - | Y | - | - | - | Y | - | - | Y | - | - | Manual: TC_BANK_SETCUR_02 |
| SE-WIZ-BANK-SETCUR-03-SETTLEMENT-CURRENCY-OPTIONS-COMPLETE | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_BANK_SETCUR_03 |
| SE-WIZ-BANK-SWIFT-01-BIC-FILLS-FROM-SELECTED-BANK | Y | - | - | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-ADDR1-01-VALID-ADDRESS-LINE-1-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_ADDR1_01 |
| SE-WIZ-BIZ-ADDR1-02-EMPTY-ADDRESS-LINE-1-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_ADDR1_02 |
| SE-WIZ-BIZ-ADDR1-03-SCRIPT-IN-ADDRESS-LINE-1-INERT | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_BIZ_ADDR1_03 |
| SE-WIZ-BIZ-ADDR1-04-ADDRESS-LINE-1-MAX-LENGTH-ENFORCED | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_BIZ_ADDR1_04 |
| SE-WIZ-BIZ-ADDR1-05-WHITESPACE-ONLY-ADDRESS-LINE-1-REJECTED | - | Y | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-ADDR2-01-VALID-ADDRESS-LINE-2-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_ADDR2_01 |
| SE-WIZ-BIZ-ADDR2-03-SCRIPT-IN-ADDRESS-LINE-2-INERT | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_BIZ_ADDR2_03 |
| SE-WIZ-BIZ-ADDR2-04-ADDRESS-LINE-2-MAX-LENGTH-ENFORCED | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_BIZ_ADDR2_04 |
| SE-WIZ-BIZ-ANNUAL-01-VALID-ANNUAL-PROJECTED-VOLUME-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_ANNUAL_01 |
| SE-WIZ-BIZ-ANNUAL-02-EMPTY-ANNUAL-PROJECTED-VOLUME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_ANNUAL_02 |
| SE-WIZ-BIZ-ANNUAL-03-NEGATIVE-OR-ZERO-ANNUAL-PROJECTED-VOLUME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_ANNUAL_03 |
| SE-WIZ-BIZ-ANNUAL-04-ANNUAL-PROJECTED-VOLUME-CURRENCY-ALWAYS-SELECTED | Y | Y | - | - | - | - | - | - | Y | - | - | Manual: TC_BIZ_ANNUAL_04 |
| SE-WIZ-BIZ-ANNUAL-06-DECIMAL-ANNUAL-PROJECTED-VOLUME-NOT-SILENTLY-CHANGED | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-ANNUAL-07-ANNUAL-PROJECTED-VOLUME-20-DIGIT-LIMIT | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-AVGVAL-01-VALID-AVERAGE-TRANSACTION-VALUE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_AVGVAL_01 |
| SE-WIZ-BIZ-AVGVAL-02-EMPTY-AVERAGE-TRANSACTION-VALUE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_AVGVAL_02 |
| SE-WIZ-BIZ-AVGVAL-03-NEGATIVE-OR-ZERO-AVERAGE-TRANSACTION-VALUE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_AVGVAL_03 |
| SE-WIZ-BIZ-AVGVAL-04-AVERAGE-TRANSACTION-VALUE-CURRENCY-ALWAYS-SELECTED | Y | Y | - | - | - | - | - | - | Y | - | - | Manual: TC_BIZ_AVGVAL_04 |
| SE-WIZ-BIZ-AVGVAL-06-DECIMAL-AVERAGE-TRANSACTION-VALUE-NOT-SILENTLY-CHANGED | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-AVGVAL-07-AVERAGE-TRANSACTION-VALUE-20-DIGIT-LIMIT | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-CITY-01-VALID-CITY-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_CITY_01 |
| SE-WIZ-BIZ-CITY-02-EMPTY-CITY-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_CITY_02 |
| SE-WIZ-BIZ-CITY-03-SCRIPT-IN-CITY-INERT | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_BIZ_CITY_03 |
| SE-WIZ-BIZ-CITY-04-CITY-MAX-LENGTH-ENFORCED | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_BIZ_CITY_04 |
| SE-WIZ-BIZ-CITY-05-WHITESPACE-ONLY-CITY-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-COUNTRY-02-COUNTRY-ALWAYS-SELECTED | Y | Y | - | - | - | - | - | - | Y | - | - | Manual: TC_BIZ_COUNTRY_02 |
| SE-WIZ-BIZ-COUNTRY-03-COUNTRY-IS-A-FIXED-VALUE | Y | - | - | - | - | - | - | - | - | - | - | Manual: TC_BIZ_COUNTRY_03 |
| SE-WIZ-BIZ-EMPLOYEES-01-VALID-EMPLOYEES-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-EMPLOYEES-02-EMPTY-EMPLOYEES-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-EMPLOYEES-03-NON-NUMERIC-OR-NEGATIVE-EMPLOYEES-NOT-ACCEPTED | - | Y | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-EMPLOYEES-04-EMPLOYEES-10-DIGIT-LIMIT | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-EMPLOYEES-05-DECIMAL-EMPLOYEES-NOT-SILENTLY-CHANGED | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-ESTAB-01-VALID-ESTABLISHMENT-TYPE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_ESTAB_01 |
| SE-WIZ-BIZ-ESTAB-02-EMPTY-ESTABLISHMENT-TYPE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_ESTAB_02 |
| SE-WIZ-BIZ-ESTAB-03-ESTABLISHMENT-TYPE-OPTIONS-COMPLETE | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_BIZ_ESTAB_03 |
| SE-WIZ-BIZ-HIGHTXN-01-VALID-HIGHEST-SINGLE-TRANSACTION-VALUE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_HIGHTXN_01 |
| SE-WIZ-BIZ-HIGHTXN-02-EMPTY-HIGHEST-SINGLE-TRANSACTION-VALUE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_HIGHTXN_02 |
| SE-WIZ-BIZ-HIGHTXN-03-NEGATIVE-OR-ZERO-HIGHEST-SINGLE-TRANSACTION-VALUE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_HIGHTXN_03 |
| SE-WIZ-BIZ-HIGHTXN-04-HIGHEST-SINGLE-TRANSACTION-VALUE-CURRENCY-ALWAYS-SELECTED | Y | Y | - | - | - | - | - | - | Y | - | - | Manual: TC_BIZ_HIGHTXN_04 |
| SE-WIZ-BIZ-HIGHTXN-06-DECIMAL-HIGHEST-SINGLE-TRANSACTION-VALUE-NOT-SILENTLY-CHANGED | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-HIGHTXN-07-HIGHEST-SINGLE-TRANSACTION-VALUE-20-DIGIT-LIMIT | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-LOGO-U01-BUSINESS-LOGO-CLEAN-FILE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_LOGO_U01 |
| SE-WIZ-BIZ-LOGO-U02-BUSINESS-LOGO-REQUIRED | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_BIZ_LOGO_U02 |
| SE-WIZ-BIZ-LOGO-U03-BUSINESS-LOGO-MALWARE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_BIZ_LOGO_U03 |
| SE-WIZ-BIZ-LOGO-U04-BUSINESS-LOGO-UNSUPPORTED-FORMAT-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_BIZ_LOGO_U04 |
| SE-WIZ-BIZ-LOGO-U05-BUSINESS-LOGO-OVERSIZE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_BIZ_LOGO_U05 |
| SE-WIZ-BIZ-LOGO-U06-BUSINESS-LOGO-CORRUPT-FILE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_BIZ_LOGO_U06 |
| SE-WIZ-BIZ-LOGO-U07-BUSINESS-LOGO-REPLACE-FILE-UPDATES-NAME | Y | - | - | - | - | Y | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-LOGO-U08-BUSINESS-LOGO-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN | - | Y | - | - | - | - | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-MAXDAILY-01-VALID-MAXIMUM-DAILY-VOLUME-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_MAXDAILY_01 |
| SE-WIZ-BIZ-MAXDAILY-02-EMPTY-MAXIMUM-DAILY-VOLUME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_MAXDAILY_02 |
| SE-WIZ-BIZ-MAXDAILY-03-NEGATIVE-OR-ZERO-MAXIMUM-DAILY-VOLUME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_MAXDAILY_03 |
| SE-WIZ-BIZ-MAXDAILY-04-MAXIMUM-DAILY-VOLUME-CURRENCY-ALWAYS-SELECTED | Y | Y | - | - | - | - | - | - | Y | - | - | Manual: TC_BIZ_MAXDAILY_04 |
| SE-WIZ-BIZ-MAXDAILY-06-DECIMAL-MAXIMUM-DAILY-VOLUME-NOT-SILENTLY-CHANGED | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-MAXDAILY-07-MAXIMUM-DAILY-VOLUME-20-DIGIT-LIMIT | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-MCC-01-COUNTRY-CODE-OPTIONS-AND-DEFAULT | Y | - | - | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-MOBILE-01-VALID-MOBILE-NUMBER-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_MOBILE_01 |
| SE-WIZ-BIZ-MOBILE-02-EMPTY-MOBILE-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_MOBILE_02 |
| SE-WIZ-BIZ-MOBILE-03-INVALID-MOBILE-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_MOBILE_03 |
| SE-WIZ-BIZ-MOBILE-04-EIGHT-DIGITS-REJECTED-NINE-ACCEPTED | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-MONTHVOL-01-VALID-EXPECTED-MONTHLY-TRANS-VOLUME-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_MONTHVOL_01 |
| SE-WIZ-BIZ-MONTHVOL-02-EMPTY-EXPECTED-MONTHLY-TRANS-VOLUME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_MONTHVOL_02 |
| SE-WIZ-BIZ-MONTHVOL-03-NEGATIVE-OR-ZERO-EXPECTED-MONTHLY-TRANS-VOLUME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_MONTHVOL_03 |
| SE-WIZ-BIZ-MONTHVOL-04-EXPECTED-MONTHLY-TRANS-VOLUME-CURRENCY-ALWAYS-SELECTED | Y | Y | - | - | - | - | - | - | Y | - | - | Manual: TC_BIZ_MONTHVOL_04 |
| SE-WIZ-BIZ-MONTHVOL-06-DECIMAL-EXPECTED-MONTHLY-TRANS-VOLUME-NOT-SILENTLY-CHANGED | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-MONTHVOL-07-EXPECTED-MONTHLY-TRANS-VOLUME-20-DIGIT-LIMIT | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-NAME-01-VALID-BUSINESS-NAME-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_NAME_01 |
| SE-WIZ-BIZ-NAME-02-EMPTY-BUSINESS-NAME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_NAME_02 |
| SE-WIZ-BIZ-NAME-03-SCRIPT-IN-BUSINESS-NAME-INERT | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_NAME_03 |
| SE-WIZ-BIZ-NAME-04-BUSINESS-NAME-MAX-LENGTH-ENFORCED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_NAME_04 |
| SE-WIZ-BIZ-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-NATURE-01-VALID-NATURE-OF-BUSINESS-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_NATURE_01 |
| SE-WIZ-BIZ-NATURE-02-EMPTY-NATURE-OF-BUSINESS-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_NATURE_02 |
| SE-WIZ-BIZ-NATURE-03-SCRIPT-IN-NATURE-OF-BUSINESS-INERT | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_BIZ_NATURE_03 |
| SE-WIZ-BIZ-NATURE-04-NATURE-OF-BUSINESS-MAX-LENGTH-ENFORCED | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_BIZ_NATURE_04 |
| SE-WIZ-BIZ-NATURE-05-WHITESPACE-ONLY-NATURE-OF-BUSINESS-REJECTED | - | Y | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-OUTLETS-01-VALID-OUTLETS-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-OUTLETS-02-EMPTY-OUTLETS-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-OUTLETS-03-NON-NUMERIC-OR-NEGATIVE-OUTLETS-NOT-ACCEPTED | - | Y | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-OUTLETS-04-OUTLETS-10-DIGIT-LIMIT | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-OUTLETS-05-ZERO-NUMBER-OF-ENTITIES-REJECTED | - | Y | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-OUTLETS-06-DECIMAL-ENTITIES-NOT-SILENTLY-CHANGED | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-TRADE-01-VALID-COMMERCIAL-LICENSE-NUMBER-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_TRADE_01 |
| SE-WIZ-BIZ-TRADE-02-EMPTY-COMMERCIAL-LICENSE-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_TRADE_02 |
| SE-WIZ-BIZ-TRADE-03-INVALID-COMMERCIAL-LICENSE-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_TRADE_03 |
| SE-WIZ-BIZ-TRADE-04-DUPLICATE-COMMERCIAL-LICENSE-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_TRADE_04 |
| SE-WIZ-BIZ-TRADE-05-WHITESPACE-ONLY-COMMERCIAL-LICENSE-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-TRN-01-VALID-TRN-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_TRN_01 |
| SE-WIZ-BIZ-TRN-02-EMPTY-TRN-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_TRN_02 |
| SE-WIZ-BIZ-TRN-03-INVALID-TRN-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_TRN_03 |
| SE-WIZ-BIZ-TRN-04-DUPLICATE-TRN-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_TRN_04 |
| SE-WIZ-BIZ-TRN-05-WHITESPACE-ONLY-TRN-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-VAT-01-VALID-VAT-REGISTRATION-NUMBER-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_VAT_01 |
| SE-WIZ-BIZ-VAT-02-EMPTY-VAT-REGISTRATION-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_VAT_02 |
| SE-WIZ-BIZ-VAT-03-INVALID-VAT-REGISTRATION-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_VAT_03 |
| SE-WIZ-BIZ-VAT-04-DUPLICATE-VAT-REGISTRATION-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_VAT_04 |
| SE-WIZ-BIZ-VAT-05-WHITESPACE-ONLY-VAT-REGISTRATION-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-WEB-01-VALID-WEBSITE-ADDRESS-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_WEB_01 |
| SE-WIZ-BIZ-WEB-02-EMPTY-WEBSITE-ADDRESS-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_WEB_02 |
| SE-WIZ-BIZ-WEB-03-INVALID-WEBSITE-ADDRESS-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_WEB_03 |
| SE-WIZ-BIZ-WEB-04-WHITESPACE-ONLY-WEBSITE-ADDRESS-REJECTED | - | Y | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-WEB-05-HTTPS-WEBSITE-ADDRESS-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-WEB-06-WEBSITE-ADDRESS-WITH-A-SPACE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-WEB-07-NON-WEB-ADDRESS-REJECTED | - | Y | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-YEARS-01-VALID-YEARS-IN-BUSINESS-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_YEARS_01 |
| SE-WIZ-BIZ-YEARS-02-EMPTY-YEARS-IN-BUSINESS-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_YEARS_02 |
| SE-WIZ-BIZ-YEARS-03-NEGATIVE-OR-ZERO-YEARS-IN-BUSINESS-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_YEARS_03 |
| SE-WIZ-BIZ-YEARS-04-NON-NUMERIC-YEARS-IN-BUSINESS-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_YEARS_04 |
| SE-WIZ-BIZ-YEARS-05-DECIMAL-YEARS-IN-BUSINESS-NOT-SILENTLY-CHANGED | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-ZIP-01-VALID-ZIP-CODE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_ZIP_01 |
| SE-WIZ-BIZ-ZIP-02-EMPTY-ZIP-CODE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_ZIP_02 |
| SE-WIZ-BIZ-ZIP-03-INVALID-ZIP-CODE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_ZIP_03 |
| SE-WIZ-BIZ-ZIP-04-DUPLICATE-ZIP-CODE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_BIZ_ZIP_04 |
| SE-WIZ-BIZ-ZIP-05-WHITESPACE-ONLY-ZIP-CODE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-BIZ-ZIP-06-ZIP-CODE-LETTERS-AND-DIGITS-ACCEPTED-AT-MOST-10-CHARACTERS | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-CLIC-U01-COMMERCIAL-LICENSE-PROOF-CLEAN-FILE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_CLIC_U01 |
| SE-WIZ-CLIC-U02-COMMERCIAL-LICENSE-PROOF-REQUIRED | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_CLIC_U02 |
| SE-WIZ-CLIC-U03-COMMERCIAL-LICENSE-PROOF-MALWARE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_CLIC_U03 |
| SE-WIZ-CLIC-U04-COMMERCIAL-LICENSE-PROOF-UNSUPPORTED-FORMAT-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_CLIC_U04 |
| SE-WIZ-CLIC-U05-COMMERCIAL-LICENSE-PROOF-OVERSIZE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_CLIC_U05 |
| SE-WIZ-CLIC-U06-COMMERCIAL-LICENSE-PROOF-CORRUPT-FILE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_CLIC_U06 |
| SE-WIZ-CLIC-U07-COMMERCIAL-LICENSE-PROOF-REPLACE-FILE-UPDATES-NAME | Y | - | - | - | - | Y | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-CLIC-U08-COMMERCIAL-LICENSE-PROOF-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN | - | Y | - | - | - | - | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-COMP-01-COMPLETE-DECLARATIONS-PROCEED | Y | - | - | - | - | - | - | - | - | - | - | Manual: TC_COMP_01 |
| SE-WIZ-COMP-02-INCOMPLETE-DECLARATIONS-BLOCKED | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_COMP_02 |
| SE-WIZ-COMP-03-STEPPER-ICON-COMPLETED | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_COMP_03 |
| SE-WIZ-COMP-04-YES-TO-PEP-SHOWS-REJECTION-WARNING | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-COMP-05-YES-TO-SANCTIONS-A-SHOWS-REJECTION-WARNING | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-COMP-06-YES-TO-SANCTIONS-B-SHOWS-REJECTION-WARNING | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-COMP-07-UNANSWERED-PEP-BLOCKS-STEP | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-COMP-08-UNANSWERED-SANCTIONS-A-BLOCKS-STEP | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-COMP-09-UNANSWERED-SANCTIONS-B-BLOCKS-STEP | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-DRAFT-01-DRAFT-AND-RESUME-01-BLOCKED | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_DRAFT_01 |
| SE-WIZ-DRAFT-02-DRAFT-AND-RESUME-02-BLOCKED | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_DRAFT_02 |
| SE-WIZ-DRAFT-03-DRAFT-AND-RESUME-03-BLOCKED | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_DRAFT_03 |
| SE-WIZ-DRAFT-04-DRAFT-AND-RESUME-04-BLOCKED | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_DRAFT_04 |
| SE-WIZ-DRAFT-05-DRAFT-AND-RESUME-05-BLOCKED | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_DRAFT_05 |
| SE-WIZ-DRAFT-06-DRAFT-AND-RESUME-06-BLOCKED | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_DRAFT_06 |
| SE-WIZ-DRAFT-07-DRAFT-AND-RESUME-07-BLOCKED | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_DRAFT_07 |
| SE-WIZ-DRAFT-08-DRAFT-AND-RESUME-08-BLOCKED | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_DRAFT_08 |
| SE-WIZ-INV-BOTH01-NO-TEMPLATE-BLOCKS-STEP-WITH-TWO-MESSAGES | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-INV-CSV-TEMPLATE-U01-INVOICE-CSV-TEMPLATE-CLEAN-FILE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_INV_CSV_TEMPLATE_U01 |
| SE-WIZ-INV-CSV-TEMPLATE-U02-INVOICE-CSV-TEMPLATE-REQUIRED | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-INV-CSV-TEMPLATE-U03-INVOICE-CSV-TEMPLATE-MALWARE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_INV_CSV_TEMPLATE_U03 |
| SE-WIZ-INV-CSV-TEMPLATE-U04-INVOICE-CSV-TEMPLATE-UNSUPPORTED-FORMAT-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_INV_CSV_TEMPLATE_U04 |
| SE-WIZ-INV-CSV-TEMPLATE-U05-INVOICE-CSV-TEMPLATE-OVERSIZE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_INV_CSV_TEMPLATE_U05 |
| SE-WIZ-INV-CSV-TEMPLATE-U06-INVOICE-CSV-TEMPLATE-CORRUPT-FILE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_INV_CSV_TEMPLATE_U06 |
| SE-WIZ-INV-CSV-TEMPLATE-U07-INVOICE-CSV-TEMPLATE-REPLACE-FILE-UPDATES-NAME | Y | - | - | - | - | Y | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-INV-CSV-TEMPLATE-U08-INVOICE-CSV-TEMPLATE-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN | - | Y | - | - | - | - | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-INV-CSV-TEMPLATE-U09-PDF-FILE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-INV-PDF-TEMPLATE-U01-INVOICE-PDF-TEMPLATE-CLEAN-FILE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_INV_PDF_TEMPLATE_U01 |
| SE-WIZ-INV-PDF-TEMPLATE-U02-INVOICE-PDF-TEMPLATE-REQUIRED | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-INV-PDF-TEMPLATE-U03-INVOICE-PDF-TEMPLATE-MALWARE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_INV_PDF_TEMPLATE_U03 |
| SE-WIZ-INV-PDF-TEMPLATE-U04-INVOICE-PDF-TEMPLATE-UNSUPPORTED-FORMAT-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_INV_PDF_TEMPLATE_U04 |
| SE-WIZ-INV-PDF-TEMPLATE-U05-INVOICE-PDF-TEMPLATE-OVERSIZE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_INV_PDF_TEMPLATE_U05 |
| SE-WIZ-INV-PDF-TEMPLATE-U06-INVOICE-PDF-TEMPLATE-CORRUPT-FILE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_INV_PDF_TEMPLATE_U06 |
| SE-WIZ-INV-PDF-TEMPLATE-U07-INVOICE-PDF-TEMPLATE-REPLACE-FILE-UPDATES-NAME | Y | - | - | - | - | Y | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-INV-PDF-TEMPLATE-U08-INVOICE-PDF-TEMPLATE-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN | - | Y | - | - | - | - | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-INV-PDF-TEMPLATE-U09-CSV-FILE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-INVTEMP-INJ01-CSV-FORMULA-INJECTION-BLOCKED | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_INVTEMP_INJ01 |
| SE-WIZ-NAV-01-SIGNED-OUT-WIZARD-REDIRECTS-TO-LOGIN | - | Y | - | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-NAV-02-WIZARD-FITS-MOBILE-SCREEN | - | - | Y | - | - | Y | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-NAV-03-REFRESH-KEEPS-POPUP-DRAFT-VALUES | - | - | Y | Y | - | - | - | Y | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-REVIEW-01-REVIEW-SHOWS-ALL-DATA | Y | - | - | - | - | - | - | - | - | - | - | Manual: TC_REVIEW_01 |
| SE-WIZ-REVIEW-02-EDIT-LINKS-OPEN-RIGHT-STEP | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_REVIEW_02 |
| SE-WIZ-REVIEW-03-EDITED-VALUE-UPDATES-REVIEW | Y | - | - | - | - | - | - | - | - | - | - | Manual: TC_REVIEW_03 |
| SE-WIZ-REVIEW-04-INCOMPLETE-STEP-BLOCKS-SUBMIT | - | Y | - | - | - | - | Y | - | - | - | - | Manual: TC_REVIEW_04 |
| SE-WIZ-REVIEW-05-FINAL-SUBMIT-BLOCKED | Y | - | - | - | - | - | Y | - | - | - | - | Manual: TC_REVIEW_05 |
| SE-WIZ-REVIEW-06-DOCUMENT-DOWNLOAD-BUTTONS-WORK | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-SAVE-01-SERVER-ERROR-SHOWS-MESSAGE-AND-KEEPS-DATA | Y | Y | - | - | - | - | Y | Y | - | Y | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-SAVE-02-SERVER-REJECTION-MESSAGE-SHOWN | Y | Y | - | - | - | - | Y | Y | - | Y | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-SAVE-03-NETWORK-FAILURE-SHOWS-A-MESSAGE | Y | Y | - | - | - | - | Y | Y | - | Y | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-SAVE-04-EXPIRED-SESSION-SENDS-USER-TO-LOGIN | Y | Y | - | Y | - | - | Y | Y | - | Y | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-SAVE-05-DOUBLE-CLICK-SAVES-ONCE | Y | - | Y | - | - | - | Y | Y | - | Y | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-SH-ADD01-MULTIPLE-STAKEHOLDERS-LISTED | Y | - | - | - | - | - | - | - | - | - | - | Manual: TC_SH_ADD01 |
| SE-WIZ-SH-ADD02-STAKEHOLDER-EDIT-AND-REMOVE | Y | - | - | - | - | - | - | - | - | - | - | Manual: TC_SH_ADD02 |
| SE-WIZ-SH-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_DOB_01 |
| SE-WIZ-SH-DOB-02-EMPTY-DATE-OF-BIRTH-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_DOB_02 |
| SE-WIZ-SH-DOB-03-FUTURE-DATE-OF-BIRTH-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_DOB_03 |
| SE-WIZ-SH-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED | - | Y | - | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-SH-IDCOPY-U01-STAKEHOLDER-ID-COPY-CLEAN-FILE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_IDCOPY_U01 |
| SE-WIZ-SH-IDCOPY-U02-STAKEHOLDER-ID-COPY-REQUIRED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_IDCOPY_U02 |
| SE-WIZ-SH-IDCOPY-U03-STAKEHOLDER-ID-COPY-MALWARE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_SH_IDCOPY_U03 |
| SE-WIZ-SH-IDCOPY-U04-STAKEHOLDER-ID-COPY-UNSUPPORTED-FORMAT-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_SH_IDCOPY_U04 |
| SE-WIZ-SH-IDCOPY-U05-STAKEHOLDER-ID-COPY-OVERSIZE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_SH_IDCOPY_U05 |
| SE-WIZ-SH-IDCOPY-U06-STAKEHOLDER-ID-COPY-CORRUPT-FILE-REJECTED | - | Y | - | - | - | Y | Y | - | - | - | - | Manual: TC_SH_IDCOPY_U06 |
| SE-WIZ-SH-IDCOPY-U07-STAKEHOLDER-ID-COPY-REPLACE-FILE-UPDATES-NAME | Y | - | - | - | - | Y | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-SH-IDCOPY-U08-STAKEHOLDER-ID-COPY-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN | - | Y | - | - | - | Y | Y | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-SH-IDNUM-01-VALID-ID-NUMBER-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_IDNUM_01 |
| SE-WIZ-SH-IDNUM-02-EMPTY-ID-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_IDNUM_02 |
| SE-WIZ-SH-IDNUM-03-INVALID-ID-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_IDNUM_03 |
| SE-WIZ-SH-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_IDNUM_04 |
| SE-WIZ-SH-IDTYPE-01-VALID-ID-TYPE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_IDTYPE_01 |
| SE-WIZ-SH-IDTYPE-02-EMPTY-ID-TYPE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_IDTYPE_02 |
| SE-WIZ-SH-IDTYPE-03-ID-TYPE-OPTIONS-COMPLETE | Y | - | - | - | - | Y | - | - | Y | - | - | Manual: TC_SH_IDTYPE_03 |
| SE-WIZ-SH-IDTYPE-04-CHANGING-ID-TYPE-REVALIDATES-ID-NUMBER | - | - | Y | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-SH-MIN01-AT-LEAST-ONE-STAKEHOLDER-REQUIRED | - | Y | Y | - | - | - | - | - | - | - | - | Manual: TC_SH_MIN01 |
| SE-WIZ-SH-NAME-01-VALID-STAKEHOLDER-NAME-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_NAME_01 |
| SE-WIZ-SH-NAME-02-EMPTY-STAKEHOLDER-NAME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_NAME_02 |
| SE-WIZ-SH-NAME-03-SCRIPT-IN-STAKEHOLDER-NAME-INERT | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_NAME_03 |
| SE-WIZ-SH-NAME-04-STAKEHOLDER-NAME-MAX-LENGTH-ENFORCED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_NAME_04 |
| SE-WIZ-SH-NAME-05-WHITESPACE-ONLY-STAKEHOLDER-NAME-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-SH-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-SH-NAT-01-VALID-NATIONALITY-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_NAT_01 |
| SE-WIZ-SH-NAT-02-EMPTY-NATIONALITY-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_NAT_02 |
| SE-WIZ-SH-RES-01-VALID-RESIDENCY-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_RES_01 |
| SE-WIZ-SH-RES-02-EMPTY-RESIDENCY-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_RES_02 |
| SE-WIZ-SH-SHARE-01-VALID-SHARE-PERCENTAGE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_SHARE_01 |
| SE-WIZ-SH-SHARE-02-EMPTY-SHARE-PERCENTAGE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_SHARE_02 |
| SE-WIZ-SH-SHARE-03-NEGATIVE-OR-ZERO-SHARE-PERCENTAGE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_SHARE_03 |
| SE-WIZ-SH-SHARE-04-NON-NUMERIC-SHARE-PERCENTAGE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_SHARE_04 |
| SE-WIZ-SH-SHARE-05-DECIMAL-SHARE-NOT-SILENTLY-CHANGED | - | - | Y | - | - | Y | - | - | - | - | Y | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-SH-SHARE-SUM01-SHARES-OVER-100-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_SH_SHARE_SUM01 |
| SE-WIZ-SH-SHARE-SUM02-SHARES-EXACTLY-100-ACCEPTED | Y | - | Y | - | - | Y | - | - | - | - | - | Manual: TC_SH_SHARE_SUM02 |
| SE-WIZ-STEP-01-PERCENTAGE-INCREASES | Y | - | - | - | - | - | - | - | - | - | - | Manual: TC_STEP_01 |
| SE-WIZ-STEP-02-ICONS-SHOW-STATES | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_STEP_02 |
| SE-WIZ-STEP-03-SAVE-BLOCKED-UNTIL-VALID | Y | Y | - | - | - | Y | Y | Y | - | Y | - | Manual: TC_STEP_03 |
| SE-WIZ-STEP-04-PREVIOUS-KEEPS-DATA | Y | - | - | - | - | - | - | - | - | - | - | Manual: TC_STEP_04 |
| SE-WIZ-STEP-05-URL-CANNOT-SKIP-AHEAD | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_STEP_05 |
| SE-WIZ-STEP-06-STEPPER-BACK-NAVIGATION | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_STEP_06 |
| SE-WIZ-TNC-01-ACCEPT-TERMS-AND-SUBMIT | Y | - | - | - | - | - | Y | - | - | - | - | Manual: TC_TNC_01 |
| SE-WIZ-TNC-02-SUBMIT-WITHOUT-TERMS-BLOCKED | - | Y | - | - | - | - | Y | - | - | - | - | Manual: TC_TNC_02 |
| SE-WIZ-TNC-03-TERMS-CONTENT-READABLE | Y | - | - | - | - | - | - | - | - | - | - | Manual: TC_TNC_03 |
| SE-WIZ-TNC-04-TERMS-ACCEPTANCE-KEPT | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_TNC_04 |
| SE-WIZ-UI-ADMIN-01-ACCOUNT-ADMIN-LABELS-MARKERS-AND-LIMITS | Y | - | Y | - | - | Y | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-UI-AS-01-SIGNATORY-LABELS-MARKERS-AND-LIMITS | Y | - | Y | - | - | Y | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-UI-BANK-01-BANK-ACCOUNT-LABELS-MARKERS-AND-LIMITS | Y | - | Y | - | - | Y | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-UI-BIZ-01-BUSINESS-INFO-LABELS-MARKERS-AND-LIMITS | Y | - | Y | - | - | Y | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| SE-WIZ-UI-SH-01-STAKEHOLDER-LABELS-MARKERS-AND-LIMITS | Y | - | Y | - | - | Y | - | - | Y | - | - | Live-UI review 2026-10-14 (no manual case) |
| BR-LIST-01-SAVED-REPORTS-TAB-LISTS-ALL-SAVED-REPORTS | Y | - | - | - | - | Y | Y | - | - | Y | - | Manual: TC_SAVEDLIST_01 |
| BR-LIST-02-REPORT-CARD-SHOWS-NAME-CHECKBOX-ACTIONS-AND-DATA | Y | - | - | Y | - | Y | - | - | Y | Y | - | Manual: TC_SAVEDLIST_02 |
| BR-LIST-03-REPORT-CARD-MATCHES-THE-SAVED-CONFIGURATION | Y | - | - | - | - | Y | Y | - | - | Y | Y | Manual: TC_SAVEDLIST_03 |
| BR-LIST-04-EMPTY-SAVED-REPORTS-SHOWS-EMPTY-STATE | - | Y | - | - | - | Y | Y | - | - | Y | - | Manual: TC_SAVEDLIST_04 |
| BR-LIST-05-MANY-SAVED-REPORTS-LOAD-WITHOUT-PERFORMANCE-ISSUES | Y | - | - | - | - | Y | Y | - | - | Y | - | Manual: TC_SAVEDLIST_05 |
| BR-LIST-06-CARD-CHECKBOX-TOGGLES-SELECTION | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_SAVEDLIST_06 |
| BR-ACT-01-DELETE-REPORT-REMOVES-IT-AFTER-CONFIRMATION | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_ACTION_01 |
| BR-ACT-02-DELETE-CAN-BE-CANCELLED | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_ACTION_02 |
| BR-ACT-03-DELETING-A-SCHEDULED-REPORT-REMOVES-IT-AND-ITS-SCHEDULE | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_ACTION_03 |
| BR-ACT-04-EXPAND-AND-COLLAPSE-SHOW-AND-HIDE-THE-PREVIEW | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_ACTION_04 |
| BR-ACT-05-PREVIEW-SHOWS-THE-SAME-DATA-AS-THE-INVOICE-MASTER | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_ACTION_05 |
| BR-ACT-06-PREVIEW-OF-A-REPORT-WITHOUT-DATA-SAYS-SO | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_ACTION_06 |
| BR-ACT-07-SEVERAL-CARDS-CAN-BE-OPEN-AT-THE-SAME-TIME | Y | - | - | Y | - | Y | - | - | - | Y | Y | Manual: TC_ACTION_07 |
| BR-BULK-01-SEVERAL-REPORTS-CAN-BE-SELECTED-AND-BULK-ACTION-BECOMES-AVAILABLE | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_BULK_01 |
| BR-BULK-02-BULK-ACTION-TOUCHES-ONLY-THE-SELECTED-REPORTS | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_BULK_02 |
| BR-BULK-03-BULK-ACTION-IS-DISABLED-WITHOUT-A-SELECTION | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_BULK_03 |
| BR-BULK-04-BULK-ACTION-ON-MANY-SELECTED-REPORTS-WORKS | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_BULK_04 |
| BR-SELALL-01-SELECT-ALL-SELECTS-EVERY-CARD-OF-ITS-PANEL | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_SELECTALL_01 |
| BR-SELALL-02-DESELECTING-SELECT-ALL-CLEARS-EVERY-CARD | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_SELECTALL_02 |
| BR-SELALL-03-SELECT-ALL-STAYS-INSIDE-ITS-OWN-PANEL | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_SELECTALL_03 |
| BR-SELALL-04-UNTICKING-ONE-CARD-UPDATES-SELECT-ALL | - | Y | - | Y | - | - | - | - | - | - | Y | Manual: TC_SELECTALL_04 |
| BR-POP-01-SCHEDULE-ICON-OPENS-THE-CREATE-SCHEDULE-REPORT-POPUP | Y | - | - | Y | - | - | - | - | Y | - | - | Manual: TC_SCHEDPOPUP_01 |
| BR-POP-02-SCHEDULE-IS-OFFERED-ONLY-ON-A-SAVED-REPORT-CARD | - | Y | - | Y | - | Y | Y | - | Y | Y | - | Manual: TC_SCHEDPOPUP_02 |
| BR-POP-03-AN-UNSAVED-REPORT-HAS-NO-SCHEDULE-OPTION | - | Y | - | Y | - | Y | Y | - | Y | Y | - | Manual: TC_SCHEDPOPUP_03 |
| BR-POP-04-POPUP-LABELS-ARE-CLEAR-AND-ALIGNED | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_SCHEDPOPUP_04 |
| BR-POP-05-POPUP-REOPENS-CLEAN-AFTER-CANCEL | - | Y | - | - | - | - | - | - | Y | - | - | Manual: TC_SCHEDPOPUP_05 |
| BR-FREQ-01-EACH-REPORT-FREQUENCY-CAN-BE-SCHEDULED | Y | - | - | Y | - | Y | - | - | - | Y | - | Manual: TC_SCHED_FREQ_01 |
| BR-FREQ-02-ONLY-ONE-FREQUENCY-IS-SELECTED-AT-A-TIME | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC_SCHED_FREQ_02 |
| BR-FREQ-03-A-FREQUENCY-IS-ALWAYS-SELECTED | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC_SCHED_FREQ_03 |
| BR-FREQ-04-ALL-THREE-FREQUENCY-OPTIONS-ARE-LISTED | Y | - | - | - | - | Y | - | - | - | Y | - | Manual: TC_SCHED_FREQ_04 |
| BR-TIME-01-A-VALID-SCHEDULE-TIME-IS-ACCEPTED | Y | - | - | Y | - | Y | - | - | - | Y | - | Manual: TC_SCHED_TIME_01 |
| BR-TIME-02-AN-UNSET-SCHEDULE-TIME-IS-REFUSED | - | Y | - | Y | - | Y | - | - | - | Y | Y | Manual: TC_SCHED_TIME_02 |
| BR-TIME-03-THE-TIME-BOX-ONLY-OFFERS-VALID-TIMES | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC_SCHED_TIME_03 |
| BR-NAME-01-A-VALID-REPORT-NAME-IS-ACCEPTED | Y | - | - | - | - | Y | - | - | - | Y | - | Manual: TC_SCHED_NAME_01 |
| BR-NAME-02-AN-EMPTY-REPORT-NAME-IS-REFUSED | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC_SCHED_NAME_02 |
| BR-NAME-03-A-VERY-LONG-REPORT-NAME-IS-LIMITED | - | Y | Y | - | - | Y | - | - | - | Y | Y | Manual: TC_SCHED_NAME_03 |
| BR-NAME-04-SCRIPT-IN-THE-REPORT-NAME-IS-NOT-STORED-OR-RUN | - | Y | - | - | - | Y | - | - | - | Y | Y | Manual: TC_SCHED_NAME_04 |
| BR-NAME-05-SPACES-AROUND-THE-REPORT-NAME-ARE-TRIMMED | - | Y | - | - | - | Y | - | - | - | Y | Y | Manual: TC_SCHED_NAME_05 |
| BR-NAME-06-THE-REPORT-NAME-SHOWS-IN-THE-SCHEDULED-LIST | Y | - | - | Y | - | Y | - | - | - | Y | Y | Manual: TC_SCHED_NAME_06 |
| BR-MSG-01-THE-MESSAGE-IS-SENT-WITH-THE-SCHEDULE | Y | - | - | Y | - | Y | - | - | - | Y | - | Manual: TC_SCHED_MSG_01 |
| BR-MSG-02-THE-MESSAGE-IS-OPTIONAL | Y | - | - | - | - | Y | - | - | - | Y | - | Manual: TC_SCHED_MSG_02 |
| BR-MSG-03-A-LONG-OR-SCRIPT-MESSAGE-IS-LIMITED-AND-CLEANED | - | Y | Y | - | - | Y | - | - | - | Y | Y | Manual: TC_SCHED_MSG_03 |
| BR-FMT-01-EACH-ATTACHMENT-FORMAT-CAN-BE-SCHEDULED | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_SCHED_FORMAT_01 |
| BR-FMT-02-ONLY-ONE-ATTACHMENT-FORMAT-IS-SELECTED-AT-A-TIME | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC_SCHED_FORMAT_02 |
| BR-FMT-03-AN-ATTACHMENT-FORMAT-IS-ALWAYS-SELECTED | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC_SCHED_FORMAT_03 |
| BR-FMT-04-ALL-THREE-ATTACHMENT-FORMATS-ARE-LISTED | Y | - | - | - | - | - | - | - | - | - | - | Manual: TC_SCHED_FORMAT_04 |
| BR-IM-01-INVOICE-MASTER-SHOWS-FILTERS-TABLE-COLUMN-MENU-SAVE-AND-PAGING | Y | - | - | - | - | Y | Y | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-02-TABLE-SHOWS-THE-19-INVOICE-COLUMNS-IN-ORDER | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-03-BUSINESS-SEARCH-NARROWS-THE-LIST | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-04-BUSINESS-SEARCH-IGNORES-UPPER-AND-LOWER-CASE | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-05-CLEARING-THE-SEARCH-RESTORES-THE-FULL-LIST | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-06-SEARCH-MATCHES-PART-OF-A-BUSINESS-NAME | Y | - | - | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-07-STATUS-FILTER-SHOWS-ONLY-THE-CHOSEN-STATUS | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-08-TWO-STATUSES-CAN-BE-CHOSEN-TOGETHER | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-09-CLEARING-THE-STATUS-FILTER-RESTORES-THE-LIST | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-10-STATUS-LIST-HAS-NO-DUPLICATE-OPTIONS | - | Y | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-11-CURRENCY-FILTER-OFFERS-AED-AND-KEEPS-AED-INVOICES | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-12-DATE-TYPE-DEFAULTS-TO-INVOICE-DATE | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-13-NEXT-AND-PREVIOUS-MOVE-ONE-PAGE | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-14-A-PAGE-NUMBER-OPENS-THAT-PAGE | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-15-FIRST-AND-LAST-BUTTONS-GO-TO-THE-ENDS | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-16-PAGING-BUTTONS-ARE-DISABLED-AT-THE-ENDS | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-17-PAGE-SIZE-OFFERS-10-20-50-AND-100 | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-18-CHOOSING-A-PAGE-SIZE-SHOWS-THAT-MANY-ROWS | - | Y | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-19-COLUMN-MENU-LISTS-ALL-19-COLUMNS-TICKED-WITH-RESET | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-20-UNTICKING-A-COLUMN-HIDES-IT-AND-TICKING-SHOWS-IT | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-21-RESET-RESTORES-EVERY-COLUMN | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-22-SEARCH-WITH-NO-MATCH-SHOWS-NO-INVOICES-FOUND | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-23-SCRIPT-IN-THE-SEARCH-IS-NOT-RUN | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-24-SQL-TEXT-IN-THE-SEARCH-FINDS-NOTHING-AND-DOES-NOT-BREAK-THE-PAGE | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-25-A-VERY-LONG-SEARCH-TEXT-IS-HANDLED | - | - | Y | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-26-ARABIC-AND-SPECIAL-CHARACTERS-IN-THE-SEARCH-ARE-HANDLED | - | - | Y | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-27-STATUS-FILTER-STAYS-WHEN-THE-SEARCH-IS-CLEARED | - | - | Y | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-E2E-01-FILTER-AND-TRIM-THEN-SAVE-SHOWS-THE-REPORT-IN-SAVED-REPORTS | Y | - | - | - | - | Y | Y | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-E2E-02-DASHBOARD-TO-INVOICE-MASTER-SAVED-REPORTS-AND-BACK | Y | - | - | - | - | Y | Y | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-IM-E2E-03-SAVE-SCHEDULE-AND-DELETE-A-REPORT-FROM-INVOICE-MASTER | Y | - | - | Y | - | Y | Y | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-UI-02-CLICKING-A-SAVED-REPORT-NAME-OPENS-NO-NEW-TAB | Y | - | - | - | - | Y | Y | - | Y | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-BTN-01-SCHEDULE-REPORT-SUCCEEDS-WITH-VALID-DATA | Y | - | - | Y | - | - | Y | - | - | Y | - | Manual: TC_SCHEDBTN_01 |
| BR-BTN-02-SCHEDULE-REPORT-IS-BLOCKED-WHEN-A-MANDATORY-FIELD-IS-EMPTY | - | Y | - | Y | - | - | Y | - | - | Y | - | Manual: TC_SCHEDBTN_02 |
| BR-BTN-03-CANCEL-CLOSES-THE-POPUP-WITHOUT-SCHEDULING | Y | - | - | Y | - | - | Y | - | Y | Y | - | Manual: TC_SCHEDBTN_03 |
| BR-BTN-04-DOUBLE-CLICK-ON-SCHEDULE-REPORT-CREATES-ONE-SCHEDULE | - | Y | - | Y | - | - | Y | - | - | Y | - | Manual: TC_SCHEDBTN_04 |
| BR-BTN-05-A-DROPPED-CONNECTION-LEAVES-NO-HALF-SCHEDULE-AND-RETRY-WORKS | - | Y | - | Y | - | - | Y | Y | - | Y | - | Manual: TC_SCHEDBTN_05 |
| BR-BTN-06-SUCCESS-MESSAGE-IS-CLEAR | Y | - | - | - | - | - | Y | - | - | Y | - | Manual: TC_SCHEDBTN_06 |
| BR-RULE-01-ONLY-SAVED-REPORTS-CAN-BE-SCHEDULED | - | Y | - | Y | - | Y | Y | - | - | Y | - | Manual: TC_BR_01 |
| BR-RULE-02-A-SCHEDULE-CANNOT-BE-STARTED-WITHOUT-A-REPORT | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_BR_02 |
| BR-RULE-03-EVERY-MANDATORY-SCHEDULE-FIELD-IS-ENFORCED | - | Y | - | Y | - | - | - | - | - | - | Y | Manual: TC_BR_03 |
| BR-E2E-02-NEW-SCHEDULE-APPEARS-IN-THE-SCHEDULED-PANEL | Y | - | - | Y | - | - | Y | - | - | - | - | Manual: TC_E2E_02 |
| BR-E2E-03-AN-EXISTING-SCHEDULE-CAN-BE-EDITED | Y | - | - | Y | - | - | Y | - | - | - | - | Manual: TC_E2E_03 |
| BR-E2E-04-DELETING-A-SCHEDULED-REPORT-IS-HANDLED-END-TO-END | - | Y | - | Y | - | - | Y | - | - | - | - | Manual: TC_E2E_04 |
| BR-TIME-04-SCHEDULE-TIME-STATES-ITS-TIMEZONE | - | Y | - | Y | - | Y | - | - | - | Y | Y | Manual: TC_SCHED_TIME_04 |
| BR-MAIL-01-SCHEDULED-REPORT-MAIL-ARRIVES-AT-THE-CONFIGURED-TIME | Y | - | - | Y | - | Y | Y | - | - | Y | - | Manual: TC_EMAIL_01 |
| BR-MAIL-02-MAIL-CONTAINS-NAME-DATE-MESSAGE-AND-ATTACHMENT | Y | - | - | - | - | Y | Y | - | - | Y | Y | Manual: TC_EMAIL_02 |
| BR-MAIL-03-MAIL-GOES-ONLY-TO-THE-BUYER-INBOX | - | Y | - | - | - | - | Y | - | - | - | - | Manual: TC_EMAIL_03 |
| BR-MAIL-04-MAIL-WITHOUT-A-MESSAGE-IS-STILL-SENT-AND-CLEAN | Y | - | - | - | - | - | Y | - | - | - | - | Manual: TC_EMAIL_04 |
| BR-MAIL-05-DAILY-SCHEDULE-KEEPS-SENDING-EVERY-DAY | Y | - | - | Y | - | - | Y | - | - | - | - | Manual: TC_EMAIL_05 |
| BR-MAIL-06-EDITING-A-SCHEDULE-CHANGES-FUTURE-MAILS | Y | - | - | Y | - | - | Y | - | - | - | - | Manual: TC_EMAIL_06 |
| BR-MAIL-07-A-FAILED-REPORT-GENERATION-IS-NOT-SILENT | - | Y | - | - | - | - | Y | - | - | - | - | Manual: TC_EMAIL_07 |
| BR-MAIL-08-DELETING-THE-REPORT-STOPS-ITS-MAIL | - | Y | - | - | - | - | Y | - | - | - | - | Manual: TC_ACTION_03 and TC_E2E_04 (e-mail side) |
| BR-FMTEXT-01-PDF-ATTACHMENT-IS-A-REAL-.PDF-FILE | Y | - | - | - | - | - | Y | - | - | - | - | Manual: TC_SCHED_FORMAT_EXT01 |
| BR-FMTEXT-02-XLSX-ATTACHMENT-IS-A-REAL-.XLSX-FILE | Y | - | - | - | - | - | Y | - | - | - | - | Manual: TC_SCHED_FORMAT_EXT02 |
| BR-FMTEXT-03-CSV-ATTACHMENT-IS-A-REAL-.CSV-FILE | Y | - | - | - | - | - | Y | - | - | - | - | Manual: TC_SCHED_FORMAT_EXT03 |
| BR-RULE-04-REPORT-IS-NOT-GENERATED-BEFORE-THE-CONFIGURED-TIME | - | Y | - | - | - | Y | Y | - | - | Y | - | Manual: TC_BR_04 |
| BR-RULE-05-EACH-MAIL-HAS-EXACTLY-THE-CHOSEN-FORMAT | - | Y | - | Y | - | - | Y | - | - | - | - | Manual: TC_BR_05 |
| BR-RULE-06-SCHEDULE-KEEPS-RUNNING-UNTIL-CHANGED-OR-DELETED | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC_BR_06 |
| BR-E2E-01-FULL-FLOW-DASHBOARD-TO-MAIL | Y | - | - | - | - | - | Y | - | - | - | - | Manual: TC_E2E_01 |
| BR-BULK-05-BULK-DELETE-ASKS-FOR-CONFIRMATION-AND-CAN-BE-CANCELLED | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_BULK_05 |
| BR-LIST-07-REPORT-NAME-WITH-MARKUP-IS-SHOWN-AS-PLAIN-TEXT | - | - | Y | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-ACT-08-UNSCHEDULE-MOVES-THE-REPORT-BACK-TO-SAVED | Y | - | - | Y | - | Y | Y | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-ACT-09-UNSCHEDULE-ASKS-FOR-CONFIRMATION | - | Y | - | Y | - | - | - | - | - | - | Y | Live-UI review 2026-10-16 (no manual case) |
| BR-ACT-10-REFRESH-RELOADS-THE-REPORT-DATA | Y | - | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-ACT-11-ADJUST-PANEL-CHANGES-THE-PANEL-HEIGHT-AND-BACK | Y | - | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-BULK-06-BULK-UNSCHEDULE-NAMES-THE-COUNT-AND-ASKS-FOR-CONFIRMATION | - | Y | - | Y | - | Y | - | - | - | Y | Y | Live-UI review 2026-10-16 (no manual case) |
| BR-BULK-07-BULK-SCHEDULE-SCHEDULES-ALL-SELECTED-REPORTS-TOGETHER | Y | - | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-SAVE-01-SAVE-REPORT-NEEDS-A-NAME | - | Y | - | - | - | Y | Y | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-SAVE-02-SAVE-REPORT-NAME-IS-LIMITED-TO-50-CHARACTERS | - | - | Y | Y | - | Y | Y | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-SAVE-03-SAVE-REPORT-CLOSES-WITHOUT-SAVING | - | Y | - | - | - | Y | Y | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-NAME-07-A-REPORT-NAME-OF-SPACES-ONLY-IS-REFUSED | - | Y | - | - | - | Y | - | - | - | Y | Y | Live-UI review 2026-10-16 (no manual case) |
| BR-NAME-08-SPECIAL-CHARACTERS-AND-ARABIC-IN-THE-REPORT-NAME-ARE-ACCEPTED | - | - | Y | Y | - | Y | - | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-TIME-05-MIDNIGHT-NOON-AND-LAST-MINUTE-ARE-SENT-CORRECTLY | - | - | Y | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-FREQ-05-WEEKLY-AND-MONTHLY-ASK-WHICH-DAY | Y | - | - | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-POP-06-THE-X-AND-CANCEL-CLOSE-THE-SCHEDULE-POPUP | Y | - | - | Y | - | - | - | - | Y | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-GUARD-01-SIGNED-OUT-VISIT-GOES-TO-LOGIN | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-API-01-A-FAILING-REPORT-LIST-SHOWS-AN-ERROR-NOT-AN-EMPTY-LIST | - | Y | - | - | - | - | - | Y | - | Y | Y | Live-UI review 2026-10-16 (no manual case) |
| BR-API-02-A-SCHEDULE-REQUEST-ERROR-IS-SHOWN-AND-CREATES-NOTHING | - | Y | - | Y | - | - | - | Y | - | Y | Y | Live-UI review 2026-10-16 (no manual case) |
| BR-RESP-01-REPORTS-PAGE-FITS-A-PHONE-SCREEN | - | - | Y | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-16 (no manual case) |
| BR-UI-01-SAVED-REPORTS-TAB-LABELS-AND-ICONS | Y | - | - | - | - | Y | Y | - | Y | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-SAVE-04-A-REPORT-SAVED-FROM-THE-UNTOUCHED-VIEW-HAS-DATA | Y | - | - | - | - | Y | Y | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-SAVE-05-SAVING-WHILE-THE-TABLE-IS-STILL-LOADING-IS-HANDLED | - | Y | - | - | - | Y | Y | - | - | Y | Y | Live-UI review 2026-10-16 (no manual case) |
| BR-FREQ-06-WEEKLY-SCHEDULE-SENDS-THE-CHOSEN-DAY | Y | - | - | Y | - | Y | - | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-FREQ-07-MONTHLY-SCHEDULE-SENDS-THE-CHOSEN-MONTH-AND-DAY | Y | - | - | Y | - | Y | - | - | - | Y | - | Live-UI review 2026-10-16 (no manual case) |
| BR-FREQ-08-AN-IMPOSSIBLE-MONTHLY-DATE-IS-REFUSED | - | Y | Y | - | - | Y | - | - | - | Y | Y | Live-UI review 2026-10-16 (no manual case) |
| AS-TILE-01-SUPPLIERS-PAGE-LOADS-WITH-FOUR-SUMMARY-TILES | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC-FUNC-001 |
| AS-TILE-02-TOTAL-SUPPLIERS-MATCHES-THE-GRID-ROWS | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC-FUNC-002 |
| AS-TILE-03-HEALTHY-SUPPLIERS-COUNTS-GOOD-ONLY | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC-FUNC-003 |
| AS-TILE-04-NEED-ATTENTION-AND-CRITICAL-MATCH-THE-BADGES | Y | - | - | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-TILE-05-SUPPLIERS-WITH-NO-DATA-ARE-ONLY-IN-THE-TOTAL | - | - | Y | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-SEARCH-01-SEARCH-FILTERS-THE-GRID-BY-NAME | Y | - | - | - | - | - | - | - | - | - | - | Manual: TC-FUNC-004 |
| AS-SEARCH-02-SEARCH-WITH-NO-MATCH-SHOWS-NO-ROWS | - | Y | - | - | - | - | - | - | - | - | - | Manual: TC-FUNC-005 |
| AS-SEARCH-03-SEARCH-IGNORES-UPPER-AND-LOWER-CASE | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-SEARCH-04-CLEARING-THE-SEARCH-RESTORES-ALL-SUPPLIERS | Y | - | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-SEARCH-05-NO-MATCH-MESSAGE-IS-NOT-MISLEADING | - | Y | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| AS-SEARCH-06-SCRIPT-AND-SQL-TEXT-IN-THE-SEARCH-IS-HARMLESS | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-CRIT-01-STATUS-CRITERIA-LINK-OPENS-THE-HEALTH-CRITERIA-POPUP | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC-FUNC-006 |
| AS-CRIT-02-POPUP-SHOWS-THE-GOOD-AVERAGE-POOR-THRESHOLDS | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC-FUNC-007 |
| AS-GRID-01-ROW-ARROW-EXPANDS-THE-THREE-PANELS | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC-FUNC-008 |
| AS-GRID-02-ROW-ARROW-AGAIN-COLLAPSES-THE-PANEL | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC-FUNC-009 |
| AS-GRID-03-SUPPLIER-WITHOUT-INVOICES-SHOWS-NO-DATA | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC-FUNC-010 |
| AS-GRID-04-BUYERS-OWN-ENTITY-IS-NOT-IN-ITS-SUPPLIER-GRID | - | Y | - | Y | - | - | - | - | - | - | Y | Manual: TC-FUNC-021 |
| AS-GRID-05-ACTION-ICONS-OPEN-THE-RIGHT-SCREEN | Y | - | - | Y | - | - | - | - | - | - | Y | Manual: TC-FUNC-022 |
| AS-GRID-06-GRID-HAS-THE-DOCUMENTED-COLUMNS | Y | - | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-GRID-07-PAID-PERCENT-MATCHES-PAID-OVER-INVOICES | Y | - | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-GRID-08-OPEN-ROW-SHOWS-THE-DETAIL-FIGURES | Y | - | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-GRID-09-DELETE-ICON-ONLY-FOR-SUPPLIERS-WITHOUT-INVOICES | - | Y | - | Y | - | - | Y | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-DET-01-VIEW-DETAILS-OPENS-THE-SUPPLIER-DETAIL-PAGE | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC-FUNC-011 |
| AS-DET-02-INVOICE-GRID-HAS-THE-SEVEN-COLUMNS-WITH-DATA | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC-FUNC-012 |
| AS-DET-03-INVOICE-FILTER-FINDS-THE-INVOICE | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC-FUNC-013 |
| AS-DET-04-INVOICE-PAGING-SHOWS-THE-NEXT-INVOICES-WITHOUT-DUPLICATES | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC-FUNC-014 |
| AS-DET-05-PROFILE-SHOWS-THE-SUPPLIER-DETAILS-READ-ONLY | Y | - | - | Y | - | - | - | - | - | - | - | Manual: TC-FUNC-015 |
| AS-DET-06-LICENCE-AND-TRN-ARE-MASKED-ON-THE-PROFILE | Y | - | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-DET-07-INVOICES-COUNT-TILE-MATCHES-THE-GRID-TOTAL | Y | - | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-DET-08-INVOICE-PAGE-SIZE-SHOWS-THAT-MANY-ROWS | Y | - | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-DET-09-INVOICE-FILTER-WITH-NO-MATCH-SAYS-NO-DATA | - | Y | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-DET-10-FILTER-UPDATES-THE-SHOWING-TOTAL | - | Y | - | Y | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| AS-EDIT-01-EDIT-FORM-OPENS-PREFILLED-WITH-THE-SUPPLIER-DATA | Y | - | - | - | - | Y | - | - | - | Y | Y | Manual: TC-FUNC-016 |
| AS-EDIT-02-SAVING-THE-EDIT-FORM-PERSISTS-THE-CHANGE | Y | - | - | - | - | Y | - | - | - | Y | Y | Manual: TC-FUNC-017 |
| AS-EDIT-03-CLEARED-BUSINESS-NAME-BLOCKS-THE-SAVE | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-011 |
| AS-EDIT-04-EMPTY-MOBILE-NUMBER-BLOCKS-THE-SAVE | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-012 |
| AS-EDIT-05-VALID-COUNTRY-CODE-AND-MOBILE-ARE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-013 |
| AS-EDIT-06-NON-NUMERIC-AGREED-PAYDAYS-IS-REFUSED | - | Y | - | - | - | Y | - | - | - | Y | Y | Manual: TC-VAL-014 |
| AS-EDIT-07-NUMERIC-AGREED-PAYDAYS-IS-ACCEPTED | Y | - | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-015 |
| AS-EDIT-08-EMPTY-ADDRESS-LINE-1-BLOCKS-THE-SAVE | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-016 |
| AS-EDIT-09-EMPTY-CITY-BLOCKS-THE-SAVE | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-017 |
| AS-EDIT-10-EDIT-FORM-DOES-NOT-CALL-A-SUPPLIER-A-BUYER | - | Y | - | - | - | Y | - | - | - | Y | Y | Live-UI review 2026-10-21 (no manual case) |
| AS-EDIT-11-MOBILE-NUMBER-TAKES-DIGITS-ONLY-AND-NINE-AT-MOST | - | - | Y | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-21 (no manual case) |
| AS-EDIT-12-COUNTRY-CODE-LIST-OFFERS-971-AND-THE-GULF-CODES | Y | - | - | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-21 (no manual case) |
| AS-EDIT-13-INVALID-EMAIL-IS-REFUSED | - | Y | - | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-21 (no manual case) |
| AS-EDIT-14-EMPTY-FORM-LISTS-EVERY-REQUIRED-FIELD | - | Y | - | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-21 (no manual case) |
| AS-ADD-01-ADD-SUPPLIER-BUTTON-OPENS-THE-ADD-NEW-SUPPLIER-POPUP | Y | - | - | - | - | Y | - | - | - | Y | - | Manual: TC-FUNC-018 |
| AS-ADD-02-VALID-SUPPLIER-IS-CREATED-AND-APPEARS-IN-THE-GRID | Y | - | - | - | - | Y | Y | Y | - | Y | - | Manual: TC-FUNC-019 |
| AS-ADD-03-CLOSING-THE-POPUP-CREATES-NOTHING | - | Y | - | - | - | Y | - | Y | - | Y | - | Manual: TC-FUNC-020 |
| AS-ADD-04-POPUP-FIELDS-HAVE-MARKERS-AND-LIMITS | Y | - | - | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-21 (no manual case) |
| AS-ADD-05-SIDE-MENU-ADD-SUPPLIER-OPENS-THE-SAME-POPUP | Y | - | - | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-21 (no manual case) |
| AS-ADD-06-EMPTY-SUBMIT-LISTS-EVERY-MANDATORY-FIELD | - | Y | - | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-21 (no manual case) |
| AS-ADD-07-LICENCE-OR-TRN-OF-AN-EXISTING-SUPPLIER-IS-REFUSED | - | Y | - | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-21 (no manual case) |
| AS-VAL-01-EMPTY-BUSINESS-NAME-IS-REFUSED | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-001 |
| AS-VAL-03-EMPTY-COMMERCIAL-LICENSE-IS-REFUSED | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-003 |
| AS-VAL-04-EMPTY-TRN-NUMBER-IS-REFUSED | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-004 |
| AS-VAL-05-EMPTY-UNIQUE-ID-IS-REFUSED | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-005 |
| AS-VAL-06-EMPTY-EMAIL-IS-REFUSED | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-006 |
| AS-VAL-02-VALID-BUSINESS-NAME-IS-ACCEPTED | Y | - | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-002 |
| AS-VAL-08-VALID-EMAIL-IS-ACCEPTED | Y | - | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-008 |
| AS-VAL-10-VALID-COUNTRY-IS-ACCEPTED | Y | - | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-010 |
| AS-VAL-07-INVALID-EMAIL-FORMAT-IS-REFUSED | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-007 |
| AS-VAL-09-UNRECOGNISED-COUNTRY-IS-REFUSED | - | Y | - | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-009 |
| AS-VAL-11-OVER-LONG-VALUES-ARE-CUT-IN-THE-BOXES | - | - | Y | - | - | Y | - | - | - | Y | - | Manual: TC-VAL-020 |
| AS-VAL-12-DUPLICATE-UNIQUE-ID-IS-REFUSED | - | Y | - | - | - | Y | - | - | - | Y | Y | Manual: TC-VAL-018 |
| AS-VAL-13-SPECIAL-CHARACTERS-IN-BUSINESS-NAME-ARE-REFUSED-OR-CLEANED | - | Y | - | - | - | Y | - | - | - | Y | Y | Manual: TC-VAL-019 |
| AS-DEL-01-DELETE-ICON-ASKS-FOR-CONFIRMATION-WITH-THE-NAME | Y | - | - | Y | - | - | Y | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-DEL-02-CANCEL-KEEPS-THE-SUPPLIER | - | Y | - | Y | - | - | Y | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-DEL-03-CONFIRMED-DELETE-REMOVES-THE-SUPPLIER | - | Y | - | Y | - | - | Y | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| AS-GUARD-01-SIGNED-OUT-VISIT-GOES-TO-LOGIN | - | Y | - | - | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-E2E-01-DASHBOARD-TO-SUPPLIER-PROFILE-AND-INVOICES | Y | - | - | - | - | - | Y | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-E2E-02-DASHBOARD-TO-ADD-SUPPLIER-POPUP-AND-BACK | Y | - | - | - | - | - | Y | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-E2E-03-EXPAND-OPEN-DETAIL-PAGE-INVOICES-AND-RETURN | Y | - | - | - | - | - | Y | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-HDR-01-CURRENCY-MENU-OFFERS-AED-ONLY | Y | - | - | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-SEARCH-07-ARABIC-SYMBOL-SPACE-AND-LONG-SEARCHES-DO-NOT-BREAK-THE-PAGE | - | - | Y | - | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-CRIT-03-CRITERIA-POPUP-CLOSES | Y | - | - | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-GRID-10-ROW-FIGURES-ARE-CONSISTENT | Y | - | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-GRID-11-OPEN-ROW-FIGURES-MATCH-THE-ROW | Y | - | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-DET-11-SUPPLIER-WITHOUT-INVOICES-SHOWS-ZERO-TILES-AND-AN-EMPTY-MESSAGE | - | - | Y | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-DET-12-EMPTY-INVOICE-LIST-SAYS-SHOWING-0-TO-0 | - | Y | - | Y | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| AS-DET-13-MISSING-CITY-SHOWS-A-DASH-ON-THE-PROFILE | - | - | Y | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-DET-14-INVOICE-DATES-AND-OVERDUE-DAYS-ARE-VALID | Y | - | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-DET-15-PAYMENT-STATUS-IS-WRITTEN-IN-WORDS | - | Y | - | Y | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| AS-DET-16-INVOICE-HEADER-CLICK-SORTS-THE-GRID | Y | - | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-DET-17-BROWSER-BACK-RETURNS-TO-THE-SUPPLIER-LIST | Y | - | - | Y | - | - | - | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-EDIT-15-CLOSE-X-LEAVES-THE-EDIT-FORM-WITHOUT-SAVING | - | Y | - | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-21 (no manual case) |
| AS-ADD-08-POPUP-REOPENS-EMPTY-AFTER-CLOSING | Y | - | - | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-21 (no manual case) |
| AS-ADD-09-ENTER-KEY-SUBMITS-THE-POPUP | Y | - | - | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-21 (no manual case) |
| AS-ADD-10-DOUBLE-CLICK-SENDS-ONE-CREATE-REQUEST | - | Y | - | - | - | Y | - | Y | - | Y | Y | Live-UI review 2026-10-21 (no manual case) |
| AS-ADD-11-SPACES-ONLY-NAME-OR-UNIQUE-ID-ARE-REFUSED | - | Y | Y | - | - | Y | - | - | - | Y | - | Live-UI review 2026-10-21 (no manual case) |
| AS-ADD-12-SPACES-AROUND-EMAIL-AND-COUNTRY-ARE-TRIMMED | - | Y | Y | - | - | Y | - | - | - | Y | Y | Live-UI review 2026-10-21 (no manual case) |
| AS-ADD-13-UNIQUE-ID-HAS-A-LENGTH-LIMIT | - | Y | - | - | - | Y | - | - | - | Y | Y | Live-UI review 2026-10-21 (no manual case) |
| AS-ADD-14-CREATE-FAILURE-SHOWS-THE-SERVER-MESSAGE-AND-CREATES-NOTHING | - | Y | - | - | - | Y | - | Y | - | Y | - | Live-UI review 2026-10-21 (no manual case) |
| AS-API-01-FAILING-SUPPLIER-LIST-SHOWS-AN-ERROR | - | Y | - | - | - | - | - | Y | - | Y | Y | Live-UI review 2026-10-21 (no manual case) |
| AS-API-02-FAILING-INVOICE-LIST-SHOWS-AN-ERROR | - | Y | - | - | - | - | - | Y | - | Y | Y | Live-UI review 2026-10-21 (no manual case) |
| AS-RESP-01-SUPPLIERS-PAGE-FITS-A-PHONE-SCREEN | - | - | Y | - | - | - | - | - | Y | - | - | Live-UI review 2026-10-21 (no manual case) |
| AS-E2E-04-SEARCH-OPEN-ROW-VIEW-DETAILS-AND-RETURN | Y | - | - | - | - | - | Y | - | - | - | - | Live-UI review 2026-10-21 (no manual case) |
| BHS-E2E-CHECK-TICKET-STATUS | Y | - | - | Y | - | - | - | - | - | - | Y | Manual: TC_E2E_04 |
| BHS-E2E-FIND-ANSWER-VIA-FAQ | Y | - | - | Y | - | - | - | - | - | - | Y | Manual: TC_E2E_01 |
| BHS-E2E-RAISE-THEN-VERIFY-IN-QUERY-STATUS | Y | - | - | Y | - | Y | Y | - | - | - | Y | Manual: TC_E2E_05 |
| BHS-E2E-RAISE-TICKET-FULL-FLOW | Y | - | - | Y | - | Y | Y | - | - | - | Y | Manual: TC_E2E_03 |
| BHS-E2E-REVIEW-LEGAL-TERMS | Y | - | - | Y | - | - | - | - | - | - | Y | Manual: TC_E2E_02 |
| BHS-FAQ-ACCORDION-SINGLE-OPEN | Y | - | Y | Y | - | - | - | - | Y | - | - | Manual: TC_FAQ_05 |
| BHS-FAQ-ALL-THREE-QA-PAIRS-DISPLAY | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_FAQ_03 |
| BHS-FAQ-ANSWERS-ARE-WRITTEN-FOR-BUYERS | Y | - | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| BHS-FAQ-COLLAPSE-OPEN-QUESTION | Y | - | - | Y | - | - | - | - | Y | - | - | Manual: TC_FAQ_04 |
| BHS-FAQ-EMPTY-STATE-MESSAGE | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_FAQ_07 |
| BHS-FAQ-EXPAND-SHOWS-CORRECT-ANSWER | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_FAQ_02 |
| BHS-FAQ-OTHER-QUESTIONS-STAY-VISIBLE | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_FAQ_06 |
| BHS-FAQ-TAB-SHOWS-ACCORDION-LIST | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_FAQ_01 |
| BHS-NAV-OTHER-MENUS-UNAFFECTED | Y | - | - | Y | - | - | - | - | - | - | Y | Regression: other menus after using Help |
| BHS-NAV-REFRESH-AND-BACK-ON-HELP | - | - | - | Y | - | - | - | - | - | - | Y | Refresh, Back and Forward |
| BHS-NAV-SIGNIN-TO-HELP-FLOW | Y | - | - | Y | Y | - | Y | - | - | - | Y | Flow from the brief: Sign In > OTP > entity > Dashboard > Help |
| BHS-QS-DATES-AND-STATUSES-VALID | - | - | Y | - | - | Y | - | - | - | - | - | Extra (beyond the manual list): data quality of dates and statuses |
| BHS-QS-DOWNLOAD-ACTION | Y | - | - | - | - | - | Y | - | - | - | - | Manual: TC_QSTATUS_05 (live Action is a Download icon, not View) |
| BHS-QS-DOWNLOAD-FILENAME-MATCHES-ATTACHMENT | - | Y | - | - | - | Y | Y | - | - | - | - | New |
| BHS-QS-EMPTY-STATE-NO-TICKETS | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_QSTATUS_06 |
| BHS-QS-GRID-COLUMNS-AND-ROWS | Y | - | - | - | - | Y | - | - | Y | - | - | Manual: TC_QSTATUS_01 |
| BHS-QS-NEW-TICKET-ACTIVE-WITH-TODAYS-DATE | Y | - | - | Y | - | Y | - | - | - | - | - | Manual: TC_QSTATUS_03 |
| BHS-QS-OTHER-ENTITY-TICKETS-NOT-VISIBLE | - | Y | - | - | Y | Y | - | - | - | - | - | Manual: TC_QSTATUS_02 |
| BHS-QS-QUERY-TYPE-COLUMN-SHOWS-TYPE | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_QSTATUS_07 (N/A question) |
| BHS-QS-REMARKS-AND-EXPECTED-DATE-DEFAULT | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_QSTATUS_04 |
| BHS-QS-TICKET-NUMBERS-UNIQUE-AND-INCREASING | - | - | Y | - | - | Y | - | - | - | - | - | Manual: TC_QSTATUS_08 |
| BHS-RQ-ATTACHMENT-REQUIRED | - | Y | - | Y | - | - | - | - | - | Y | - | Manual: TC_UPLOAD_03 (corrected 2026-10-13: the attachment is mandatory) |
| BHS-RQ-AUTOFILLED-SUBJECT-STAYS-EDITABLE | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_RQFLOW_03 |
| BHS-RQ-BOTH-COUNTERS-INDEPENDENT-LIVE | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_NOTIF_03 |
| BHS-RQ-CONFIRMATION-MESSAGE-FORMAT | Y | - | - | - | - | Y | - | - | Y | - | - | Manual: TC_NOTIF_02 |
| BHS-RQ-DOUBLE-CLICK-SEND | - | - | Y | Y | - | - | Y | - | - | Y | - | Duplicate submission |
| BHS-RQ-FORM-RESETS-AFTER-SUBMIT | - | - | - | Y | - | - | - | - | Y | Y | - | Manual: TC_RQFLOW_06 |
| BHS-RQ-NETWORK-FAILURE-ON-SEND | - | Y | - | - | - | - | - | Y | - | Y | - | Failed submission: network |
| BHS-RQ-NEW-TICKET-APPEARS-IN-QUERY-STATUS | Y | - | - | Y | - | - | Y | - | - | - | Y | Manual: TC_RQFLOW_05 |
| BHS-RQ-ONLY-ONE-QUERY-TYPE-ACTIVE | - | Y | - | Y | - | - | - | - | - | - | - | Manual: TC_QTYPE_03 |
| BHS-RQ-QUERY-250-CHARACTER-LIMIT | - | Y | Y | - | - | Y | - | - | - | - | - | Manual: TC_QUERY_02 |
| BHS-RQ-QUERY-COUNTER-LIVE | Y | - | - | - | - | Y | - | - | Y | - | - | Manual: TC_QUERY_01 |
| BHS-RQ-QUERY-INJECTION-SAFE | - | Y | Y | - | - | - | - | - | - | Y | - | Manual: TC_QUERY_04 |
| BHS-RQ-QUERY-LEADING-TRAILING-SPACES-TRIMMED | - | - | Y | - | - | Y | - | - | - | Y | - | Manual: TC_QUERY_05 |
| BHS-RQ-QUERY-MANDATORY | - | Y | - | Y | - | - | - | - | - | Y | - | Manual: TC_QUERY_03 |
| BHS-RQ-QUERY-TYPE-ALWAYS-SELECTED | - | Y | - | Y | - | - | - | - | Y | - | - | Manual: TC_QTYPE_02 (expects "Query Type is required"; live: cannot be left empty) |
| BHS-RQ-QUERY-TYPE-OPTIONS | Y | - | - | - | - | Y | - | - | Y | - | - | Manual: TC_QTYPE_01 (live app splits types into Business and Technical) |
| BHS-RQ-REFRESH-AND-TAB-SWITCH-STATE | - | - | - | Y | - | - | - | Y | - | - | Y | Refresh and tab switching mid-draft |
| BHS-RQ-SERVER-ERROR-ON-SEND | - | Y | - | - | - | - | - | Y | - | Y | - | Failed submission: server error |
| BHS-RQ-SUBJECT-50-CHARACTER-LIMIT | - | Y | Y | - | - | Y | - | - | - | - | - | Manual: TC_SUBJECT_02 |
| BHS-RQ-SUBJECT-COUNTER-LIVE | Y | - | - | - | - | Y | - | - | Y | - | - | Manual: TC_SUBJECT_01 |
| BHS-RQ-SUBJECT-INJECTION-SAFE | - | Y | Y | - | - | - | - | - | - | Y | - | Manual: TC_SUBJECT_04 |
| BHS-RQ-SUBJECT-MANDATORY | - | Y | - | Y | - | - | - | - | - | Y | - | Manual: TC_SUBJECT_03 |
| BHS-RQ-TYPE-AUTOFILLS-SUBJECT | Y | - | - | - | - | Y | - | - | - | - | - | Manual: TC_RQFLOW_02 |
| BHS-RQ-UPLOAD-ACCEPTED-FORMATS | Y | - | - | - | - | Y | - | - | Y | Y | - | Extra (beyond the manual list): all accepted formats incl. JPEG |
| BHS-RQ-UPLOAD-ALWAYS-SHOWS-SCANNING-STATE | Y | - | - | - | - | - | - | - | Y | - | Y | Manual: TC_NOTIF_01 |
| BHS-RQ-UPLOAD-CLEAN-FILE-SCAN-THEN-ATTACH | Y | - | - | - | - | - | - | - | Y | Y | - | Manual: TC_UPLOAD_01 |
| BHS-RQ-UPLOAD-CORRUPT-FILE-REJECTED | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_UPLOAD_07 |
| BHS-RQ-UPLOAD-DOC-DOCX-HINT-MISMATCH | - | Y | - | - | - | Y | - | - | Y | - | - | New (found while checking TC_UPLOAD_05) |
| BHS-RQ-UPLOAD-EMPTY-FILE | - | Y | Y | - | - | - | - | - | - | - | - | Boundary: zero bytes |
| BHS-RQ-UPLOAD-EXACTLY-1MB-REJECTED | - | Y | Y | - | - | Y | - | - | - | - | - | Owner decision 2026-10-09 (limit is "less than 1 MB") |
| BHS-RQ-UPLOAD-MALWARE-EICAR-REJECTED | - | Y | - | - | - | - | - | Y | - | Y | - | Manual: TC_UPLOAD_04 |
| BHS-RQ-UPLOAD-REJECTED-FORMATS | - | Y | - | - | - | Y | - | - | Y | - | - | Manual: TC_UPLOAD_05 |
| BHS-RQ-UPLOAD-REMOVE-ATTACHED-FILE | Y | - | - | Y | - | - | - | - | Y | - | - | Manual: TC_UPLOAD_02 |
| BHS-RQ-UPLOAD-REPLACE-ATTACHED-FILE | Y | - | - | Y | - | - | - | - | - | Y | - | Manual: TC_UPLOAD_08 |
| BHS-RQ-UPLOAD-SIZE-BOUNDARY | - | Y | Y | - | - | Y | - | - | - | - | - | Manual: TC_UPLOAD_06 (1 MB confirmed on the live hint) |
| BHS-RQ-VALID-FORM-RAISES-TICKET | Y | - | - | Y | - | Y | Y | - | - | Y | - | Manual: TC_RQFLOW_04 |
| BHS-RQ-WHITESPACE-ONLY-INPUT | - | Y | Y | - | - | - | - | - | - | Y | - | Manual: TC_QUERY_05 |
| BHS-SESSION-EXPIRED-MID-SESSION | - | Y | - | Y | - | - | - | Y | - | - | - | Session ending while Help is open (stands in for the 30-minute timeout) |
| BHS-SESSION-LOGOUT-THEN-BACK | - | Y | - | Y | Y | - | - | - | - | - | - | Logout and Back |
| BHS-SESSION-ROUTE-GUARD-SIGNED-OUT | - | Y | - | Y | Y | - | - | - | - | - | - | Route guard |
| BHS-SUPPORT-TABS-AND-DEFAULT-VIEW | Y | - | - | Y | - | - | - | - | Y | - | - | Manual: TC_RQFLOW_01 |
| BHS-TNC-LONG-TEXT-SCROLLS-WITHOUT-LAYOUT-BREAK | - | - | - | - | - | - | - | - | Y | - | Y | Manual: TC_TNC_05 |
| BHS-TNC-NO-PLACEHOLDER-TEXT | - | Y | - | - | - | Y | - | - | - | - | - | Manual: TC_TNC_04 |
| BHS-TNC-SECTIONS-READ-ONLY | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_TNC_03 |
| BHS-TNC-SHOWS-PRIVACY-POLICY-SECTION | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_TNC_02 |
| BHS-TNC-SHOWS-TERMS-SECTION | Y | - | - | - | - | - | - | - | Y | - | - | Manual: TC_TNC_01 |
| BHS-FAQ-QUESTION-OPENS-WITH-THE-ENTER-KEY | Y | - | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| BHS-HDR-CURRENCY-MENU-OFFERS-AED-ONLY | Y | - | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| BHS-QS-FAILING-TICKET-LIST-SHOWS-AN-ERROR | Y | - | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| BHS-RESP-HELP-AND-RAISE-QUERY-FIT-A-PHONE-SCREEN | Y | - | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| BHS-RQ-ACCENTS-ARABIC-AND-EMOJI-ARE-ACCEPTED-AND-COUNTED | Y | - | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| BHS-RQ-LINE-BREAKS-IN-THE-QUERY-ARE-KEPT | Y | - | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| BHS-RQ-LONG-FILE-NAME-IS-ACCEPTED-OR-EXPLAINED | Y | - | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| BHS-RQ-RAISE-QUERY-OPENS-EMPTY-WITH-SEND-DISABLED | Y | - | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| BHS-RQ-SWITCHING-CATEGORY-KEEPS-THE-QUERY-AND-RESETS-TYPE-AND-SUBJECT | Y | - | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| BHS-RQ-TECHNICAL-TYPES-FILL-THEIR-OWN-SUBJECT | Y | - | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| BHS-TNC-TERMS-COME-BEFORE-THE-PRIVACY-POLICY | Y | - | - | - | - | - | - | - | - | - | Y | Live-UI review 2026-10-21 (no manual case) |
| BE-ADDENT-A11Y-01-POPUP-IS-A-MODAL-DIALOG | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-ADDR-01-VALID-ADDRESS-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-ADDR-02-EMPTY-ADDRESS-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-ADDR-03-ADDRESS-100-CHARACTER-LIMIT | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-ADDR-04-LEADING-SPACES-BLOCKED-IN-ADDRESS | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-ADDR-05-WHITESPACE-ONLY-ADDRESS-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-CANCEL-01-CLOSE-CREATES-NO-ENTITY | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-CITY-01-VALID-CITY-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-CITY-02-EMPTY-CITY-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-CITY-03-CITY-100-CHARACTER-LIMIT | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-CITY-04-LEADING-SPACES-BLOCKED-IN-CITY | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-CITY-05-WHITESPACE-ONLY-CITY-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-CITY-06-CITY-KEPT-AS-TYPED-IN-WIZARD | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-CLOSE-02-CLICK-OUTSIDE-KEEPS-POPUP-OPEN | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-CLOSE-03-REOPEN-AFTER-CLOSE-IS-CONSISTENT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-CUR-01-VALID-CURRENCY-SELECTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-CUR-02-CURRENCY-ALWAYS-SELECTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-DUP-01-DUPLICATE-BUSINESS-NAME-HANDLED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-ERR-01-MESSAGE-DISAPPEARS-WHEN-FIELD-IS-CORRECTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-INJ-01-SCRIPT-IN-BUSINESS-NAME-INERT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-INJ-02-SCRIPT-IN-ADDRESS-AND-CITY-INERT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-INJ-03-SQL-STRING-IN-ALL-FIELDS-INERT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-KEY-01-TAB-ORDER-FOLLOWS-FIELD-ORDER | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-KEY-02-ENTER-ON-INCOMPLETE-FORM-DOES-NOT-SUBMIT | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-NAME-01-VALID-BUSINESS-NAME-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-NAME-02-EMPTY-BUSINESS-NAME-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-NAME-03-BUSINESS-NAME-100-CHARACTER-LIMIT | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-NAME-04-LEADING-SPACES-BLOCKED-IN-BUSINESS-NAME | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-NAME-06-BUSINESS-NAME-MINIMUM-LENGTH | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-NAME-07-SHORT-NAME-MESSAGE-EXPLAINS-MINIMUM-LENGTH | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-NAME-08-NUMBERS-OR-SYMBOLS-ONLY-NAME-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-NAME-09-TRAILING-SPACE-TRIMMED-IN-WIZARD | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-OPEN-01-MODAL-OPENS-WITH-FIELDS | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-OPEN-02-DIRECT-LINK-OPENS-POPUP | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-RESP-01-POPUP-FITS-MOBILE-SCREEN | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-SPEC-01-SPECIAL-CHARACTERS-AND-UNICODE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-SUBMIT-01-ENABLED-ONLY-WHEN-EVERY-REQUIRED-FIELD-IS-SET | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-SUBMIT-02-DOUBLE-CLICK-SUBMITS-ONCE | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-TYPE-01-BUSINESS-TYPE-REQUIRED | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-TYPE-02-ONLY-ONE-TYPE-SELECTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-TYPE-03-BUYER-SUBMIT-STARTS-ONBOARDING | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ADDENT-UI-01-POPUP-LABELS-MARKERS-LIMITS-AND-INITIAL-STATE | Y | - | Y | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-API-01-LIST-FAILURE-SHOWS-ERROR-NOT-EMPTY-STATE | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-CARD-01-CARD-SHOWS-ALL-SECTIONS | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-CARD-02-BADGE-MATCHES-ACTUAL-STATUS | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-CARD-04-VERIFICATION-STATUS-AND-CONTACTS | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-CARD-05-STAKEHOLDERS-FIELDS-AND-SHARES | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-CARD-06-CONNECTED-BUYERS-COUNT-AND-SEE-ALL | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-CARD-08-UPLOADED-DOCUMENTS-LISTED-AND-OPEN | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-CARD-09-BROKEN-DOCUMENT-SHOWS-GRACEFUL-ERROR | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-CARD-10-DATES-AND-CONTACTS-ARE-VALID | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-DEFECT-02-ENTERED-DATA-CARRIED-INTO-WIZARD | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-DEFECT-03-STEPPER-SHOWS-ONE-CURRENT-STEP | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-DEFECT-04-ABANDONED-DRAFT-LEAVES-NO-ENTITY | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-DEFECT-05-WIZARD-BUSINESS-INFO-NO-OVERLAP | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-EMPTY-01-NO-ENTITIES-EMPTY-STATE | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-EYE-02-EVERY-MASKED-VALUE-CAN-BE-REVEALED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-EYE-03-REVEAL-FAILURE-KEEPS-VALUE-MASKED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-GUARD-01-SIGNED-OUT-VISIT-REDIRECTS-TO-LOGIN | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-HDR-01-PAGE-HEADER-AND-SIDEBAR-SHOW-CONTEXT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-MASK-01-SENSITIVE-VALUES-MASKED-BY-DEFAULT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-MOCK-01-SCRIPT-IN-ENTITY-NAME-INERT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-MOCK-02-TWELVE-ENTITIES-ALL-LISTED-AND-COUNTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-MOCK-03-VERY-LONG-ENTITY-NAME-KEEPS-LAYOUT | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-MOCK-04-CARD-WITHOUT-BANKS-STAKEHOLDERS-DOCUMENTS-SHOWS-CLEAN-PAGE | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-MULTI-01-CARDS-ARE-INDEPENDENT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-NAV-01-ENTITY-MENU-IS-ACTIVE | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-REFRESH-01-REFRESH-KEEPS-LIST-AND-TILES | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-RESP-01-PAGE-FITS-MOBILE-SCREEN | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-SELECT-01-ENTITY-SELECTION-LISTS-ENTITIES-WITH-STATUS | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-SELECT-02-SELECTION-REGION-TABS-FILTER-LIST | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-SELECT-03-ADD-NEW-ENTITY-IN-SELECTION-OPENS-POPUP | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-SESSION-01-EXPIRED-SESSION-SENDS-USER-TO-LOGIN | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-STATS-02-ZERO-ENTITIES-STATS-BAR-STABLE | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-TOGGLE-01-CARD-HEADER-COLLAPSES-AND-EXPANDS | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-ENT-TOGGLE-02-SEVERAL-CARDS-CAN-BE-OPEN-TOGETHER | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-EIDCOPY-U01-EMIRATES-ID-COPY-CLEAN-FILE-ACCEPTED | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-EIDCOPY-U02-EMIRATES-ID-COPY-REQUIRED | Y | - | Y | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-EIDCOPY-U03-EMIRATES-ID-COPY-MALWARE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-EIDCOPY-U04-EMIRATES-ID-COPY-UNSUPPORTED-FORMAT-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-EIDCOPY-U05-EMIRATES-ID-COPY-OVERSIZE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-EIDCOPY-U06-EMIRATES-ID-COPY-CORRUPT-FILE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-EIDCOPY-U07-EMIRATES-ID-COPY-REPLACE-FILE-UPDATES-NAME | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-EIDCOPY-U08-EMIRATES-ID-COPY-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN | Y | - | Y | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-EIDNUM-01-VALID-EMIRATES-ID-NUMBER-ACCEPTED | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-EIDNUM-02-EMPTY-EMIRATES-ID-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-EIDNUM-03-INVALID-EMIRATES-ID-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-EIDNUM-04-DUPLICATE-EMIRATES-ID-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-EIDNUM-05-EMIRATES-ID-MUST-BE-EXACTLY-15-DIGITS | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-MAIL-01-VALID-ADMIN-EMAIL-ACCEPTED | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-MAIL-02-EMPTY-ADMIN-EMAIL-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-MAIL-03-INVALID-ADMIN-EMAIL-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-MAIL-04-OVERLONG-ADMIN-EMAIL-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-MAIL-05-PLUS-ADDRESS-ACCEPTED | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-MCC-01-ADMIN-COUNTRY-CODE-OPTIONS-AND-DEFAULT | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-MOBILE-01-VALID-ADMIN-MOBILE-NUMBER-ACCEPTED | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-MOBILE-02-EMPTY-ADMIN-MOBILE-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-MOBILE-03-INVALID-ADMIN-MOBILE-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-MOBILE-04-EIGHT-DIGITS-REJECTED-NINE-ACCEPTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-NAME-01-VALID-ADMIN-NAME-ACCEPTED | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-NAME-02-EMPTY-ADMIN-NAME-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-NAME-04-WHITESPACE-ONLY-ADMIN-NAME-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-ADMIN-NAME-05-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AOA-U01-ARTICLES-OF-ASSOCIATION-PROOF-CLEAN-FILE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AOA-U02-ARTICLES-OF-ASSOCIATION-PROOF-REQUIRED | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AOA-U03-ARTICLES-OF-ASSOCIATION-PROOF-MALWARE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AOA-U04-ARTICLES-OF-ASSOCIATION-PROOF-UNSUPPORTED-FORMAT-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AOA-U05-ARTICLES-OF-ASSOCIATION-PROOF-OVERSIZE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AOA-U06-ARTICLES-OF-ASSOCIATION-PROOF-CORRUPT-FILE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AOA-U07-ARTICLES-OF-ASSOCIATION-PROOF-REPLACE-FILE-UPDATES-NAME | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AOA-U08-ARTICLES-OF-ASSOCIATION-PROOF-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-DESIG-01-VALID-DESIGNATION-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-DESIG-02-EMPTY-DESIGNATION-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-DESIG-03-SCRIPT-IN-DESIGNATION-INERT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-DESIG-04-DESIGNATION-MAX-LENGTH-ENFORCED | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-DESIG-05-WHITESPACE-ONLY-DESIGNATION-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-DOB-02-EMPTY-DATE-OF-BIRTH-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-DOB-03-FUTURE-DATE-OF-BIRTH-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-EMAIL-01-VALID-EMAIL-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-EMAIL-02-EMPTY-EMAIL-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-EMAIL-03-INVALID-EMAIL-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-EMAIL-04-EMAIL-WITHOUT-DOMAIN-EXTENSION-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-EMAIL-05-OVERLONG-EMAIL-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-EMAIL-06-PLUS-ADDRESS-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-IDNUM-01-VALID-ID-NUMBER-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-IDNUM-02-EMPTY-ID-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-IDNUM-03-INVALID-ID-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-IDTYPE-01-VALID-ID-TYPE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-IDTYPE-02-EMPTY-ID-TYPE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-IDTYPE-03-ID-TYPE-OPTIONS-COMPLETE | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-IDTYPE-04-CHANGING-ID-TYPE-REVALIDATES-ID-NUMBER | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-NAME-01-VALID-AUTHORIZED-SIGNATORY-NAME-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-NAME-02-EMPTY-AUTHORIZED-SIGNATORY-NAME-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-NAME-03-SCRIPT-IN-AUTHORIZED-SIGNATORY-NAME-INERT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-NAME-04-AUTHORIZED-SIGNATORY-NAME-MAX-LENGTH-ENFORCED | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-NAME-05-WHITESPACE-ONLY-AUTHORIZED-SIGNATORY-NAME-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-NAT-01-VALID-NATIONALITY-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-NAT-02-EMPTY-NATIONALITY-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-RES-01-VALID-RESIDENCY-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-RES-02-EMPTY-RESIDENCY-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-AS-UPLOAD-CHK01-NO-ID-COPY-UPLOAD-ON-SIGNATORY | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-ABSENT-01-SUPPLIER-ONLY-BUSINESS-FIELDS-NOT-ON-BUYER-STEP | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-ADDR1-01-VALID-ADDRESS-LINE-1-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-ADDR1-02-EMPTY-ADDRESS-LINE-1-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-ADDR1-03-SCRIPT-IN-ADDRESS-LINE-1-INERT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-ADDR1-04-ADDRESS-LINE-1-MAX-LENGTH-ENFORCED | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-ADDR1-05-WHITESPACE-ONLY-ADDRESS-LINE-1-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-ADDR2-01-VALID-ADDRESS-LINE-2-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-ADDR2-03-SCRIPT-IN-ADDRESS-LINE-2-INERT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-ADDR2-04-ADDRESS-LINE-2-MAX-LENGTH-ENFORCED | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-CITY-01-VALID-CITY-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-CITY-02-EMPTY-CITY-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-CITY-03-SCRIPT-IN-CITY-INERT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-CITY-04-CITY-MAX-LENGTH-ENFORCED | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-CITY-05-WHITESPACE-ONLY-CITY-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-COUNTRY-02-COUNTRY-ALWAYS-SELECTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-COUNTRY-03-COUNTRY-IS-A-FIXED-VALUE | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-LOGO-U01-BUSINESS-LOGO-CLEAN-FILE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-LOGO-U02-BUSINESS-LOGO-REQUIRED | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-LOGO-U03-BUSINESS-LOGO-MALWARE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-LOGO-U04-BUSINESS-LOGO-UNSUPPORTED-FORMAT-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-LOGO-U05-BUSINESS-LOGO-OVERSIZE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-LOGO-U06-BUSINESS-LOGO-CORRUPT-FILE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-LOGO-U07-BUSINESS-LOGO-REPLACE-FILE-UPDATES-NAME | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-LOGO-U08-BUSINESS-LOGO-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-MCC-01-COUNTRY-CODE-OPTIONS-AND-DEFAULT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-MOBILE-01-VALID-MOBILE-NUMBER-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-MOBILE-02-EMPTY-MOBILE-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-MOBILE-03-INVALID-MOBILE-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-MOBILE-04-EIGHT-DIGITS-REJECTED-NINE-ACCEPTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-NAME-01-VALID-BUSINESS-NAME-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-NAME-02-EMPTY-BUSINESS-NAME-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-NAME-03-SCRIPT-IN-BUSINESS-NAME-INERT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-NAME-04-BUSINESS-NAME-MAX-LENGTH-ENFORCED | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-TRADE-01-VALID-COMMERCIAL-LICENSE-NUMBER-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-TRADE-02-EMPTY-COMMERCIAL-LICENSE-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-TRADE-03-INVALID-COMMERCIAL-LICENSE-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-TRADE-04-DUPLICATE-COMMERCIAL-LICENSE-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-TRADE-05-WHITESPACE-ONLY-COMMERCIAL-LICENSE-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-TRN-01-VALID-TRN-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-TRN-02-EMPTY-TRN-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-TRN-03-INVALID-TRN-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-TRN-04-DUPLICATE-TRN-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-TRN-05-WHITESPACE-ONLY-TRN-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-ZIP-01-VALID-ZIP-CODE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-ZIP-02-EMPTY-ZIP-CODE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-ZIP-03-INVALID-ZIP-CODE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-ZIP-04-DUPLICATE-ZIP-CODE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-ZIP-05-WHITESPACE-ONLY-ZIP-CODE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-BIZ-ZIP-06-ZIP-CODE-LETTERS-AND-DIGITS-ACCEPTED-AT-MOST-10-CHARACTERS | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-CLIC-U01-COMMERCIAL-LICENSE-PROOF-CLEAN-FILE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-CLIC-U02-COMMERCIAL-LICENSE-PROOF-REQUIRED | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-CLIC-U03-COMMERCIAL-LICENSE-PROOF-MALWARE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-CLIC-U04-COMMERCIAL-LICENSE-PROOF-UNSUPPORTED-FORMAT-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-CLIC-U05-COMMERCIAL-LICENSE-PROOF-OVERSIZE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-CLIC-U06-COMMERCIAL-LICENSE-PROOF-CORRUPT-FILE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-CLIC-U07-COMMERCIAL-LICENSE-PROOF-REPLACE-FILE-UPDATES-NAME | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-CLIC-U08-COMMERCIAL-LICENSE-PROOF-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-COMP-01-COMPLETE-DECLARATIONS-PROCEED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-COMP-02-INCOMPLETE-DECLARATIONS-BLOCKED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-COMP-03-STEPPER-ICON-COMPLETED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-COMP-04-YES-TO-PEP-SHOWS-REJECTION-WARNING | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-COMP-05-YES-TO-SANCTIONS-A-SHOWS-REJECTION-WARNING | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-COMP-06-YES-TO-SANCTIONS-B-SHOWS-REJECTION-WARNING | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-COMP-07-UNANSWERED-PEP-BLOCKS-STEP | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-COMP-08-UNANSWERED-SANCTIONS-A-BLOCKS-STEP | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-COMP-09-UNANSWERED-SANCTIONS-B-BLOCKS-STEP | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-DRAFT-01-DRAFT-AND-RESUME-01-BLOCKED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-DRAFT-02-DRAFT-AND-RESUME-02-BLOCKED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-DRAFT-03-DRAFT-AND-RESUME-03-BLOCKED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-DRAFT-04-DRAFT-AND-RESUME-04-BLOCKED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-DRAFT-05-DRAFT-AND-RESUME-05-BLOCKED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-DRAFT-06-DRAFT-AND-RESUME-06-BLOCKED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-DRAFT-07-DRAFT-AND-RESUME-07-BLOCKED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-DRAFT-08-DRAFT-AND-RESUME-08-BLOCKED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-NAV-01-SIGNED-OUT-WIZARD-REDIRECTS-TO-LOGIN | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-NAV-02-WIZARD-FITS-MOBILE-SCREEN | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-NAV-03-REFRESH-KEEPS-POPUP-DRAFT-VALUES | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-PAY-INJ01-CSV-FORMULA-INJECTION-BLOCKED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-PAY-U01-PAYMENT-FILE-TEMPLATE-CLEAN-FILE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-PAY-U03-PAYMENT-FILE-TEMPLATE-MALWARE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-PAY-U04-PAYMENT-FILE-TEMPLATE-UNSUPPORTED-FORMAT-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-PAY-U05-PAYMENT-FILE-TEMPLATE-OVERSIZE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-PAY-U06-PAYMENT-FILE-TEMPLATE-CORRUPT-FILE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-PAY-U07-PAYMENT-FILE-TEMPLATE-REPLACE-FILE-UPDATES-NAME | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-PAY-U08-PAYMENT-FILE-TEMPLATE-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-PAY-U09-PDF-FILE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-REVIEW-01-REVIEW-SHOWS-ALL-DATA | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-REVIEW-02-EDIT-LINKS-OPEN-RIGHT-STEP | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-REVIEW-03-EDITED-VALUE-UPDATES-REVIEW | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-REVIEW-04-INCOMPLETE-STEP-BLOCKS-SUBMIT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-REVIEW-05-FINAL-SUBMIT-BLOCKED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-REVIEW-06-DOCUMENT-DOWNLOAD-BUTTONS-WORK | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-REVIEW-06-REVIEW-HAS-NO-BANK-SECTION | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SAVE-01-SERVER-ERROR-SHOWS-MESSAGE-AND-KEEPS-DATA | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SAVE-02-SERVER-REJECTION-MESSAGE-SHOWN | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SAVE-03-NETWORK-FAILURE-SHOWS-A-MESSAGE | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SAVE-04-EXPIRED-SESSION-SENDS-USER-TO-LOGIN | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SAVE-05-DOUBLE-CLICK-SAVES-ONCE | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-ADD01-MULTIPLE-STAKEHOLDERS-LISTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-ADD02-STAKEHOLDER-EDIT-AND-REMOVE | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-DOB-02-EMPTY-DATE-OF-BIRTH-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-DOB-03-FUTURE-DATE-OF-BIRTH-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDCOPY-U01-STAKEHOLDER-ID-COPY-CLEAN-FILE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDCOPY-U02-STAKEHOLDER-ID-COPY-REQUIRED | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDCOPY-U03-STAKEHOLDER-ID-COPY-MALWARE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDCOPY-U04-STAKEHOLDER-ID-COPY-UNSUPPORTED-FORMAT-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDCOPY-U05-STAKEHOLDER-ID-COPY-OVERSIZE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDCOPY-U06-STAKEHOLDER-ID-COPY-CORRUPT-FILE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDCOPY-U07-STAKEHOLDER-ID-COPY-REPLACE-FILE-UPDATES-NAME | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDCOPY-U08-STAKEHOLDER-ID-COPY-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDNUM-01-VALID-ID-NUMBER-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDNUM-02-EMPTY-ID-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDNUM-03-INVALID-ID-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDTYPE-01-VALID-ID-TYPE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDTYPE-02-EMPTY-ID-TYPE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDTYPE-03-ID-TYPE-OPTIONS-COMPLETE | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-IDTYPE-04-CHANGING-ID-TYPE-REVALIDATES-ID-NUMBER | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-MIN01-AT-LEAST-ONE-STAKEHOLDER-REQUIRED | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-NAME-01-VALID-STAKEHOLDER-NAME-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-NAME-02-EMPTY-STAKEHOLDER-NAME-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-NAME-03-SCRIPT-IN-STAKEHOLDER-NAME-INERT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-NAME-04-STAKEHOLDER-NAME-MAX-LENGTH-ENFORCED | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-NAME-05-WHITESPACE-ONLY-STAKEHOLDER-NAME-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-NAT-01-VALID-NATIONALITY-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-NAT-02-EMPTY-NATIONALITY-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-RES-01-VALID-RESIDENCY-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-RES-02-EMPTY-RESIDENCY-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-SHARE-01-VALID-SHARE-PERCENTAGE-ACCEPTED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-SHARE-02-EMPTY-SHARE-PERCENTAGE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-SHARE-03-NEGATIVE-OR-ZERO-SHARE-PERCENTAGE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-SHARE-04-NON-NUMERIC-SHARE-PERCENTAGE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-SHARE-05-DECIMAL-SHARE-NOT-SILENTLY-CHANGED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-SHARE-SUM01-SHARES-OVER-100-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-SH-SHARE-SUM02-SHARES-EXACTLY-100-ACCEPTED | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-STEP-01-PERCENTAGE-INCREASES | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-STEP-02-ICONS-SHOW-STATES | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-STEP-03-SAVE-BLOCKED-UNTIL-VALID | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-STEP-04-PREVIOUS-KEEPS-DATA | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-STEP-05-URL-CANNOT-SKIP-AHEAD | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-STEP-06-STEPPER-BACK-NAVIGATION | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-STEP-07-NO-BANK-ACCOUNT-STEP-IN-BUYER-WIZARD | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-TNC-01-ACCEPT-TERMS-AND-SUBMIT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-TNC-02-SUBMIT-WITHOUT-TERMS-BLOCKED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-TNC-03-TERMS-CONTENT-READABLE | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-TNC-04-TERMS-ACCEPTANCE-KEPT | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-UI-ADMIN-01-ACCOUNT-ADMIN-LABELS-MARKERS-AND-LIMITS | Y | - | Y | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-UI-AS-01-SIGNATORY-LABELS-MARKERS-AND-LIMITS | Y | - | Y | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-UI-BIZ-01-BUSINESS-INFO-LABELS-MARKERS-AND-LIMITS | Y | - | Y | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BE-WIZ-UI-SH-01-STAKEHOLDER-LABELS-MARKERS-AND-LIMITS | Y | - | Y | - | - | Y | - | - | Y | - | Y | Buyer Entity manual case or live-UI review 2026-10-22 |
| BD-AGE-01-CHANGING-THE-INTERVAL-RECALCULATES-THE-BUCKETS | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_BAGE_INTERVAL_01 |
| BD-AGE-02-CHANGING-THE-NUMBER-OF-INTERVALS-ADDS-A-BUCKET | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BAGE_INTERVAL_02 |
| BD-AGE-03-ZERO-OR-NEGATIVE-INTERVAL-IS-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BAGE_INTERVAL_03 |
| BD-AGE-04-LETTERS-IN-NUMBER-OF-INTERVALS-ARE-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BAGE_INTERVAL_04 |
| BD-AGE-05-AGING-BAR-CHART-IS-DRAWN-FOR-LARGE-VALUES | Y | - | Y | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BAGE_BAR_01 |
| BD-AGE-06-SUPPLIER-FILTER-SCOPES-THE-AGING-CHART | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BAGE_FILTER_01 |
| BD-AGE-07-DECIMAL-INTERVAL-IS-HANDLED | Y | - | Y | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-AGE-08-VERY-LARGE-INTERVAL-IS-HANDLED | Y | - | Y | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-AGE-09-ONE-HUNDRED-INTERVALS-ARE-HANDLED | Y | - | Y | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-API-01-FAILING-STATISTICS-SHOWS-AN-ERROR-NOT-ZEROS | Y | Y | - | - | - | Y | - | - | - | Y | Y | Live-UI / page-level review (no manual case) |
| BD-API-02-FAILING-PAYABLES-LIST-SHOWS-AN-ERROR-NOT-AN-EMPTY-GRID | Y | Y | - | - | - | Y | - | - | - | Y | Y | Live-UI / page-level review (no manual case) |
| BD-BAN-01-VERIFICATION-BANNER-SHOWS-FOR-AN-UNVERIFIED-BUYER | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Dashboard manual case TC_BDASH_BANNER_01 |
| BD-BAN-02-ADD-A-CARD-LINK-OPENS-THE-CARD-SETUP | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Dashboard manual case TC_BDASH_BANNER_02 |
| BD-BAN-03-BANNER-DISAPPEARS-AFTER-VERIFICATION | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Dashboard manual case TC_BDASH_BANNER_03 |
| BD-BAN-04-PENNY-AMOUNT-IS-REFUNDED-WITHIN-24-HOURS | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Dashboard manual case TC_BDASH_BANNER_04 |
| BD-CAL-01-DUE-AMOUNT-FORMULA-HOLDS-ON-SAMPLE-ROWS | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_DUEAMT_01 |
| BD-CAL-02-DUE-AMOUNT-IS-NEVER-NEGATIVE | Y | Y | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_DUEAMT_02 |
| BD-CAL-03-PENDING-AMOUNT-TILE-EQUALS-THE-SUM-OF-DUE-AMOUNTS | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_TILE_PENDING_01 |
| BD-CAL-04-AMOUNT-RECEIVED-TILE-EQUALS-THE-SUM-OF-SETTLED-AMOUNTS | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_TILE_RECEIVED_01 |
| BD-CAL-05-STATUS-TILES-ADD-UP-TO-THE-INVOICE-TOTAL | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_TILE_COUNTS_01 |
| BD-CAL-06-CLOSING-BALANCE-ROLL-FORWARD | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_PERIOD_ROLLFWD_01 |
| BD-CAL-07-PREVIOUS-CLOSING-EQUALS-CURRENT-OPENING | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_PERIOD_ROLLFWD_02 |
| BD-CAL-08-SERVICE-COMPARISON-PERCENT-IS-CORRECT | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_COMPARISON_PCT_01 |
| BD-CAL-09-PREVIOUS-ZERO-AND-CURRENT-ABOVE-ZERO-GIVES-A-SENSIBLE-PERCENT | Y | Y | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_COMPARISON_PCT_02 |
| BD-CAL-10-BOTH-PERIODS-ZERO-GIVES-0-PERCENT-AND-NO-ARROW | Y | Y | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_COMPARISON_PCT_03 |
| BD-CAL-11-AGING-BUCKETS-MATCH-THE-OVERDUE-FIGURE | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_AGING_SUM_01 |
| BD-CAL-12-AGING-INVOICE-COUNT-MATCHES-THE-OVERDUE-TILE | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_AGING_SUM_02 |
| BD-CAL-13-COUNT-DONUT-ADDS-UP-TO-THE-INVOICES-OF-THE-PERIOD | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_DONUT_SUM_01 |
| BD-CAL-14-AMOUNT-DISTRIBUTION-CATEGORIES-ADD-UP | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_BARCHART_SUM_01 |
| BD-CAL-15-PAYMENTS-DUE-STACK-ADDS-UP-TO-THE-PENDING-AMOUNT | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_STACKEDBAR_SUM_01 |
| BD-CAL-16-AVERAGE-PAY-DAYS-PER-QUARTER-ARE-THE-ROUNDED-MEAN | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_AVGPAYDAYS_01 |
| BD-CAL-17-SUPPLIER-WITHOUT-SETTLED-INVOICES-GIVES-NO-NAN | Y | Y | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_AVGPAYDAYS_02 |
| BD-CAL-18-SETTLED-AMOUNT-SPLIT-HOLDS-IN-EVERY-QUARTER | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_SETTLEDSPLIT_01 |
| BD-CAL-19-TOTAL-EQUALS-CURRENT-PLUS-OVERDUE-PER-PERIOD-ROW | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_CURROVERDUE_01 |
| BD-CAL-20-AMOUNTS-ARE-ABBREVIATED-CONSISTENTLY | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_CURRENCY_ROUND_01 |
| BD-CAL-21-VALUE-JUST-BELOW-A-MILLION-IS-NOT-ROUNDED-UP | Y | - | Y | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_CALC_CURRENCY_ROUND_02 |
| BD-CHT-01-PAYMENT-AMOUNT-DISTRIBUTION-CHART-IS-DRAWN | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Dashboard manual case TC_BDASH_CHART_01 |
| BD-CHT-02-INVOICE-COUNT-DONUT-LEGEND-MATCHES-THE-SERVICE | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Dashboard manual case TC_BDASH_CHART_02 |
| BD-DUE-01-PAYMENTS-DUE-HAS-THE-SIX-STATUS-AGING-CATEGORIES | Y | - | - | - | - | Y | - | - | - | Y | Y | Buyer Dashboard manual case TC_BPAYDUE_STACK_01 |
| BD-DUE-02-YEAR-AND-QUARTER-FILTERS-UPDATE-PAYMENTS-DUE | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BPAYDUE_YEAR_01 |
| BD-DUE-03-PENDING-BAR-MATCHES-PAYABLES-PENDING-INVOICES | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BPAYDUE_SUM_01 |
| BD-DUE-04-ALL-DETAILS-OPENS-THE-PAYMENTS-LIST | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BPAYDUE_DETAILS_01 |
| BD-DUE-05-SUPPLIER-FILTER-SCOPES-PAYMENTS-DUE | Y | - | - | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-E2E-01-DASHBOARD-TO-PAYABLES-BULK-UPLOAD-AND-BACK | Y | - | - | - | - | Y | Y | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-E2E-02-ALL-DETAILS-TO-AN-INVOICE-AND-BACK-TO-THE-DASHBOARD | Y | - | - | - | - | Y | Y | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-E2E-03-SUPPLIER-FILTER-THEN-SUPPLIERS-PAGE-AND-BACK | Y | - | - | - | - | Y | Y | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-GUARD-01-SIGNED-OUT-VISIT-GOES-TO-LOGIN | Y | Y | - | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-HOME-01-DASHBOARD-SHOWS-ALL-NINE-BLOCKS | Y | - | - | - | - | Y | - | - | Y | - | Y | Live-UI / page-level review (no manual case) |
| BD-HOME-02-VIEW-CARD-DETAILS-OPENS-PAYMENT-METHODS | Y | - | - | - | - | Y | - | - | Y | - | Y | Live-UI / page-level review (no manual case) |
| BD-HOME-03-PENDING-CARD-TOTAL-MATCHES-THE-SERVICE-EXACTLY | Y | - | Y | - | - | Y | - | - | Y | - | Y | Live-UI / page-level review (no manual case) |
| BD-HOME-04-PILL-LISTS-OFFER-THE-DOCUMENTED-CHOICES | Y | - | - | - | - | Y | - | - | Y | - | Y | Live-UI / page-level review (no manual case) |
| BD-HOME-05-SUPPLIER-FILTER-LISTS-EVERY-SUPPLIER-OF-THE-SUPPLIERS-PAGE | Y | - | - | - | - | Y | - | - | Y | - | Y | Live-UI / page-level review (no manual case) |
| BD-HOME-06-NOTIFICATION-BELL-SHOWS-A-BADGE-AND-OPENS-A-PANEL | Y | - | - | - | - | Y | - | - | Y | - | Y | Live-UI / page-level review (no manual case) |
| BD-HOME-07-RELOAD-REDRAWS-EVERY-BLOCK-WITHOUT-ERRORS | Y | Y | - | - | - | Y | - | - | Y | - | Y | Live-UI / page-level review (no manual case) |
| BD-HOME-08-CURRENCY-SHOWS-AED-AND-STAYS-AFTER-RELOAD | Y | - | - | - | - | Y | - | - | Y | Y | Y | Live-UI / page-level review (no manual case) |
| BD-NAV-01-DASHBOARD-SUB-ITEMS-GO-TO-THEIR-BLOCK | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BDASH_NAV_01 |
| BD-PAID-01-INVOICE-SETTLED-CHART-IS-DRAWN | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BPAID_TREND_01 |
| BD-PAID-02-RELATIONSHIP-MANAGER-FILTER-SCOPES-THE-PENDING-CHART | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BPAID_RM_01 |
| BD-PAID-03-RELATIONSHIP-MANAGER-WITHOUT-INVOICES-SHOWS-AN-EMPTY-CHART | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BPAID_RM_02 |
| BD-PAID-04-PERIOD-CURRENT-OVERDUE-TOTAL-TABLE | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BPAID_TABLE_01 |
| BD-PAID-05-ALL-DETAILS-OPENS-THE-INVOICE-LIST | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BPAID_DETAILS_01 |
| BD-PAID-06-SUPPLIER-FILTER-SCOPES-INVOICE-SETTLED | Y | - | - | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-PAY-01-SEVEN-SUMMARY-TILES-MATCH-THE-DATA | Y | - | - | - | - | Y | - | - | - | Y | Y | Buyer Dashboard manual case TC_PAY_TILES_01 |
| BD-PAY-02-LIVE-SEARCH-FILTERS-THE-GRID | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_PAY_SEARCH_01 |
| BD-PAY-03-SEARCH-WITH-NO-MATCH-SHOWS-AN-EMPTY-GRID | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_PAY_SEARCH_02 |
| BD-PAY-04-CONTEXT-FILTER-CHANGES-THE-DEFAULT-GRID | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_PAY_CTXFILTER_01 |
| BD-PAY-05-GRID-HAS-THE-DOCUMENTED-COLUMNS-AND-SCROLLS-SIDEWAYS | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_PAY_COLS_01 |
| BD-PAY-06-DUE-AMOUNT-EQUALS-AMOUNT-MINUS-SETTLED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_PAY_DUEAMT_01 |
| BD-PAY-07-STATUS-BADGES-SHOW-TEXT-AND-COLOUR | Y | - | - | - | - | Y | - | - | - | Y | Y | Buyer Dashboard manual case TC_PAY_STATUS_01 |
| BD-PAY-08-PAGINATION-AND-PAGE-SIZE-WORK | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_PAY_PAGINATION_01 |
| BD-PAY-09-EXPORT-RESPECTS-THE-ACTIVE-FILTER | Y | - | - | - | - | Y | - | - | Y | - | Y | Buyer Dashboard manual case TC_PAY_EXPORT_01 |
| BD-PAY-10-AMOUNTS-AND-DATES-ARE-WRITTEN-CONSISTENTLY | Y | - | - | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-PAY-11-SCRIPT-AND-SQL-IN-THE-FILTER-ARE-HARMLESS | Y | Y | - | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-PAY-12-ROW-CHECKBOXES-AND-THE-HEADER-CHECKBOX-SELECT-ROWS | Y | - | - | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-PAY-13-SORTING-BY-INVOICE-AMOUNT-ORDERS-THE-ROWS | Y | - | - | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-PAY-14-FIRST-LAST-PREVIOUS-AND-NEXT-PAGE-BUTTONS-WORK | Y | - | - | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-PAY-15-ACTION-BUTTON-OF-A-ROW-OPENS-SOMETHING | Y | - | - | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-PAY-16-EXPORT-TO-EXCEL-DOWNLOADS-A-FILE | Y | - | - | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-PAY-17-EXPORT-TO-PDF-DOWNLOADS-A-FILE | Y | - | - | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-PND-01-PENDING-AMOUNT-BREAKDOWN-ADDS-UP | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BDASH_PEND_01 |
| BD-PNDG-01-INVOICE-PENDING-CHART-MATCHES-PAYABLES-OUTSTANDING | Y | - | - | - | - | Y | Y | - | - | Y | Y | Buyer Dashboard manual case TC_BPEND_TREND_01 |
| BD-REJ-01-REASONS-DONUT-DATA-ADDS-UP | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BREJ_DONUT_01 |
| BD-REJ-02-SUPPLIER-FILTER-SCOPES-THE-REASONS | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BREJ_FILTER_01 |
| BD-REJ-03-SUPPLIER-WITHOUT-REJECTIONS-SHOWS-AN-EMPTY-CHART | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BREJ_FILTER_02 |
| BD-REJ-04-DAYS-OVERDUE-BUCKETS-ADD-UP | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BREJ_BAR_01 |
| BD-RESP-01-DASHBOARD-AND-PAYABLES-FIT-A-PHONE-SCREEN | Y | - | Y | - | - | Y | - | - | Y | - | Y | Live-UI / page-level review (no manual case) |
| BD-SPD-01-AVERAGE-PAY-DAYS-MATCH-THE-INVOICE-DATA | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BSPEND_METRICS_01 |
| BD-SPD-02-SETTLED-AMOUNT-IS-BEFORE-PLUS-AFTER-DUE | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BSPEND_SETTLED_01 |
| BD-SPD-03-YEAR-FILTER-UPDATES-SPEND-ANALYSIS | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BSPEND_YEAR_01 |
| BD-SPD-04-ALL-DETAILS-OPENS-THE-SPEND-BREAKDOWN | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_BSPEND_DETAILS_01 |
| BD-SPD-05-SUPPLIER-FILTER-SCOPES-SPEND-ANALYSIS | Y | - | - | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-STA-01-STATS-TABLE-HAS-CURRENT-PREVIOUS-AND-COMPARISON-ROWS | Y | - | - | - | - | Y | - | - | - | Y | Y | Buyer Dashboard manual case TC_BDASH_STATS_01 |
| BD-STA-02-PERIOD-SELECTOR-UPDATES-THE-STATS-AND-CHARTS | Y | - | - | - | - | Y | - | - | - | Y | Y | Buyer Dashboard manual case TC_BDASH_STATS_02 |
| BD-STA-03-COMPARISON-PERCENT-AND-ARROW-MATCH-THE-FIGURES | Y | - | - | - | - | Y | - | - | - | Y | Y | Buyer Dashboard manual case TC_BDASH_STATS_03 |
| BD-STA-04-PERIOD-WITHOUT-INVOICES-SHOWS-ZEROS-AND-NO-PLACEHOLDER-DATE | Y | Y | - | - | - | Y | - | - | - | Y | Y | Buyer Dashboard manual case TC_BDASH_STATS_04 |
| BD-SUP-01-SUPPLIERS-MENU-OPENS-THE-SUPPLIER-LIST | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_SUP_NAV_01 |
| BD-SUP-02-NO-CONNECTED-SUPPLIERS-SHOWS-AN-EMPTY-STATE | Y | Y | - | - | - | Y | - | - | - | Y | Y | Buyer Dashboard manual case TC_SUP_NAV_02 |
| BD-TIL-01-TODAYS-ACTIVITY-TILES-MATCH-THE-SERVICE | Y | - | - | - | - | Y | - | - | - | Y | Y | Buyer Dashboard manual case TC_BDASH_TILES_01 |
| BD-TIL-02-TILES-SHOW-ZERO-WHEN-THERE-IS-NO-ACTIVITY | Y | Y | - | - | - | Y | - | - | - | Y | Y | Buyer Dashboard manual case TC_BDASH_TILES_02 |
| BD-UPL-01-BULK-PAYMENT-UPLOAD-PAGE-OPENS | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_PAY_UPLOAD_01 |
| BD-UPL-02-SAMPLE-PAYMENT-CSV-CAN-BE-DOWNLOADED | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_PAY_UPLOAD_02 |
| BD-UPL-03-FULLY-VALID-PAYMENT-FILE-PROCESSES-ALL-ROWS | Y | - | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_PAY_UPLOAD_03 |
| BD-UPL-04-INVALID-INVOICE-NUMBERS-GIVE-A-FAILED-RECORDS-FILE | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_PAY_UPLOAD_04 |
| BD-UPL-05-UNSUPPORTED-FILE-FORMAT-IS-REJECTED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_PAY_UPLOAD_05 |
| BD-UPL-06-EMPTY-PAYMENT-TEMPLATE-IS-HANDLED | Y | Y | - | - | - | Y | - | - | - | - | Y | Buyer Dashboard manual case TC_PAY_UPLOAD_06 |
| BD-UPL-07-BACK-TO-PAYABLES-RETURNS-TO-THE-GRID | Y | - | - | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-UPL-08-GENERATE-WITHOUT-A-FILE-IS-REFUSED | Y | Y | - | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-UPL-09-FILE-OVER-10-MB-IS-REFUSED | Y | - | - | - | - | Y | - | - | - | - | Y | Live-UI / page-level review (no manual case) |
| BD-X-01-DASHBOARD-PENDING-TOTAL-EQUALS-THE-PAYABLES-GRID | Y | - | - | - | - | Y | Y | - | - | Y | Y | Live-UI / page-level review (no manual case) |
| BD-X-02-PAYABLES-SUMMARY-PENDING-EQUALS-THE-GRID-SUM | Y | - | - | - | - | Y | Y | - | - | Y | Y | Live-UI / page-level review (no manual case) |
| BC-S1-DEL-01-DELETE-ASKS-FOR-CONFIRMATION | Y | - | - | Y | - | Y | - | Y | - | Y | Y | Buyer Add Card manual case TC-FUNC-015 |
| BC-S1-DEL-02-CONFIRMATION-NAMES-THE-CARD-ENDING | Y | - | - | Y | - | Y | - | Y | - | - | Y | Buyer Add Card manual case TC-FUNC-015 |
| BC-S1-DEL-03-CANCEL-KEEPS-THE-CARD | Y | Y | - | Y | - | Y | - | Y | - | - | Y | Buyer Add Card manual case TC-FUNC-017 |
| BC-S1-DEL-04-CONFIRM-REMOVES-THE-CARD | Y | - | - | Y | - | Y | - | Y | - | - | Y | Buyer Add Card manual case TC-FUNC-016 |
| BC-S2-API-01-FAILED-CARD-LIST-SHOWS-AN-ERROR-NOT-EMPTY-STATE | Y | Y | - | Y | - | Y | - | Y | - | Y | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S2-API-02-EMPTY-MESSAGE-IS-NOT-SHOWN-WHILE-CARDS-LOAD | Y | Y | - | Y | - | Y | - | Y | - | Y | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S2-CUR-01-CURRENCY-LIST-HAS-AED-USD-KWD | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Add Card manual case TC-FUNC-003 |
| BC-S2-CUR-02-PROCEED-BLOCKED-WITHOUT-A-CURRENCY | Y | Y | - | Y | - | Y | - | - | Y | - | Y | Buyer Add Card manual case TC-VAL-001 |
| BC-S2-CUR-03-CHOOSING-AED-ENABLES-PROCEED | Y | - | - | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S2-E2E-01-DASHBOARD-BANNER-LEADS-TO-PAYMENT-METHODS | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S2-EMPTY-01-NO-CARD-MESSAGE-WHEN-NONE-SAVED | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Add Card manual case TC-FUNC-004 |
| BC-S2-INFO-01-BEFORE-YOU-ADD-A-CARD-NOTICE-IS-SHOWN | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Add Card manual case TC-FUNC-001 |
| BC-S2-INFO-02-SECURITY-MESSAGE-IS-SHOWN-BEFORE-CAPTURE | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Add Card manual case TC-FUNC-002 |
| BC-S2-NAV-01-SIGNED-OUT-USER-IS-SENT-TO-SIGN-IN | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S2-RESP-01-PAGE-FITS-A-PHONE-SCREEN | Y | - | Y | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S3-FORM-01-PROCEED-OPENS-THE-GEIDEA-CARD-FORM | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Add Card manual case TC-FUNC-005 |
| BC-S3-FORM-02-CANCEL-DISCARDS-THE-ENTERED-DATA | Y | Y | - | Y | - | Y | - | - | Y | - | Y | Buyer Add Card manual case TC-FUNC-013 |
| BC-S3-FORM-03-CARD-BRAND-ICON-FOLLOWS-THE-NUMBER | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Add Card manual case TC-FUNC-006 |
| BC-S3-FORM-04-PROCEED-SENDS-ONE-PENNY-SESSION-REQUEST-FOR-AED | Y | - | - | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S3-FORM-05-CARD-NUMBER-ACCEPTS-DIGITS-ONLY-AND-IS-GROUPED | Y | - | Y | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S3-FORM-06-EXPIRY-IS-FORMATTED-MM-SLASH-YY-AND-CVV-IS-THREE-DIGITS | Y | - | Y | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S3-FORM-07-CVV-IS-HIDDEN-WHILE-IT-IS-TYPED | Y | Y | - | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S3-VAL-CVV-01-EMPTY-CVV-REJECTED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Add Card manual case TC-VAL-013 |
| BC-S3-VAL-CVV-02-SHORT-CVV-REJECTED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S3-VAL-EXPIRY-01-EMPTY-EXPIRY-REJECTED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Add Card manual case TC-VAL-006 |
| BC-S3-VAL-EXPIRY-02-PAST-EXPIRY-DATE-REJECTED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S3-VAL-EXPIRY-03-IMPOSSIBLE-MONTH-REJECTED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S3-VAL-NAME-01-EMPTY-NAME-REJECTED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Add Card manual case TC-VAL-017 |
| BC-S3-VAL-NAME-02-NUMBERS-AND-SYMBOLS-IN-NAME-REJECTED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Add Card manual case TC-VAL-019 |
| BC-S3-VAL-NAME-03-VALID-NAME-IS-ACCEPTED | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Add Card manual case TC-VAL-018 |
| BC-S3-VAL-NUMBER-01-EMPTY-CARD-NUMBER-REJECTED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Add Card manual case TC-VAL-002 |
| BC-S3-VAL-NUMBER-02-INCOMPLETE-CARD-NUMBER-REJECTED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Add Card manual case TC-VAL-003 |
| BC-S3-VAL-NUMBER-03-NUMBER-WITH-A-WRONG-CHECK-DIGIT-REJECTED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S4-3DS-01-AUTHENTICATION-NOT-AUTHENTICATED-BLOCKS-THE-SAVE | Y | Y | - | Y | - | Y | Y | Y | - | - | Y | Buyer Add Card manual case TC-VAL-020 |
| BC-S4-3DS-02-AUTHENTICATION-UNAVAILABLE-BLOCKS-THE-SAVE | Y | Y | - | Y | - | Y | Y | Y | - | - | Y | Buyer Add Card manual case TC-VAL-020 |
| BC-S4-DECLINE-01-DECLINED-TEST-EXPIRY-IS-NOT-SAVED | Y | Y | - | Y | - | Y | Y | - | - | - | Y | Buyer Add Card manual case TC-VAL-008 |
| BC-S4-GW-01-EXPIRED-CARD-TEST-EXPIRY | Y | Y | - | Y | - | Y | Y | - | - | - | Y | Buyer Add Card manual case TC-VAL-007 |
| BC-S4-GW-02-PROVIDER-TIMEOUT-TEST-EXPIRY | Y | Y | - | Y | - | Y | Y | - | - | - | Y | Buyer Add Card manual case TC-VAL-009 |
| BC-S4-GW-03-UNSPECIFIED-PROVIDER-FAILURE-TEST-EXPIRY | Y | Y | - | Y | - | Y | Y | - | - | - | Y | Buyer Add Card manual case TC-VAL-010 |
| BC-S4-GW-04-UNKNOWN-PROVIDER-ERROR-TEST-EXPIRY | Y | Y | - | Y | - | Y | Y | - | - | - | Y | Buyer Add Card manual case TC-VAL-011 |
| BC-S4-GW-05-CVV-NOT-PROCESSED-TEST-VALUE | Y | Y | - | Y | - | Y | Y | - | - | - | Y | Buyer Add Card manual case TC-VAL-015 |
| BC-S4-GW-06-CVV-NO-MATCH-TEST-VALUE | Y | Y | - | Y | - | Y | Y | - | - | - | Y | Buyer Add Card manual case TC-VAL-016 |
| BC-S4-RETRY-01-CLICK-HERE-RETURNS-TO-THE-CARD-FORM | Y | Y | - | Y | - | Y | Y | Y | Y | - | Y | Buyer Add Card manual case TC-FUNC-014 |
| BC-S4-RETRY-02-NO-ON-THE-RETRY-CONFIRMATION-KEEPS-THE-VERIFICATION-SCREEN | Y | Y | - | Y | - | Y | Y | Y | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S5-ADD-01-ADD-CARD-END-TO-END-SAVES-AND-LISTS-THE-CARD | Y | - | - | Y | - | Y | Y | - | - | Y | Y | Buyer Add Card manual case TC-FUNC-005/007/008/009/010, TC-VAL-004/012/014/018 |
| BC-S5-ADD-02-SAME-CARD-CANNOT-BE-SAVED-TWICE | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S5-ADD-03-ADDING-A-CARD-LEAVES-THE-ACCOUNT-WITH-ONE-PRIMARY | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Add Card manual case TC-FUNC-011 |
| BC-S5-MULTI-01-AMEX-TEST-CARD-ACCEPTED | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Add Card manual case TC-VAL-005 |
| BC-S5-MULTI-02-SECOND-CARD-IN-ANOTHER-CURRENCY | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Add Card manual case TC-FUNC-012 |
| BC-S6-A11Y-01-DELETE-ICON-HAS-A-NAME-AND-THE-DIALOG-IS-KEYBOARD-REACHABLE | Y | - | Y | Y | - | Y | - | Y | Y | Y | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S6-DELETE-01-FAILED-DELETE-KEEPS-THE-CARD-AND-SAYS-SO | Y | Y | - | Y | - | Y | - | Y | - | Y | Y | Page-level gap review 2026-10-22 (no manual case) |
| BC-S6-SAVED-01-SAVED-CARD-SHOWS-BRAND-MASKED-NUMBER-BANK-AND-CURRENCY | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Add Card manual case TC-FUNC-010 |
| BC-S6-SAVED-02-FIRST-CARD-IS-PRIMARY | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Add Card manual case TC-FUNC-011 |
| BC-S6-SAVED-03-FULL-CARD-NUMBER-AND-CVV-ARE-NEVER-SHOWN | Y | Y | - | Y | - | Y | - | - | - | Y | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S1-COLS-01-SAME-COLUMNS-FOR-EVERY-TILE | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_012 |
| BP-S1-GRID-01-SUPPLIER-NAME-OPENS-A-QUICK-VIEW-OF-THAT-INVOICE | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S1-GRID-02-QUICK-VIEW-CLOSES-WITH-ITS-CLOSE-BUTTON | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S1-GRID-03-QUICK-VIEW-CLOSES-WITH-ESC-OR-A-CLICK-OUTSIDE | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S1-SRCH-01-CASE-DOES-NOT-MATTER-IN-THE-SEARCH | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S1-SRCH-02-SEARCH-BY-STATUS-WORD-LISTS-ONLY-THAT-STATUS | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_015 |
| BP-S1-SRCH-03-WHITESPACE-ONLY-SEARCH-DOES-NOT-BREAK-THE-GRID | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S1-SRCH-04-VERY-LONG-SEARCH-TEXT-GIVES-AN-EMPTY-GRID | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S1-TILE-01-DEFAULT-VIEW-LISTS-EVERY-INVOICE-OF-THE-ENTITY | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_002 |
| BP-S1-TILE-02-COUNT-SETTLED-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO | Y | Y | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_003 |
| BP-S1-TILE-02-SETTLED-TILE-FILTERS-THE-GRID-TO-ITS-STATUS | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_003 |
| BP-S1-TILE-03-COUNT-PARTIALLY-SETTLED-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO | Y | Y | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_004 |
| BP-S1-TILE-03-PARTIALLY-SETTLED-TILE-FILTERS-THE-GRID-TO-ITS-STATUS | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_004 |
| BP-S1-TILE-04-COUNT-OFFLINE-SETTLED-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO | Y | Y | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_005 |
| BP-S1-TILE-04-OFFLINE-SETTLED-TILE-FILTERS-THE-GRID-TO-ITS-STATUS | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_005 |
| BP-S1-TILE-05-COUNT-OUTSTANDING-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO | Y | Y | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_006 |
| BP-S1-TILE-05-OUTSTANDING-TILE-FILTERS-THE-GRID-TO-ITS-STATUS | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_006 |
| BP-S1-TILE-06-OVERDUE-TILE-FILTERS-TO-INVOICES-PAST-THEIR-DUE-DATE | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_007 |
| BP-S1-TILE-07-COUNT-OVERDUE-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO | Y | Y | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_007 |
| BP-S1-TILE-08-CLICKING-A-TILE-AGAIN-OR-ANOTHER-TILE-CHANGES-THE-FILTER | Y | - | - | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S1-TILE-09-AMOUNT-TILES-DO-NOT-CHANGE-THE-GRID | Y | - | Y | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S10-BULK-01-INVENTED-INVOICES-ARE-REJECTED-UP-FRONT-WITH-A-REASON | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_070, TC_PAY_077 |
| BP-S10-BULK-02-DOWNLOAD-CSV-HOLDS-THE-REJECTED-ROWS | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_078 |
| BP-S10-BULK-03-UPLOAD-ANOTHER-FILE-STARTS-OVER-AND-ACCEPTS-A-CORRECTED-FILE | Y | - | - | Y | - | Y | Y | - | - | - | Y | Buyer Payable manual case TC_PAY_079 |
| BP-S10-BULK-04-GO-TO-PAYABLES-RETURNS-TO-THE-GRID | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_075 |
| BP-S10-BULK-05-FILE-WITHOUT-THE-INVOICE-NUMBER-COLUMN-IS-REFUSED-CLEARLY | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_082 |
| BP-S10-BULK-06-BAD-AMOUNT-AND-DATE-FORMATS-GIVE-ROW-LEVEL-REASONS | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_083 |
| BP-S10-BULK-07-HEADER-ONLY-FILE-IS-HANDLED-WITH-A-MESSAGE | Y | - | Y | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_081 |
| BP-S10-BULK-08-INVENTED-INVOICES-LEAVE-EVERY-REAL-INVOICE-UNCHANGED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S11-FILT-01-SEARCH-DOES-NOT-MATCH-DATES | Y | - | Y | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_015 |
| BP-S11-FILT-02-SEARCH-DOES-NOT-MATCH-AMOUNTS | Y | - | Y | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_015 |
| BP-S11-FILT-03-SEARCH-IS-CLEARED-OR-KEPT-WHEN-A-TILE-IS-CLICKED | Y | - | Y | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S11-NAV-01-CLICKING-A-PAGE-NUMBER-JUMPS-TO-THAT-PAGE | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_019 |
| BP-S11-NAV-02-LAST-PAGE-DISABLES-NEXT-AND-LAST | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_020 |
| BP-S11-NAV-03-FIRST-PAGE-DISABLES-FIRST-AND-PREVIOUS | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_020 |
| BP-S11-NAV-04-CHANGING-THE-PAGE-SIZE-RETURNS-TO-THE-FIRST-PAGE | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S11-NAV-05-TILE-FILTER-IS-KEPT-WHEN-THE-PAGE-CHANGES | Y | - | - | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S11-NAV-06-LAST-PAGE-OF-A-TILE-ENDS-AT-ITS-TOTAL | Y | - | Y | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S11-NAV-07-PAGING-INSIDE-A-SEARCH-STAYS-INSIDE-THE-SEARCH | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S11-SIZE-010-PAGE-SIZE-10-SHOWS-THAT-MANY-ROWS | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_018 |
| BP-S11-SIZE-020-PAGE-SIZE-20-SHOWS-THAT-MANY-ROWS | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_018 |
| BP-S11-SIZE-050-PAGE-SIZE-50-SHOWS-THAT-MANY-ROWS | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_018 |
| BP-S11-SIZE-100-PAGE-SIZE-100-SHOWS-THAT-MANY-ROWS | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_018 |
| BP-S11-SORT-01-INVOICE-NUMBER | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S11-SORT-02-DUE-DATE | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S11-SORT-03-PAYMENT-STATUS | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S11-SORT-04-BUSINESS-NAME | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S11-SORT-05-INVOICE-AMOUNT-FIRST-CLICK-SORTS-ASCENDING | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S11-SORT-06-INVOICE-AMOUNT-SECOND-CLICK-SORTS-DESCENDING | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S11-SORT-07-AMOUNT-SORT-COVERS-EVERY-INVOICE-NOT-ONLY-THE-VISIBLE-PAGE | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S12-BULK-14-INVOICE-PAST-ITS-THRESHOLD-DATE-IS-NOT-PAID-BY-A-BULK-FILE | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S12-BULK-15-PAYMENT-AMOUNT-ABOVE-THE-INVOICE-AMOUNT-IS-NOT-ACCEPTED-AND-NOTHING-IS | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S12-BULK-16-WRONG-SUPPLIER-NAME-IN-THE-FILE-IS-NOT-PAID | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S12-BULK-17-WRONG-BUYER-UNIQUE-ID-IN-THE-FILE-IS-NOT-PAID | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S12-BULK-18-WRONG-PAYMENT-CURRENCY-IN-THE-FILE-IS-NOT-PAID | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S12-BULK-19-WRONG-INVOICE-DATE-IN-THE-FILE-IS-NOT-PAID | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S12-BULK-20-PAYMENT-AMOUNT-OF-ZERO-IS-NOT-PAID | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S12-BULK-21-NON-NUMERIC-PAYMENT-AMOUNT-IS-NOT-PAID | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S12-BULK-22-NEGATIVE-PAYMENT-AMOUNT-IS-NOT-PAID | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S12-BULK-23-TWO-INVOICES-IN-ONE-FILE-WITH-A-BOM-AND-WINDOWS-LINE-ENDINGS-ARE-BOTH- | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_074, TC_PAY_080 |
| BP-S12-BULK-24-PARTIAL-PAYMENT-OF-5-ON-A-10-AED-INVOICE-LEAVES-THE-INVOICE-PARTLY-PAI | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S12-BULK-25-PAYING-THE-REMAINING-5-OF-A-PARTLY-PAID-INVOICE-COMPLETES-IT | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S12-BULK-26-THE-SAME-INVOICE-TWICE-IN-ONE-FILE-IS-PAID-ONCE-ONLY | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S12-BULK-27-A-FILE-WITH-A-VALID-INVOICE-AN-INVENTED-INVOICE-AND-AN-OVER-AMOUNT-ROW | Y | - | Y | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_084; replaces NE BP-S10-BULK-12 |
| BP-S12-BULK-28-AN-INVOICE-THAT-IS-ALREADY-PAID-IS-NOT-PAID-AGAIN-BY-A-SECOND-FILE | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_076; replaces NE BP-S10-BULK-13 |
| BP-S12-BULK-29-END-TO-END-PAYABLES-PAY-INVOICES-IN-BULK-UPLOAD-GENERATE-PROCESSING-SU | Y | - | - | Y | - | Y | Y | - | - | - | Y | Buyer Payable manual case end to end: TC_PAY_070..074, TC_PAY_080 |
| BP-S12-BULK-30-WITHOUT-A-SAVED-CARD-THE-BULK-UPLOAD-PAGE-ASKS-FOR-A-CARD-FIRST | Y | Y | - | Y | - | Y | Y | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S13-AFTERPAY-01-BULK-PAID-INVOICE-ROW-AND-TRACKER | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S13-AFTERPAY-01-CARD-PAID-INVOICE-ROW-AND-TRACKER | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S13-AFTERPAY-01-TWO-PAID-INVOICE-ROW-AND-TRACKER | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S13-AFTERPAY-02-SETTLED-DATE-IS-FILLED-FOR-INVOICES-PAID-IN-THE-APP | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S13-PDFPAY-01-OPEN-THE-INVOICE-PDF-CLICK-HERE-TO-PAY-AND-PAY-WITH-THE-TEST-CARD | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_030, TC_PAY_048..051 (owner scenario: open invoice PDF |
| BP-S13-PDFPAY-02-PDF-OF-A-PAID-INVOICE-HAS-NO-PAY-BUTTON | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S13-PDFPAY-03-PDF-OF-A-REJECTED-INVOICE-HAS-NO-PAY-BUTTON | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S13-PDFPAY-04-PDF-MATCHES-THE-INVOICE-DATA | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_030 (PDF content equals the service data) |
| BP-S14-MAKEPAY-01-MAKE-PAYMENT-ASKS-FOR-CONFIRMATION-THAT-THE-SAVED-CARD-WILL-BE-CHARGED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S14-MAKEPAY-02-AFTER-PROCEED-THE-SELECT-AMOUNT-TO-PAY-DIALOG-SHOWS-THE-INVOICE-NUMBER | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S14-MAKEPAY-03-CHOOSING-PAY-FULL-AMOUNT-ENABLES-MAKE-PAYMENT-AND-ASKS-FOR-NO-AMOUNT-O | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S14-MAKEPAY-04-MAKE-PAYMENT-PROCEED-PAYS-THE-INVOICE-WITH-THE-SAVED-CARD | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S14-MAKEPAY-05-MAKE-PAYMENT-PROCEED-PARTIAL-AMOUNT-5-WITH-A-REASON-PAYS-5-OF-THE-10-A | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S14-MAKEPAY-06-MAKE-PAYMENT-PAY-FULL-AMOUNT-ON-A-PARTIALLY-PAID-INVOICE-PAYS-THE-REMA | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S14-MAKEPAY-07-MAKE-PAYMENT-ON-AN-INVOICE-PAST-ITS-THRESHOLD-IS-REFUSED-AND-THE-INVOI | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case owner rule: no payment after the threshold days (corrected 2026-10-31) |
| BP-S14-MAKEPAY-08-WITHOUT-A-SAVED-CARD-MAKE-PAYMENT-OPENS-THE-CARD-PAGE-AND-A-DENIED-CARD-PAYS-NOTHING | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S14-MAKEPAY-09-WITHOUT-A-SAVED-CARD-PAY-WITH-THE-TEST-CARD-ON-THE-CARD-PAGE-MAKES-THE-INVOICE-PAID | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S14-MENU-01-THE-THREE-DOT-MENU-OF-A-PENDING-INVOICE-WITHIN-ITS-THRESHOLD-OFFERS-MA | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S14-MENU-02-THE-THREE-DOT-MENU-OF-A-PARTIALLY-PAID-INVOICE-OFFERS-MAKE-PAYMENT-AND | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S14-MENU-03-THE-THREE-DOT-MENU-OF-A-PAID-REJECTED-DISPUTED-WITHDRAWN-PAID-OFFLINE- | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S14-MENU-04-A-PENDING-INVOICE-PAST-ITS-THRESHOLD-OFFERS-THE-SAME-MENU-AS-ONE-WITHIN-IT | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case owner rule: no payment after the threshold days |
| BP-S14-MENU-05-THE-THREE-DOT-MENU-CLOSES-WHEN-THE-DOTS-ARE-CLICKED-AGAIN | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S14-MENU-06-THE-DOWNLOAD-BUTTON-OF-THE-ACTION-COLUMN-AND-THE-DOWNLOAD-ITEM-OF-THE- | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_025 |
| BP-S14-PARTIAL-01-PARTIAL-AMOUNTS-0-A-NEGATIVE-MORE-THAN-THE-DUE-AMOUNT-10-5-AND-0-01-AR | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S14-PARTIAL-02-PARTIAL-PAYMENT-NEEDS-A-REASON-OF-AT-LEAST-15-CHARACTERS-EMPTY-SHOWS-R | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S14-PARTIAL-03-A-PARTIAL-AMOUNT-WITH-THREE-DECIMALS-5-555-IS-REFUSED-BECAUSE-AN-AMOUN | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S14-REJECT-01-REJECT-INVOICE-FROM-THE-THREE-DOT-MENU-THE-REASON-DIALOG-CAN-BE-CANCEL | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_020..024 (menu route) |
| BP-S15-EXP-01-EXPORT-TO-EXCEL-DOWNLOADS-INVOICES-XLSX-WITH-THE-24-INVOICE-COLUMNS-AN | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_027 |
| BP-S15-EXP-02-EXPORT-TO-EXCEL-FOLLOWS-THE-SEARCH-BOX-ONLY-THE-INVOICES-THE-GRID-LIST | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S15-EXP-03-EXPORT-TO-EXCEL-GIVES-THE-SAME-VALUES-AS-THE-SERVICE-FOR-AN-INVOICE-NU | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S15-EXP-04-IN-THE-EXCEL-FILE-THE-AMOUNT-COLUMNS-OFFLINE-SETTLED-ONLINE-PAID-RECON | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S15-EXP-05-EXPORT-TO-EXCEL-WITH-A-TILE-CHOSEN-EXPORTS-THE-ROWS-OF-THAT-TILE-PARTI | Y | - | Y | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S15-EXP-06-EXPORT-TO-PDF-DOWNLOADS-INVOICES-PDF-THAT-OPENS-AND-LISTS-THE-INVOICES | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_028 |
| BP-S15-EXP-07-THE-CURRENCY-BUTTON-SHOWS-THE-ENTITY-CURRENCY-AED-AND-THE-PAGE-LISTS-O | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S16-INFO-01-THE-INFO-ICON-OF-AN-INVOICE-WITH-A-COMMENT-SHOWS-THAT-COMMENT | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S16-LINK-01-THE-PAY-LINK-OF-A-PENDING-INVOICE-CAN-BE-OPENED-TWICE-TWO-VISITORS-AND | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S16-LINK-02-THE-PAY-LINK-OF-A-PARTIALLY-PAID-INVOICE-THAT-IS-PAST-ITS-THRESHOLD-IS | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S16-PART-01-THREE-PARTIAL-PAYMENTS-THROUGH-MAKE-PAYMENT-3-3-THEN-THE-REST-MOVE-THE | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S16-PART-02-A-BULK-PAYMENT-FILE-PAYS-THE-REMAINING-5-OF-AN-INVOICE-THAT-WAS-PARTLY | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S16-PART-03-TWO-MAKE-PAYMENT-ATTEMPTS-AT-THE-SAME-TIME-ON-ONE-INVOICE-CHARGE-IT-ON | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S16-REJ-01-SELECTING-TWO-PENDING-INVOICES-AND-PRESSING-INVOICE-REJECT-REJECTS-BOT | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_020..024 (several rows) |
| BP-S16-REJ-02-REJECT-INVOICE-FROM-THE-THREE-DOT-MENU-WITH-THE-REASON-OTHERS-NEEDS-A- | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_022 (menu route) |
| BP-S16-UI-01-ON-A-PHONE-SIZE-SCREEN-390-WIDE-THE-THREE-DOT-BUTTON-OF-THE-ACTION-COL | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S16-UI-02-KEYBOARD-ONLY-THE-THREE-DOT-BUTTON-CAN-BE-REACHED-WITH-TAB-AND-OPENED- | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S17-CARD-01-WITHOUT-A-SAVED-CARD-THE-DASHBOARD-SHOWS-THE-PENNY-TRANSACTION-BANNER | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S17-FILE-01-A-CSV-WHOSE-HEADER-HAS-THE-WRONG-COLUMNS-IS-REFUSED-WITH-CSV-HEADER-CO | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S17-FILE-02-A-CSV-WITH-THE-HEADER-ONLY-IS-REFUSED-THE-FILE-HAS-THE-COLUMN-HEADERS- | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S17-FILE-03-AN-EMPTY-CSV-IS-REFUSED-AT-THE-SCAN-NO-FILE-WAS-RECEIVED-OR-THE-FILE-I | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S17-FILE-04-A-TEXT-FILE-AND-A-PDF-ARE-REFUSED-ON-THE-PAGE-INVALID-FILE-TYPE-ONLY-C | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S17-FILE-05-A-FILE-LARGER-THAN-10-MB-IS-REFUSED | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S17-FILE-06-A-FILE-OF-200-INVENTED-INVOICE-ROWS-IS-PROCESSED-AND-ALL-200-ARE-LISTE | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S17-NE-DISC-01-MAKE-PAYMENT-ON-A-DISCOUNTED-INVOICE-SHOWS-THE-DISCOUNTED-AMOUNT | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S17-NE-PSP-01-A-DECLINED-CARD-AND-A-PAYMENT-SERVICE-OUTAGE-ARE-REPORTED-AND-NOTHING-IS-PAID | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S18-FX-01-MAKE-PAYMENT-MOVES-THE-AMOUNT-TILES-AND-THE-DASHBOARD-BY-THE-AMOUNT-PAID | Y | - | - | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S18-FX-02-MPA-THE-TRACKER-OF-AN-INVOICE-PAID-WITH-MAKE-PAYMENT-IN-FULL | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S18-FX-02-MPC-THE-TRACKER-OF-AN-INVOICE-PAID-WITH-MAKE-PAYMENT-IN-TWO-PARTS | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S18-FX-03-EXCEL-EXPORT-OF-INVOICES-PAID-WITH-MAKE-PAYMENT-SHOWS-PAID-PENDING-STATUS-AND-PAYMENT-DATE | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S18-FX-04-DASHBOARD-FIGURES-AGREE-WITH-THE-PAYABLES-PAGE-FOR-PAYMENTS-MADE-WITH-MAKE-PAYMENT | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S18-FX-05-THE-SUPPLIER-SEES-THE-INVOICES-THE-BUYER-PAID-WITH-MAKE-PAYMENT-AS-PAID | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S18-FX-06-A-PAYMENT-MADE-WITH-MAKE-PAYMENT-LEAVES-A-NOTIFICATION-FOR-THE-BUYER | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-01-THE-SIDE-MENU-ENTRY-BEYOND-THRESHOLD-OPENS-THE-PAGE-PAY-INVOICES-BEYOND- | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-02-THE-BEYOND-THRESHOLD-GRID-HAS-THE-14-COLUMNS-OF-THE-PAGE-WITH-BALANCE-AM | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-03-EVERY-INVOICE-LISTED-UNDER-BEYOND-THRESHOLD-IS-UNPAID-AND-PAST-ITS-THRES | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-04-BEYOND-THRESHOLD-LISTS-EXACTLY-THE-UNPAID-INVOICES-OF-THE-PAY-INVOICES-P | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-05-THE-TOTAL-OF-THE-BEYOND-THRESHOLD-LIST-SHOWING-1-TO-10-OF-N-EQUALS-THE-N | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-06-ON-BEYOND-THRESHOLD-THE-OUTSTANDING-OVERDUE-AND-PARTIALLY-SETTLED-TILES- | Y | - | - | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-07-THE-INVOICES-SETTLED-TILE-OF-BEYOND-THRESHOLD-FILTERS-TO-AN-EMPTY-LIST-T | Y | - | Y | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-08-SEARCHING-ON-BEYOND-THRESHOLD-BY-AN-INVOICE-NUMBER-LISTS-THAT-INVOICE-ON | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-09-BEYOND-THRESHOLD-CHOOSING-20-ROWS-PER-PAGE-SHOWS-SHOWING-1-TO-20-AND-REA | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-09B-BEYOND-THRESHOLD-NEXT-MOVES-TO-ROWS-11-TO-20-WITH-OTHER-INVOICES-PREVIOU | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-10-THE-THREE-DOT-MENU-ON-BEYOND-THRESHOLD-PENDING-OFFERS-MAKE-PAYMENT-AND-R | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-11-MAKE-PAYMENT-ON-A-PENDING-OR-PARTIALLY-PAID-INVOICE-OF-BEYOND-THRESHOLD- | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-12-REJECT-INVOICE-ON-BEYOND-THRESHOLD-OPENS-THE-REASON-DIALOG-CANCEL-REJECT | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-13-EXPORT-TO-EXCEL-ON-BEYOND-THRESHOLD-DOWNLOADS-INVOICES-XLSX-WITH-ONE-ROW | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-13B-THE-INVOICE-NUMBERS-IN-THE-EXCEL-EXPORT-OF-BEYOND-THRESHOLD-ARE-THE-INVO | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-14-EXPORT-TO-PDF-ON-BEYOND-THRESHOLD-DOWNLOADS-INVOICES-PDF | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-15-ON-BEYOND-THRESHOLD-THE-HEADER-CHECKBOX-TICKS-EVERY-ROW-OF-THE-PAGE-AND- | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-16-OPENING-THE-BEYOND-THRESHOLD-ADDRESS-WITHOUT-BEING-SIGNED-IN-GOES-TO-THE | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-17-RELOADING-THE-BEYOND-THRESHOLD-PAGE-KEEPS-THE-BEYOND-THRESHOLD-LIST-NOT- | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-18-AN-INVOICE-THAT-WAS-PAST-ITS-THRESHOLD-AND-HAS-BEEN-PAID-MPB-IS-NOT-LIST | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S19-BEY-19-CLICKING-THE-INVOICE-AMOUNT-HEADING-ON-BEYOND-THRESHOLD-SORTS-THE-WHOLE- | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S2-DL-01-DOWNLOAD-EXPORTS-THE-TICKED-INVOICE | Y | - | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_027 |
| BP-S2-DL-02-DOWNLOAD-OF-THREE-INVOICES-HOLDS-ALL-THREE | Y | - | - | Y | - | Y | Y | - | - | Y | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S2-DL-03-DOWNLOAD-WORKS-FOR-A-SETTLED-INVOICE-TOO | Y | - | - | Y | - | Y | Y | - | - | Y | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S2-REJ-01-REASON-TYPE-LIST-HAS-THE-SIX-DOCUMENTED-REASONS | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_029 |
| BP-S2-REJ-02-CANCEL-ON-THE-REJECT-DIALOG-CHANGES-NOTHING | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_026 |
| BP-S2-REJ-03-REJECT-STAYS-DISABLED-UNTIL-A-REASON-IS-CHOSEN | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_023 |
| BP-S2-REJ-04-REJECT-ASKS-FOR-CONFIRMATION-WITH-PROCEED-AND-CANCEL | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_024 |
| BP-S2-REJ-05-CANCEL-ON-THE-CONFIRMATION-SENDS-NOTHING | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_026 |
| BP-S2-REJ-06-PROCEED-SENDS-ONE-REJECTION-WITH-THE-INVOICE-AND-REASON | Y | - | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_025 |
| BP-S2-REJ-07-SEVERAL-INVOICES-ARE-SENT-TOGETHER | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_022 |
| BP-S2-REJ-08-REJECT-IS-NOT-OFFERED-FOR-A-SETTLED-INVOICE | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_028 |
| BP-S2-REJ-09-REASON-OTHERS-NEEDS-A-WRITTEN-REMARK-BEFORE-REJECT | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S2-REJ-10-HEADER-CHECKBOX-DOES-NOT-OFFER-REJECT-FOR-SETTLED-OR-REJECTED-ROWS | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S2-REJ-11-HEADER-CHECKBOX-ON-PENDING-SENDS-THE-WHOLE-PAGE | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S2-REJ-12-OTHERS-REMARK-IS-SENT-AS-THE-REASON | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S2-REJ-13-REOPENED-REJECT-DIALOG-STARTS-EMPTY | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S2-SEL-01-SELECTING-A-PENDING-INVOICE-SHOWS-REJECT-AND-DOWNLOAD | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_021 |
| BP-S2-SEL-02-SELECTING-SEVERAL-PENDING-INVOICES-ENABLES-BULK-REJECT | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_022 |
| BP-S2-SEL-03-SELECTION-IS-CLEARED-WHEN-THE-PAGE-CHANGES | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S20-STAT-01-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-DISPUTED-INVOICE-AGREE- | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S20-STAT-02-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-AN-INVOICE-WHOSE-REJECTIO | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S20-STAT-03-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-REJECTED-INVOICE-AGREE- | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S20-STAT-04-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-WITHDRAWN-INVOICE-AGREE | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S20-STAT-05-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-AN-INVOICE-SETTLED-OFFLIN | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S20-STAT-06-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-PARTLY-SETTLED-OFFLINE- | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S20-STAT-07-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-DISCOUNTED-INVOICE-AGRE | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S20-STAT-08-THE-EXCEL-EXPORT-HOLDS-THE-AMOUNTS-OF-EVERY-STATUS-AS-THE-SERVICE-HAS-TH | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S20-STAT-09-THE-INVOICE-NUMBERS-IN-THE-EXCEL-EXPORT-OF-THE-PAY-INVOICES-PAGE-ARE-THE | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S21-NAV-01-RELOADING-THE-PAY-INVOICES-PAGE-AFTER-CHOOSING-THE-OUTSTANDING-TILE-AND- | Y | - | Y | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S21-NAV-02-BROWSER-BACK-FROM-THE-BULK-PAYMENT-PAGE-RETURNS-TO-THE-PAY-INVOICES-LIST | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S21-NAV-03-BROWSER-BACK-FROM-BEYOND-THRESHOLD-RETURNS-TO-THE-PAY-INVOICES-LIST-AND- | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S21-NAV-04-OPENING-AND-CLOSING-THE-QUICK-VIEW-AND-THE-INVOICE-TRACKER-KEEPS-THE-SEA | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S22-BATCH-01-RELOADING-THE-PAGE-WHILE-A-BATCH-IS-PROCESSING-DOES-NOT-STOP-OR-REPEAT-THE-PAYMENTS | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S22-BATCH-02-THE-SAME-FILE-UPLOADED-IN-TWO-TABS-AT-THE-SAME-TIME-PAYS-EACH-INVOICE-ONCE | Y | - | Y | Y | - | Y | Y | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S23-COL-01-EVERY-GRID-CELL-OF-THE-FIRST-TEN-ROWS-OF-FIVE-VIEWS-ALL-SETTLED-PARTIALL | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S23-DBL-01-DOUBLE-CLICKING-MAKE-PAYMENT-IN-THE-AMOUNT-DIALOG-SENDS-ONE-PAYMENT-REQU | Y | - | Y | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S23-FAULT-01-WHEN-THE-INVOICE-LIST-SERVICE-FAILS-500-AFTER-THE-PAGE-HAS-LOADED-CHOOSI | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S23-FAULT-02-WHEN-THE-SESSION-HAS-ENDED-WHILE-THE-PAGE-IS-OPEN-THE-NEXT-ACTION-TAKES- | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S23-NAV-01-EVERY-ENTRY-OF-THE-SIDE-MENU-OPENS-ITS-PAGE-FROM-PAY-INVOICES-DASHBOARD- | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S23-NAV-02-THE-TOGGLE-SIDEBAR-ICON-COLLAPSES-THE-SIDE-MENU-TO-ICONS-AND-A-SECOND-CL | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S23-NAV-03-THE-SIDE-MENU-SHOWS-THE-SIGNED-IN-ENTITY-AND-USER-PAY-INVOICES-IS-HIGHLI | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S23-NAV-04-THE-LOGOUT-ICON-ENDS-THE-SESSION-THE-SIGN-IN-PAGE-OPENS-AND-THE-PAY-INVO | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S23-NAV-05-ON-THE-PAY-INVOICES-IN-BULK-PAGE-THE-SIDE-MENU-KEEPS-PAY-INVOICES-HIGHLI | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S23-RESP-01-ON-A-TABLET-768-PX-WIDE-THE-PAGE-DOES-NOT-SCROLL-SIDEWAYS-THE-TILES-SEAR | Y | - | Y | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S23-RESP-02-ON-A-PHONE-390-PX-WIDE-THE-PAGE-DOES-NOT-SCROLL-SIDEWAYS-THE-TILES-SEARC | Y | - | Y | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S23-RESP-03-ON-A-SMALL-LAPTOP-1024-X-600-THE-PAGE-DOES-NOT-SCROLL-SIDEWAYS-THE-TILES | Y | - | Y | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S23-SEC-01-SCRIPT-SQL-STYLE-AND-WILDCARD-TEXT-IN-THE-SEARCH-BOX-IS-TREATED-AS-PLAIN | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S3-TAX-01-INVOICE-NUMBER-OPENS-THE-TAX-INVOICE-IN-A-NEW-TAB | Y | - | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_030 |
| BP-S3-TAX-02-PREVIEW-DATA-MATCHES-THE-GRID-ROW | Y | - | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_030, TC_PAY_033 |
| BP-S3-TAX-03-TOTAL-SETTLED-AND-PAYING-AMOUNTS-ADD-UP | Y | - | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_031 |
| BP-S3-TAX-04-PENDING-INVOICE-CARRIES-ITS-OWN-PAY-LINK-IN-THE-PDF | Y | - | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_035 |
| BP-S3-TAX-05-SETTLED-INVOICE-PDF-HAS-NO-PAY-LINK | Y | Y | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_036 |
| BP-S3-TAX-06-SETTLED-INVOICE-SERVICE-STOPS-GIVING-A-PAY-LINK | Y | Y | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_036 |
| BP-S4-UPL-01-UPLOAD-ENTRY-IS-IN-THE-SIDE-MENU-OF-EVERY-PAYABLES-VIEW | Y | - | - | Y | - | Y | Y | - | - | - | Y | Buyer Payable manual case TC_PAY_062 |
| BP-S4-UPL-02-VALID-CSV-IS-SCANNED-AND-ACCEPTED-FROM-THE-FILE-BROWSER | Y | - | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_065 |
| BP-S4-UPL-03-VALID-CSV-DROPPED-ON-THE-BOX-IS-ACCEPTED | Y | - | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_064 |
| BP-S4-UPL-04-SCAN-PROGRESS-IS-SHOWN-WHILE-THE-FILE-IS-CHECKED | Y | - | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_068 |
| BP-S4-UPL-05-VIRUS-TEST-FILE-IS-BLOCKED-WITH-A-CLEAR-MESSAGE | Y | Y | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_069 |
| BP-S4-UPL-06-SECOND-FILE-IS-REFUSED-UNTIL-THE-FIRST-IS-CLEARED | Y | Y | - | Y | - | Y | Y | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S4-UPL-07-CANCEL-UPLOAD-REMOVES-THE-FILE-AND-DISABLES-GENERATE | Y | - | - | Y | - | Y | Y | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S4-UPL-08-HEADER-ONLY-CSV-IS-ACCEPTED-BY-THE-SCAN | Y | - | Y | Y | - | Y | Y | - | - | - | Y | Buyer Payable manual case TC_PAY_081 |
| BP-S4-UPL-09-SAMPLE-TEMPLATE-HAS-THE-ELEVEN-DOCUMENTED-COLUMNS | Y | - | - | Y | - | Y | Y | - | - | - | Y | Buyer Payable manual case TC_PAY_063 |
| BP-S4-UPL-10-GENERATE-STAYS-DISABLED-WHILE-THE-SCAN-IS-STILL-RUNNING | Y | Y | - | Y | - | Y | Y | - | - | - | Y | Buyer Payable manual case TC_PAY_068, TC_PAY_071 |
| BP-S5-TRK-01-ACTION-OPENS-THE-INVOICE-TRACKER-OF-THAT-ROW | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S5-TRK-02-PAID-INVOICE-HISTORY-SHOWS-THE-FULL-PAYMENT | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S5-TRK-03-PARTIAL-PAYMENT-HISTORY-SHOWS-THE-PART-AMOUNT | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S5-TRK-04-OFFLINE-PAYMENT-HISTORY-SAYS-PAID-OFFLINE | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S5-TRK-05-REJECTED-INVOICE-HISTORY-SHOWS-THE-REASON | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S5-TRK-06-TRACKER-CLOSES-WITH-ITS-CLOSE-ICON | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S5-TRK-07-TRACKER-CLOSES-WITH-ESC-AND-ITS-CLOSE-ICON-HAS-A-NAME | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S6-010-SUMMARY-TILES-REFRESH-TO-REFLECT-A-DIFFERENT-BUYER-ENTITY | Y | Y | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_010 (second entity Milton Buyers - Sydney added 2026-11-03; it has no invoices) |
| BP-S6-032-ZOOM-PRINT-STYLE-CONTROLS-WORK-CORRECTLY-ON-THE-TAX | Y | - | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_032 |
| BP-S6-046-CORRECT-CARD-BRAND-ICON-DISPLAYS-BASED-ON-ENTERED-CARD | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_046 |
| BP-S6-054-AN-EXPIRED-CARD-RESPONSE-IS-HANDLED-WITH-THE-CORRECT | Y | Y | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_054 (Geidea test values from docs.geidea.net/docs/test-cards; needs BP_GEIDEA_FAIL=yes) |
| BP-S6-055-A-PROVIDER-CONNECTION-TIMEOUT-IS-HANDLED-GRACEFULLY | Y | Y | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_055 (Geidea test values from docs.geidea.net/docs/test-cards; needs BP_GEIDEA_FAIL=yes) |
| BP-S6-056-AN-UNSPECIFIED-PROVIDER-FAILURE-IS-HANDLED-GRACEFULLY | Y | Y | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_056 (Geidea test values from docs.geidea.net/docs/test-cards; needs BP_GEIDEA_FAIL=yes) |
| BP-S6-057-AN-UNKNOWN-PROVIDER-ERROR-IS-HANDLED-GRACEFULLY | Y | Y | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_057 (Geidea test values from docs.geidea.net/docs/test-cards; needs BP_GEIDEA_FAIL=yes) |
| BP-S6-058-A-CVV-NO-MATCH-RESPONSE-BLOCKS-THE-PAYMENT | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_058 (Geidea test values from docs.geidea.net/docs/test-cards; needs BP_GEIDEA_FAIL=yes) |
| BP-S6-059-A-CVV-NOT-PROCESSED-RESPONSE-IS-HANDLED-WITHOUT-A | Y | Y | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_059 (Geidea test values from docs.geidea.net/docs/test-cards; needs BP_GEIDEA_FAIL=yes) |
| BP-S7-E2E-01-GRID-QUICK-VIEW-AND-TRACKER-AGREE-FOR-ONE-INVOICE | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S7-E2E-02-TILE-THEN-SEARCH-NARROWS-WITHIN-THE-TILE | Y | - | - | Y | - | Y | - | - | Y | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S7-E2E-03-TICK-DOWNLOAD-UNTICK-AND-CANCEL-REJECT-LEAVES-NOTHING-CHANGED | Y | - | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S8-3DS-01-NOT-AUTHENTICATED-DOES-NOT-PAY | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_053 |
| BP-S8-3DS-02-AUTHENTICATION-UNAVAILABLE-DOES-NOT-PAY | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_057 |
| BP-S8-3DS-03-CLOSING-THE-BROWSER-DURING-3DS-LEAVES-THE-INVOICE-PAYABLE | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_060 |
| BP-S8-3DS-04-DECLINED-TEST-EXPIRY-DOES-NOT-PAY | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_053 |
| BP-S8-LATE-01-PRODUBAI-AIRLINES-WHOLE-AMOUNT | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S8-LATE-02-ANOTHER-SUPPLIER | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S8-LATE-03-PART-PAID-INVOICE | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S8-LATE-04-PAST-THRESHOLD-INVOICE-STILL-CARRIES-A-PAY-LINK | Y | Y | - | Y | - | Y | - | - | - | - | Y | Page-level gap review 2026-10-22 (no manual case) |
| BP-S8-PAY-01-PENDING-INVOICE-IS-STILL-WITHIN-ITS-THRESHOLD | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_035 |
| BP-S8-PAY-02-PAY-PAGE-HEADER-SHOWS-THE-INVOICE | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_037 |
| BP-S8-PAY-03-PAY-PAGE-AMOUNT-TILES-ARE-RIGHT | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_038, TC_PAY_061 |
| BP-S8-PAY-04-PAY-BUTTON-NAMES-THE-EXACT-AMOUNT-AND-CURRENCY | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_039 |
| BP-S8-PAY-05-EMPTY-CARD-NUMBER-IS-NOT-SUBMITTED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_040 |
| BP-S8-PAY-06-EMPTY-EXPIRY-IS-NOT-SUBMITTED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_042 |
| BP-S8-PAY-07-EMPTY-CVV-IS-NOT-SUBMITTED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_044 |
| BP-S8-PAY-08-EMPTY-NAME-ON-CARD-IS-NOT-SUBMITTED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_045 |
| BP-S8-PAY-09-INCOMPLETE-CARD-NUMBER-SHOWS-A-MESSAGE | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_041 |
| BP-S8-PAY-10-PAST-EXPIRY-IS-REFUSED | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_043 |
| BP-S8-PAY-11-CVV-IS-MASKED-AND-LIMITED-TO-DIGITS | Y | - | Y | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_044 |
| BP-S8-PAY-12-CANCEL-LEAVES-WITHOUT-CHARGING | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_047 |
| BP-S8-PAY-20-PAY-WITH-THE-TEST-CARD-WITHIN-THE-THRESHOLD-IS-APPROVED | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_048, TC_PAY_049 |
| BP-S8-PAY-21-AFTER-PAYMENT-THE-INVOICE-IS-PAID-WITH-NOTHING-LEFT | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_052 |
| BP-S8-PAY-22-PAID-INVOICE-LISTS-UNDER-THE-SETTLED-TILE-AND-NOT-OUTSTANDING | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_052 |
| BP-S8-PAY-23-TRACKER-SHOWS-THE-PAYMENT | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_052 |
| BP-S8-PAY-24-SETTLED-AND-OUTSTANDING-TILES-STILL-ADD-UP-AFTER-THE-PAYMENT | Y | - | - | Y | - | Y | - | - | Y | - | Y | Buyer Payable manual case TC_PAY_052 |
| BP-S8-PAY-30-PAID-INVOICE-CANNOT-BE-PAID-AGAIN-FROM-ITS-LINK | Y | Y | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_036 |
| BP-S9-REJ-01-REAL-REJECT-WITH-REASON-RATE-DISPUTE | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_022, TC_PAY_024 |
| BP-S9-REJ-02-REAL-REJECT-WITH-REASON-WEIGHT-DISPUTE | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_022, TC_PAY_024 |
| BP-S9-REJ-03-REAL-REJECT-WITH-REASON-CASS-SHIPMENT | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_022, TC_PAY_024 |
| BP-S9-REJ-04-REAL-REJECT-WITH-REASON-SERVICE-NOT-REQUESTED | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_022, TC_PAY_024 |
| BP-S9-REJ-05-REAL-REJECT-WITH-REASON-DELIVERY-NOT-COMPLETE | Y | - | - | Y | - | Y | - | - | - | - | Y | Buyer Payable manual case TC_PAY_022, TC_PAY_024 |
| BP-S9-REJ-06-REAL-REJECT-WITH-REASON-OTHERS | Y | - | - | Y | - | Y | Y | - | - | Y | Y | Buyer Payable manual case TC_PAY_022, TC_PAY_024 |
| IAN-BADGE-01-BUYER-BADGE-MATCHES-THE-UNREAD-COUNT | Y | - | - | Y | - | Y | - | - | Y | Y | Y | In-App Notification manual case TC_IAN_053 |
| IAN-BADGE-02-SUPPLIER-BADGE-MATCHES-THE-UNREAD-COUNT | Y | - | - | Y | - | Y | - | - | Y | Y | Y | In-App Notification manual case TC_IAN_053 |
| IAN-BADGE-03-NO-BADGE-WHEN-EVERYTHING-IS-READ | Y | - | Y | Y | - | Y | - | - | Y | Y | - | page-level review |
| IAN-BADGE-04-BADGE-SHOWS-ONE | Y | - | - | Y | - | Y | - | - | Y | Y | - | In-App Notification manual case TC_IAN_053 |
| IAN-BADGE-05-BADGE-SHOWS-99-AS-IS | Y | - | Y | Y | - | Y | - | - | Y | Y | - | page-level review |
| IAN-BADGE-06-BADGE-SHOWS-99-PLUS-AT-100 | Y | - | Y | Y | - | Y | - | - | Y | Y | - | page-level review |
| IAN-BADGE-07-BADGE-COUNTS-ONLY-UNREAD | Y | - | Y | Y | - | Y | - | - | Y | Y | - | page-level review |
| IAN-BADGE-08-BADGE-INCREMENTS-WHEN-A-NEW-NOTIFICATION-ARRIVES | Y | Y | - | Y | Y | Y | Y | - | Y | Y | - | In-App Notification manual case TC_IAN_053, TC_IAN_059 |
| IAN-BADGE-09-ZERO-LIST-ZERO-COUNT-HAS-NO-BADGE | Y | - | Y | Y | - | Y | - | - | Y | Y | - | page-level review |
| IAN-BELL-01-BUYER-BELL-IS-SHOWN-ON-THE-DASHBOARD | Y | - | - | - | - | - | - | - | Y | - | - | In-App Notification manual case TC_IAN_053 |
| IAN-BELL-02-SUPPLIER-BELL-IS-SHOWN-ON-THE-DASHBOARD | Y | - | - | - | - | - | - | - | Y | - | - | In-App Notification manual case TC_IAN_053 |
| IAN-BELL-03-NO-BELL-ON-THE-SIGN-IN-PAGE | Y | Y | - | Y | - | - | - | - | Y | - | - | page-level review |
| IAN-BELL-04-PANEL-OPENS-WITH-HEADING-AND-FILTERS | Y | - | - | - | - | Y | - | - | Y | - | - | In-App Notification manual case TC_IAN_054 |
| IAN-BELL-05-PANEL-CLOSES-ON-OUTSIDE-CLICK | Y | - | Y | - | - | Y | - | - | Y | - | - | page-level review |
| IAN-BELL-06-BELL-CLICK-TOGGLES-THE-PANEL | Y | - | Y | - | - | Y | - | - | Y | - | - | page-level review |
| IAN-DATA-01-INVOICE-RAISED-NOTIFIES-SUPPLIER-AND-BUYER | Y | - | - | - | - | Y | Y | - | - | Y | Y | In-App Notification manual case TC_IAN_019 |
| IAN-DATA-02-BUYER-INVOICE-NOTIFICATION-ASKS-FOR-PAYMENT-BEFORE-THRESHOLD | Y | - | - | Y | Y | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_021 |
| IAN-DATA-03-BUYER-GETS-INVOICE-DUE-REMINDERS | Y | Y | - | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_023 |
| IAN-DATA-04-NO-REMINDER-AFTER-AN-INVOICE-IS-FULLY-PAID | Y | Y | - | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_024 |
| IAN-DATA-05-WITHDRAWN-INVOICE-NOTIFIES-SUPPLIER-AND-BUYER | Y | Y | - | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_025 |
| IAN-DATA-06-REJECTION-REQUEST-NOTIFIES-SUPPLIER-AND-BUYER | Y | - | - | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_027 |
| IAN-DATA-07-DISPUTE-NOTIFIES-SUPPLIER-AND-BUYER | Y | - | - | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_029 |
| IAN-DATA-08-FINAL-REJECTION-NOTIFIES-SUPPLIER-AND-BUYER | Y | - | - | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_031 |
| IAN-DATA-09-OFFLINE-PAYMENT-NOTIFIES-THE-SUPPLIER | Y | - | - | Y | Y | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_035 |
| IAN-DATA-10-PAYMENT-NOTIFIES-SUPPLIER-AND-BUYER-WITH-THE-SAME-AMOUNT | Y | - | - | Y | Y | Y | Y | - | - | Y | Y | In-App Notification manual case TC_IAN_037 |
| IAN-DATA-11-PARTIAL-PAYMENT-SHOWS-THE-REMAINING-BALANCE | Y | Y | - | Y | Y | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_037 |
| IAN-DATA-12-FAILED-PAYMENT-RAISES-THE-FAILURE-NOTICE-NOT-A-PAID-NOTICE | Y | Y | - | Y | Y | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_038 |
| IAN-DATA-13-BUYER-IS-TOLD-WHY-THE-PAYMENT-FAILED | Y | Y | - | Y | Y | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_039 |
| IAN-DATA-14-RETRY-AFTER-A-FAILURE-GIVES-ONE-FAILED-AND-ONE-PAID | Y | Y | - | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_040 |
| IAN-DATA-15-SUPPLIER-ADDED-NOTIFIES-THE-BUYER-USER | Y | - | - | - | Y | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_044 |
| IAN-DATA-16-SUPPLIER-ADDED-NOTIFICATION-NAMES-THE-SUPPLIER | Y | Y | - | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_044 |
| IAN-DATA-17-SUPPLIER-SIDE-OF-AN-ADDED-SUPPLIER-IS-NOT-VISIBLE-TO-THE-BUYER | Y | Y | - | - | Y | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_044 |
| IAN-DATA-18-DOCUMENT-REMINDER-IS-ONE-PER-DAY-AND-COUNTS-UP | Y | - | - | Y | Y | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_041 |
| IAN-DATA-19-DOCUMENT-REMINDER-NAMES-THE-DOCUMENT-AND-BUSINESS | Y | - | - | Y | Y | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_041 |
| IAN-DATA-20-BUYER-LIST-IS-NEWEST-FIRST | Y | - | - | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_054 |
| IAN-DATA-21-SUPPLIER-LIST-IS-NEWEST-FIRST | Y | - | - | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_054 |
| IAN-DATA-22-BUYER-COUNTS-ADD-UP | Y | - | - | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_053 |
| IAN-DATA-23-SUPPLIER-COUNTS-ADD-UP | Y | - | - | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_053 |
| IAN-DATA-24-BUYER-NOTIFICATIONS-ARE-WELL-FORMED-AND-UNIQUE | Y | Y | - | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_062 |
| IAN-DATA-25-SUPPLIER-NOTIFICATIONS-ARE-WELL-FORMED-AND-UNIQUE | Y | Y | - | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_062 |
| IAN-DATA-26-AMOUNTS-IN-RECENT-NOTIFICATIONS-USE-TWO-DECIMALS-AND-THOUSANDS-SEPARATORS | Y | - | Y | Y | Y | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_062 |
| IAN-DATA-27-OLDER-AMOUNTS-ARE-WRITTEN-IN-THE-SAME-FORMAT | Y | - | Y | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_062 |
| IAN-DATA-28-REMINDER-NEVER-SAYS-A-NEGATIVE-NUMBER-OF-DAYS | Y | Y | - | - | - | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_023, TC_IAN_062 |
| IAN-E2E-01-BUYER-READS-FILTERS-AND-CLEARS-NOTIFICATIONS | Y | - | - | Y | - | - | Y | - | Y | Y | Y | In-App Notification manual case TC_IAN_053, TC_IAN_054, TC_IAN_055, TC_IAN_057 |
| IAN-E2E-02-SUPPLIER-WORKS-THE-BELL-ACROSS-PAGES | Y | - | - | Y | - | - | Y | - | Y | - | Y | In-App Notification manual case TC_IAN_053, TC_IAN_055 |
| IAN-E2E-03-REAL-BUYER-PANEL-MATCHES-THE-SERVER | Y | - | - | - | - | Y | Y | - | Y | - | Y | In-App Notification manual case TC_IAN_053, TC_IAN_054 |
| IAN-E2E-04-INVOICE-LIFECYCLE-NOTIFICATIONS-COME-IN-ORDER | Y | - | - | - | - | Y | Y | - | Y | - | Y | In-App Notification manual case TC_IAN_019, TC_IAN_021, TC_IAN_037 |
| IAN-ENT-01-CHANGING-ENTITY-SHOWS-THAT-ENTITYS-NOTIFICATIONS | Y | - | - | Y | Y | - | Y | - | Y | Y | - | In-App Notification manual case TC_IAN_061 |
| IAN-ENT-02-LIST-IS-REQUESTED-FOR-THE-SIGNED-IN-ENTITY-ONLY | Y | - | Y | Y | Y | - | Y | - | Y | Y | - | In-App Notification manual case TC_IAN_061 |
| IAN-ENT-03-SUPPLIER-LIST-IS-REQUESTED-FOR-THE-SIGNED-IN-ENTITY-ONLY | Y | - | Y | Y | Y | - | Y | - | Y | Y | - | In-App Notification manual case TC_IAN_061 |
| IAN-MOB-01-BELL-IS-SHOWN-ON-A-PHONE-SCREEN | Y | - | Y | - | - | - | - | - | Y | - | - | page-level review |
| IAN-MOB-02-PANEL-FITS-A-PHONE-SCREEN | Y | - | Y | - | - | Y | - | - | Y | - | - | page-level review |
| IAN-NE-001-ONBOARDING-SUBMITTED-NOTIFIES-REVIEW-TEAM | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_001 |
| IAN-NE-002-INVALID-ONBOARDING-RAISES-NO-NOTIFICATION | Y | Y | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_002 |
| IAN-NE-003-KYC-APPROVED-NOTIFIES-THE-SUBMITTER | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_003 |
| IAN-NE-004-KYC-SAVE-WITHOUT-STATUS-CHANGE-RAISES-NOTHING | Y | Y | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_004 |
| IAN-NE-005-KYC-REJECTED-NOTIFIES-THE-SUBMITTER | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_005 |
| IAN-NE-006-KYC-REJECTED-NOT-VISIBLE-TO-OTHER-ACCOUNTS | Y | Y | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_006 |
| IAN-NE-007-KYC-RESUBMISSION-NOTIFIES-THE-SUBMITTER | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_007 |
| IAN-NE-008-KYC-RESUBMISSION-TWICE-NO-SILENT-DUPLICATES | Y | Y | - | Y | Y | - | Y | - | - | Y | - | In-App Notification manual case TC_IAN_008 |
| IAN-NE-009-KYC-ON-HOLD-NOTIFIES-THE-SUBMITTER | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_009 |
| IAN-NE-010-NON-BACK-OFFICE-CANNOT-PLACE-KYC-ON-HOLD | Y | Y | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_010 |
| IAN-NE-011-QUICK-STATUS-REJECTED-RAISES-THE-SAME-NOTIFICATION | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_011 |
| IAN-NE-012-QUICK-STATUS-RESUBMISSION-RAISES-THE-SAME-NOTIFICATION | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_012 |
| IAN-NE-013-QUICK-STATUS-UNAUTHORISED-ROLE-IS-BLOCKED | Y | Y | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_013 |
| IAN-NE-014-QUICK-STATUS-UNSUPPORTED-STATUS-IS-REJECTED | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_014 |
| IAN-NE-015-PSP-BANK-APPROVED-NOTIFIES-THE-SUPPLIER | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_015 |
| IAN-NE-016-PSP-BANK-REJECTED-NOTIFIES-THE-SUPPLIER | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_016 |
| IAN-NE-017-PSP-REJECTED-NOT-VISIBLE-TO-THE-BUYER | Y | Y | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_017 |
| IAN-NE-018-FAILED-ADMIN-ACTION-RAISES-NO-NOTIFICATION | Y | Y | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_018 |
| IAN-NE-020-INVALID-INVOICE-RAISES-NO-NOTIFICATION | Y | Y | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_020 |
| IAN-NE-022-NO-INVOICE-RECEIVED-BEFORE-THE-PDF-IS-READY | Y | Y | - | Y | - | - | - | - | - | Y | - | In-App Notification manual case TC_IAN_022 |
| IAN-NE-026-PAID-INVOICE-CANNOT-BE-WITHDRAWN | Y | Y | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_026 |
| IAN-NE-028-BUYER-CANNOT-REJECT-ANOTHER-BUYERS-INVOICE | Y | Y | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_028 |
| IAN-NE-030-DISPUTE-AFTER-FINAL-REJECTION-IS-BLOCKED | Y | Y | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_030 |
| IAN-NE-032-STALE-REJECTION-DOES-NOT-REFIRE-FINAL-NOTICE | Y | Y | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_032 |
| IAN-NE-033-REINSTATE-NOTIFIES-BUYER-AND-SUPPLIER | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_033 |
| IAN-NE-034-REINSTATE-ON-AN-ACTIVE-INVOICE-IS-BLOCKED | Y | Y | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_034 |
| IAN-NE-036-INVALID-OFFLINE-PAYMENT-RAISES-NO-NOTIFICATION | Y | Y | - | Y | Y | - | Y | - | - | Y | - | In-App Notification manual case TC_IAN_036 |
| IAN-NE-041-DOCUMENT-EXPIRY-REMINDER-AT-EACH-THRESHOLD | Y | - | - | Y | Y | - | Y | - | - | Y | - | In-App Notification manual case TC_IAN_041 |
| IAN-NE-042-NO-REMINDER-FOR-A-RENEWED-DOCUMENT | Y | Y | - | Y | Y | - | Y | - | - | Y | - | In-App Notification manual case TC_IAN_042 |
| IAN-NE-043-DEACTIVATED-ADMIN-GETS-NO-DOCUMENT-REMINDER | Y | Y | - | Y | Y | - | Y | - | - | Y | - | In-App Notification manual case TC_IAN_043 |
| IAN-NE-045-DUPLICATE-SUPPLIER-RAISES-NO-NEW-CLIENT-NOTIFICATION | Y | Y | - | Y | Y | - | Y | - | - | Y | - | In-App Notification manual case TC_IAN_045 |
| IAN-NE-046-RM-REASSIGNED-NOTIFIES-USER-AND-ADMINS | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_046 |
| IAN-NE-047-DEACTIVATED-ADMIN-GETS-NO-RM-NOTIFICATION | Y | Y | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_047 |
| IAN-NE-048-INVALID-RM-REASSIGNMENT-RAISES-NO-NOTIFICATION | Y | Y | - | Y | Y | - | Y | - | - | Y | - | In-App Notification manual case TC_IAN_048 |
| IAN-NE-049-TICKET-STATUS-CHANGE-NOTIFIES-THE-RAISER | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_049 |
| IAN-NE-050-TICKET-SAVE-WITHOUT-STATUS-CHANGE-RAISES-NOTHING | Y | Y | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_050 |
| IAN-NE-051-SCHEDULED-REPORT-COMPLETE-NOTIFIES-USER-AND-ADMINS | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_051 |
| IAN-NE-052-FAILED-SCHEDULED-REPORT-RAISES-NO-READY-NOTIFICATION | Y | Y | - | Y | - | - | - | - | - | Y | - | In-App Notification manual case TC_IAN_052 |
| IAN-NE-058-READ-NOTIFICATIONS-KEPT-FOR-THE-RETENTION-PERIOD | Y | - | - | Y | Y | - | Y | - | - | Y | - | In-App Notification manual case TC_IAN_058 |
| IAN-NE-063-ALL-ACTIVE-ADMINS-GET-THE-SAME-ADMIN-NOTIFICATIONS | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_063 |
| IAN-NE-064-ADMIN-NOTIFICATIONS-RESPECT-REGION-SCOPE | Y | - | - | - | - | - | - | - | - | - | - | In-App Notification manual case TC_IAN_064 |
| IAN-PAGE-B01-BUYER-PAY-INVOICES | Y | - | - | Y | Y | - | - | - | Y | - | - | page-level review |
| IAN-PAGE-B02-BUYER-SUPPLIERS | Y | - | - | Y | Y | - | - | - | Y | - | - | page-level review |
| IAN-PAGE-B03-BUYER-REPORTS | Y | - | - | Y | Y | - | - | - | Y | - | - | page-level review |
| IAN-PAGE-B04-BUYER-ADMIN | Y | - | - | Y | Y | - | - | - | Y | - | - | page-level review |
| IAN-PAGE-B05-BUYER-HELP | Y | - | - | Y | Y | - | - | - | Y | - | - | page-level review |
| IAN-PAGE-B06-BUYER-ENTITY | Y | - | - | Y | Y | - | Y | - | Y | Y | - | page-level review |
| IAN-PAGE-B07-BUYER-REFRESH-ON-PAY-INVOICES-KEEPS-THE-BELL | Y | Y | - | Y | Y | - | - | - | Y | - | - | page-level review |
| IAN-PAGE-B08-BUYER-REFRESH-ON-HELP-KEEPS-THE-BELL | Y | Y | - | Y | Y | - | - | - | Y | - | - | page-level review |
| IAN-PAGE-B09-BUYER-REFRESH-ON-DASHBOARD-KEEPS-THE-BELL | Y | - | - | Y | Y | - | - | - | Y | - | - | page-level review |
| IAN-PAGE-B10-BUYER-BACK-BUTTON-KEEPS-THE-BELL | Y | - | Y | Y | Y | - | - | - | Y | - | - | page-level review |
| IAN-PAGE-B11-BUYER-POLLING-CONTINUES-ON-OTHER-PAGES | Y | - | Y | Y | Y | - | - | Y | Y | Y | - | In-App Notification manual case TC_IAN_059 |
| IAN-PAGE-B12-BUYER-NEW-NOTIFICATION-ARRIVES-ON-ANOTHER-PAGE | Y | - | Y | Y | Y | - | - | - | Y | - | - | In-App Notification manual case TC_IAN_059 |
| IAN-PAGE-S01-SUPPLIER-BUYERS | Y | - | - | Y | Y | - | - | - | Y | - | - | page-level review |
| IAN-PAGE-S02-SUPPLIER-INVOICE | Y | - | - | Y | Y | - | - | - | Y | - | - | page-level review |
| IAN-PAGE-S03-SUPPLIER-REPORTS | Y | - | - | Y | Y | - | - | - | Y | - | - | page-level review |
| IAN-PAGE-S04-SUPPLIER-ADMIN | Y | - | - | Y | Y | - | - | - | Y | - | - | page-level review |
| IAN-PAGE-S05-SUPPLIER-HELP | Y | - | - | Y | Y | - | - | - | Y | - | - | page-level review |
| IAN-PAGE-S06-SUPPLIER-ENTITY | Y | - | - | Y | Y | - | Y | - | Y | Y | - | page-level review |
| IAN-PAGE-S07-SUPPLIER-REFRESH-ON-INVOICE-KEEPS-THE-BELL | Y | Y | - | Y | Y | - | - | - | Y | - | - | page-level review |
| IAN-PAGE-S08-SUPPLIER-REFRESH-ON-ENTITY-KEEPS-THE-BELL | Y | Y | - | Y | Y | - | Y | - | Y | Y | - | page-level review |
| IAN-PANEL-01-EMPTY-STATE-SAYS-NO-NOTIFICATIONS-FOUND | Y | - | Y | - | - | Y | - | - | Y | Y | - | page-level review |
| IAN-PANEL-02-BUYER-LIST-IS-NEWEST-FIRST | Y | - | - | - | - | Y | - | - | Y | Y | - | In-App Notification manual case TC_IAN_054 |
| IAN-PANEL-03-SUPPLIER-LIST-IS-NEWEST-FIRST | Y | - | - | - | - | Y | - | - | Y | Y | - | In-App Notification manual case TC_IAN_054 |
| IAN-PANEL-04-UNREAD-ITEMS-HAVE-A-DOT-AND-READ-ITEMS-DO-NOT | Y | Y | - | Y | - | Y | - | - | Y | Y | - | In-App Notification manual case TC_IAN_055 |
| IAN-PANEL-05-LONG-MESSAGE-WRAPS-INSIDE-THE-PANEL | Y | - | Y | - | - | Y | - | - | Y | Y | - | page-level review |
| IAN-PANEL-06-HTML-IN-A-MESSAGE-IS-SHOWN-AS-TEXT | Y | - | Y | - | - | Y | - | - | Y | Y | - | page-level review |
| IAN-PANEL-07-ARABIC-ACCENTS-AND-EMOJI-ARE-SHOWN-AS-SENT | Y | - | Y | Y | Y | Y | Y | - | Y | Y | - | page-level review |
| IAN-PANEL-08-MANY-NOTIFICATIONS-SCROLL-INSIDE-THE-PANEL | Y | - | Y | - | - | Y | - | - | Y | Y | - | page-level review |
| IAN-PANEL-09-REPEATED-POLLS-DO-NOT-DUPLICATE-ITEMS | Y | - | Y | Y | - | Y | - | Y | Y | Y | - | page-level review |
| IAN-PANEL-10-BUYER-NO-UNDEFINED-NAN-NULL | Y | Y | - | - | - | Y | - | - | Y | Y | - | In-App Notification manual case TC_IAN_062 |
| IAN-PANEL-11-SUPPLIER-NO-UNDEFINED-NAN-NULL | Y | Y | - | - | - | Y | - | - | Y | Y | - | In-App Notification manual case TC_IAN_062 |
| IAN-PANEL-12-A-MESSAGE-WITHOUT-TEXT-IS-NOT-SHOWN-AS-NULL | Y | - | Y | - | - | Y | - | - | Y | Y | - | In-App Notification manual case TC_IAN_062 |
| IAN-PANEL-13-LOAD-MORE-IS-HIDDEN-WHEN-THERE-IS-ONE-PAGE | Y | - | Y | Y | - | Y | - | - | Y | Y | - | page-level review |
| IAN-PANEL-14-LOAD-MORE-ASKS-FOR-THE-NEXT-PAGE | Y | - | Y | Y | - | Y | - | - | Y | Y | - | page-level review |
| IAN-PANEL-15-LOAD-MORE-DISAPPEARS-ON-THE-LAST-PAGE | Y | - | Y | Y | - | Y | - | - | Y | Y | - | page-level review |
| IAN-PANEL-16-DARK-THEME-PANEL-IS-DARK | Y | - | Y | - | - | Y | - | - | Y | Y | - | page-level review |
| IAN-POLL-01-LIST-IS-REFRESHED-EVERY-ABOUT-12-SECONDS | Y | - | - | Y | - | - | - | Y | Y | Y | - | In-App Notification manual case TC_IAN_059 |
| IAN-POLL-02-NEW-NOTIFICATION-APPEARS-IN-THE-OPEN-PANEL | Y | Y | - | Y | - | Y | - | Y | Y | Y | - | In-App Notification manual case TC_IAN_059 |
| IAN-POLL-03-LIST-ERROR-DOES-NOT-BREAK-THE-PAGE | Y | Y | - | Y | - | - | - | Y | Y | Y | - | page-level review |
| IAN-POLL-04-LIST-RECOVERS-AFTER-AN-ERROR | Y | Y | - | Y | - | - | - | Y | Y | Y | - | page-level review |
| IAN-POLL-05-SLOW-LIST-DOES-NOT-BLOCK-THE-PAGE | Y | - | Y | Y | - | - | - | Y | Y | Y | - | page-level review |
| IAN-POLL-06-COUNT-FROM-THE-SERVER-IS-SHOWN-AS-IS | Y | - | Y | Y | - | - | - | Y | Y | Y | - | page-level review |
| IAN-READ-01-CLICK-MARKS-READ-AND-LOWERS-THE-BADGE | Y | - | - | Y | - | Y | - | - | Y | Y | Y | In-App Notification manual case TC_IAN_055 |
| IAN-READ-02-CLICKING-A-READ-ITEM-KEEPS-THE-BADGE | Y | - | Y | Y | - | Y | - | - | Y | Y | - | In-App Notification manual case TC_IAN_055 |
| IAN-READ-03-MARK-ALL-AS-READ-CLEARS-THE-BADGE | Y | - | - | Y | - | Y | - | - | Y | Y | Y | In-App Notification manual case TC_IAN_057 |
| IAN-READ-04-MARK-ALL-LINK-APPEARS-ON-HOVER-OF-THE-MENU-ICON | Y | - | - | Y | - | - | - | - | Y | Y | - | In-App Notification manual case TC_IAN_057 |
| IAN-READ-05-MARK-ALL-TWICE-STAYS-AT-ZERO | Y | - | Y | Y | - | - | - | - | Y | Y | - | In-App Notification manual case TC_IAN_057 |
| IAN-READ-06-SERVER-ERROR-KEEPS-THE-NOTIFICATION-UNREAD | Y | Y | - | Y | - | - | - | - | Y | Y | - | In-App Notification manual case TC_IAN_055 |
| IAN-READ-07-DOUBLE-CLICK-LOWERS-THE-BADGE-ONCE | Y | - | Y | Y | - | Y | - | - | Y | Y | - | In-App Notification manual case TC_IAN_055 |
| IAN-READ-08-UNREAD-FILTER-SHOWS-ONLY-UNREAD | Y | - | - | Y | - | - | - | - | Y | Y | - | page-level review |
| IAN-READ-09-ALL-FILTER-BRINGS-THE-READ-ONES-BACK | Y | - | - | Y | - | - | - | - | Y | Y | - | page-level review |
| IAN-READ-10-UNREAD-FILTER-SURVIVES-THE-NEXT-POLL | Y | Y | - | Y | - | - | - | Y | Y | Y | - | page-level review |
| IAN-READ-11-READ-STATE-IS-KEPT-AFTER-A-REFRESH | Y | Y | - | Y | - | - | - | Y | Y | Y | - | In-App Notification manual case TC_IAN_055 |
| IAN-READ-12-MARK-ALL-IS-KEPT-AFTER-A-REFRESH | Y | - | - | Y | - | - | - | Y | Y | Y | - | In-App Notification manual case TC_IAN_057 |
| IAN-READ-13-CLICKING-A-NOTIFICATION-OPENS-ITS-RECORD | Y | - | - | Y | - | - | - | - | Y | Y | - | In-App Notification manual case TC_IAN_056 |
| IAN-READ-14-CLICK-KEEPS-THE-PANEL-OPEN | Y | - | - | Y | - | Y | - | - | Y | Y | - | In-App Notification manual case TC_IAN_055 |
| IAN-READ-15-REAL-BUYER-CLICK-NEVER-CHANGES-UAT-DATA | Y | - | - | Y | - | - | Y | - | Y | Y | - | page-level review |
| IAN-SEG-01-BUYER-ONLY-GETS-BUYER-AUDIENCE-NOTIFICATIONS | Y | Y | - | - | Y | Y | Y | - | - | Y | Y | In-App Notification manual case TC_IAN_060, TC_IAN_017 |
| IAN-SEG-02-SUPPLIER-ONLY-GETS-SUPPLIER-AUDIENCE-NOTIFICATIONS | Y | Y | - | - | Y | Y | Y | - | - | Y | Y | In-App Notification manual case TC_IAN_060 |
| IAN-SEG-03-EVERY-NOTIFICATION-BELONGS-TO-ONE-USER-AND-ONE-ENTITY | Y | Y | - | Y | Y | Y | Y | - | - | Y | - | In-App Notification manual case TC_IAN_061 |
| IAN-SEG-04-BUYER-CANNOT-READ-THE-SUPPLIERS-LIST | Y | Y | - | Y | Y | Y | Y | - | - | Y | Y | In-App Notification manual case TC_IAN_061 |
| IAN-SEG-05-SUPPLIER-CANNOT-READ-THE-BUYERS-LIST | Y | Y | - | Y | Y | Y | Y | - | - | Y | Y | In-App Notification manual case TC_IAN_061 |
