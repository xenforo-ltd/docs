---
title: Fix a bouncing email address
description: Understand the notice shown when email to your address fails and how to resolve it.
type: how-to
covers:
  - feature:XF:email-bounce-notice
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 13
---

If email from the board can't be delivered to you, it bounces: your mail provider sends it back. XenForo then shows you this notice at the top of the page: "Attempts to send emails to `<your address>` have failed. Please update your email." You can fix it yourself, by giving the board an address that works.

Until you do, XenForo sends you no notification emails, and you have only the [permissions](../../concepts/groups-and-permissions/permissions.md) of a guest (a visitor who isn't logged in). You can still log in, but you usually can't post. Nothing you've posted is removed.

## Before you start

- Find an address that can receive email. The one you have may work again, for example if your mailbox was full and you've made space.
- You need your password. If your account has none, because you registered through a service such as Google, [request one](./change-your-password.md). It's sent to the failing address, so if you can't read email there, [contact the board](../getting-around/contact-the-board.md) and ask an administrator to correct the address.

## Steps

1. Log in, and select **Update your contact details** in the notice.
2. In **Email**, enter a working address. If the address shown works again, leave it as it is.
3. Enter your password in **Current password**.
4. Select **Save**. Do this even if you kept the same address: saving tells XenForo to use it again.
5. If a notice says "Your account is currently awaiting confirmation", open the email from the board and select **Confirm your email**. The link works for 3 days.

If the confirmation email doesn't arrive, look in your spam folder, then check with your mail provider, or change the address to a different one. See [Confirm your email address](./confirm-your-email.md) for how to send it again.

## Check that it worked

The notices are gone, and you can post again. If the one about failed email comes back later, email to that address is still failing, so use another address.

## Related

- [Email to a member is bouncing](../../troubleshooting/email/email-bouncing.md): how an administrator finds the reason
- [Email bounce and unsubscribe handling](../../concepts/system/email-bounces.md): how XenForo decides that an address has failed
