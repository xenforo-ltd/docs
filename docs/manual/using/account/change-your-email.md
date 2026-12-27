---
title: Change your email address
description: Update the email address on your account, which may require reconfirming it.
type: how-to
covers:
  - feature:XF:change-email
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

Your account's email address is where XenForo sends notifications and password resets, and you can log in with it. If you get a new address, change it here while you can still log in. Any member can change their own, unless their registration is still waiting for approval.

## Before you start

- You need your password. If your account doesn't have one, because you registered through a service such as Google, [request a password](./change-your-password.md) first. The request goes to your present address.
- Make sure you can read email at the new address. Most boards ask you to confirm it, and until you do, you have only the [permissions](../../concepts/groups-and-permissions/permissions.md) of a guest (a visitor who isn't logged in), so you usually can't post.

## Steps

1. Select your username (on a narrow screen, your avatar) at the top of the page, then **Account details**.
2. Next to **Email**, select **Change**.
3. Enter the new address in **Email** and your password in **Current password**.
4. Select **Save**.
5. If a notice says "Your account is currently awaiting confirmation", open the email sent to the new address and select **Confirm your email**. The link works for 3 days. If it doesn't arrive, see [Confirm your email address](./confirm-your-email.md).

XenForo refuses an address that another account uses, that an administrator has banned or that looks mistyped, and tells you which it is.

If your registration isn't waiting for approval and there's no **Change** button, or you see "Your email address may not be changed at this time.", you've changed the address three times in the last hour. Wait, then try again.

## Check that it worked

**Account details** shows the new address. If you had to confirm it, XenForo says "Your email has been confirmed and your account is now fully active again." and the notice disappears.

XenForo also tells your old address about the change. If you get that email and didn't make the change, [change your password](./change-your-password.md) and correct the address. If you can't log in, [contact the board](../getting-around/contact-the-board.md).

## Undo the change

Change the address back in the same way. You may have to confirm the old address again.

## Related

- [Fix a bouncing email address](./fix-a-bouncing-email.md): when the board says that email to you has failed
- [Choose which emails you receive](../notifications/email-preferences.md)
