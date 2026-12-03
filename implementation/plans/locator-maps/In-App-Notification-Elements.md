# In-App Notification — Locator Map

Captured from the live UAT screens and the portal's front-end code, 2026-11-03/04 (Buyer MILTON BUYERS DUBAI, Supplier PRODUBAI AIRLINES). The bell is part of the header, so it is the same on every Buyer and Supplier page.

## Header bell and panel
| Element | Locator |
|---|---|
| Bell container (one per header; use the visible one) | `.notification-container:visible` (first) |
| Bell trigger | `.notification-container [data-bs-toggle=dropdown]` (icon `img[alt=notification]`, `/assets/images/notification.png`) |
| Unread badge | `.notification-container span.badge` (empty when 0; the plain number from 1 to 99; text `99+` above 99) |
| Panel | `.notification-container ul.dropdown-menu` (class `show` when open; 360 px wide, list area `.notification-scroll` max 300 px high) |
| Panel title | text "Notifications" |
| Filter pills | `.export-btn` with text "All" / "Unread" (active one has class `filterActive`) |
| Three-dot icon | `#threeDots` (inside `.notificationList`) |
| Mark All as Read | `.hover-dropdown a` (text "Mark All as Read"; always visible, the hover rule has no effect: OBS-IAN-002) |
| Notification item | `li.notification-item` (unread: extra class `unread-item` and a green dot `i.bi-circle-fill`) |
| Item text | `.notification-text` |
| Load More | button text "Load More" (shown only when totalPages > 1 and different from the page number: KI-IAN-003) |
| Empty text | text "No Notifications Found" (only after the All pill is pressed: KI-IAN-010) |
| Left menu item | `nav a.nav-link` with the label (Buyer: Dashboard, Pay invoices, Suppliers, Reports, Admin, Help, Entity; Supplier: Dashboard, Buyers, Invoice, Reports, Admin, Help, Entity) |

## Pages that carry the bell (reached by the left menu)
Buyer: `/freightForwarders/dashboard`, `/freightForwarders/payables`, `/freightForwarders/clients`, `/freightForwarders/report`, `/freightForwarders/admin`, `/help`, `/entity`.
Supplier: `/airlines/dashboard`, `/airlines/clients`, `/airlines/invoice`, `/airlines/analytics`, `/airlines/admin`, `/help`, `/entity`.
Not on: Sign In, OTP, Entity Selection. After a refresh the bell stays only on the Dashboard (KI-IAN-001). At 390 px the bell is still there.

## API (middleware host `https://uat.freightpay-middleware.flexcappro.com`, session cookie, no Authorization header)
| Call | Detail |
|---|---|
| List | `GET /auth/notification/getNotificationList?page=<n>&businessId=<id>`; the page asks every ~12 seconds; answer `{code,status,message,data:{totalNotification,notificationUnread,notificationRead,notifications[]}}`; `totalPages` is not sent today; a list for another user's entity comes back empty |
| Notification | `{id, notificationTemplateId, notificationMessage, createdDateTime, updatedDateTime, userId, businessAdminId, messageViewed, businessId, audienceCode}` |
| Mark read | `POST /auth/notification/mark-notification-as-read` body `{notificationMarkAllAsRead:false, notificationIds:[id]}` or `{notificationMarkAllAsRead:true}` (ALWAYS answered locally by these scripts) |
| Own entities | `GET /auth/users/businesses` (ids of the signed-in user's entities) |

## Templates seen on the test accounts (notificationTemplateId : audienceCode)
| Id | Meaning | Audience |
|---|---|---|
| 58 | Paid offline, with remaining balance | SUPPLIER_RECIPIENT |
| 59 | Payment received / "has paid AED ..." (optional "Remaining balance") | SUPPLIER_RECIPIENT, BUYER_RECIPIENT |
| 60 | Payment attempt failed, with reason | BUYER_RECIPIENT |
| 61 | Invoice sent / "has raised invoice ..." with dates | SUPPLIER_RECIPIENT, BUYER_RECIPIENT |
| 62 | Rejection request disputed | SUPPLIER_RECIPIENT, BUYER_RECIPIENT |
| 65 | Invoice rejected | SUPPLIER_RECIPIENT, BUYER_RECIPIENT |
| 66 | Rejection requested | SUPPLIER_RECIPIENT ("review and respond"), BUYER_RECIPIENT ("request submitted") |
| 68 | Invoice withdrawn ("no longer due") | SUPPLIER_RECIPIENT, BUYER_RECIPIENT |
| 70 | Supplier added ("You added ... as a supplier") | ACTOR_RECIPIENT |
| 73 | Invoice due / threshold reminder | RECIPIENT (Buyer) |
| 79 | Document pending signature for N day(s) (daily) | RECIPIENT (Supplier) |

Not seen on any account: KYC, PSP, RM reassignment, ticket status, scheduled report, reinstate, document expiry thresholds.

## Entities used
- Buyer: MILTON BUYERS - DUBAI (notifications) and Milton Buyers - Sydney (none).
- Supplier: the login opens PRODUBAI AIRLINES - Dubai (BPSP) which holds the document reminders; the invoice history is on the user's other PRODUBAI AIRLINES entity. Data scripts read the user's own entity with the most notifications (`listFor`).
