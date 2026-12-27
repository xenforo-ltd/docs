---
title: Email problems
description: Fixes for email that isn't sent, lands in spam folders, or bounces.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

Your [board](../../concepts/board/index.md) sends email to confirm new accounts, reset passwords and tell members about replies. When it doesn't arrive, new members can't finish registering and others miss replies. These pages are for [administrators](../../concepts/groups-and-permissions/administrators.md).

## Find your problem

- [Email isn't sending](./email-not-sending.md): nobody gets email, only some kinds arrive, or one member gets none
- [Email goes to spam](./email-goes-to-spam.md): email arrives in spam folders, or other mail servers refuse it
- [Email to a member is bouncing](./email-bouncing.md): a member sees "Attempts to send emails to `<their address>` have failed.", or their account says **Email invalid (bounced)**

If you don't know which one you have, [send yourself a test email](../../installing/email/test-outbound-email.md). It shows whether email leaves the board and where it ends up.

:::note[XenForo Cloud]
On XenForo Cloud, some email settings are managed for you, so parts of these pages don't apply. See [Email on XenForo Cloud](../../xenforo-cloud/email-on-xenforo-cloud.md).
:::

## Related

- [How XenForo sends email](../../concepts/system/email.md): which emails a board sends, and when
- [Email setup](../../installing/email/index.md)
- [Resend a member's confirmation email](../../running/members/users/resend-a-confirmation-email.md)
