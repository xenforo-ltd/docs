---
title: Log in with a passkey
description: Add, rename and delete passkeys and use one to log in or confirm your identity.
type: how-to
covers:
  - feature:XF:passkeys
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A passkey lets you log in with your fingerprint, face, screen lock or a hardware security key instead of your password. Any member can add one to their own account. You can also use it when the board asks you to confirm who you are.

## Before you start

- Your email address must be [confirmed](./confirm-your-email.md).
- The board's address must start with `https://`. Without it, there's no **Add passkey** button.
- Adding your first passkey also turns on [two-step verification](../../concepts/members/two-step-verification.md), a second check after your password. Logging in with your password then needs the passkey or another method too, except on a [trusted device](./trusted-devices.md).

## Steps

### Add a passkey

1. Select your username (on a narrow screen, your avatar) at the top of the page, then **Password and security**.
2. Under **Your passkeys**, select **Add passkey**. If you're asked to confirm your password, enter it and select **Confirm**.
3. Select **Add**, then follow the prompts from your browser or device.
4. Enter a name in **Name this passkey** if you want one, such as "Work laptop". If XenForo recognizes the type of passkey, it uses that type's name instead, and you can rename it afterwards.
5. Select **Save**.
6. If this is your first two-step method, select **Change** next to **Two-step verification** on the page you return to, and [save your backup codes](./backup-codes.md). They get you in if you lose the passkey, and XenForo doesn't show them to you when you add it.

You can add more than one passkey, for example one for your phone and one for your laptop.

### Log in with a passkey

1. Select **Log in** at the top of the page.
2. Next to **Log in using**, select **Passkey**. You don't need to enter your username.
3. Follow the prompts from your browser or device.

XenForo doesn't ask for a second step, and it keeps you logged in on this browser. It also trusts the device, so for about 30 days, logging in there with your password won't need a second step. On a computer you share, [stop trusting the device](./trusted-devices.md) when you've finished, then log out.

### Confirm your identity with a passkey

XenForo may show **Password confirmation** before you open your [two-step verification](./two-step-verification.md) settings, or add, edit or delete a passkey. Select **Passkey** there instead of entering your password.

### Rename or delete a passkey

1. Select your username (on a narrow screen, your avatar) at the top of the page, then **Password and security**.
2. Under **Your passkeys**, find the passkey. The list shows when each one was created and last used.
3. Select **Edit** to change its **Name**, then select **Save**. To remove it from your account, select **Delete**, then **Delete** again to confirm.

Delete a passkey if you've lost the device it's on, or if you don't recognize it. Changing your password doesn't remove passkeys. A passkey also stops working if the board moves to a different domain name, so delete it and add another.

## Check that it worked

The passkey is listed under **Your passkeys**. Log out, then log in with it.

## Undo the change

Delete the passkey. If it was your last one and you have no other two-step method apart from backup codes, this also turns off two-step verification. You can add a passkey again at any time.

## Related

- [Set up two-step verification](./two-step-verification.md): add another method, such as an app on your phone
- [Change your password](./change-your-password.md)
- [Log in to the board](./log-in.md)
