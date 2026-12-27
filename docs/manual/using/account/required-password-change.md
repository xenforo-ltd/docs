---
title: Respond to a required password change
description: Change or reset your password when the board security locks your account, or confirm it before sensitive pages.
type: how-to
covers:
  - feature:XF:security-lock
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

Sometimes the board won't let you go on until you deal with your password. An administrator may have put a [security lock](../../concepts/members/security-locks.md) on your account, usually because someone else may know your password, so you need a new one. Or you may only be asked to enter your password again before a page that affects your account's security. This can happen to any member, and you can sort it out yourself.

## Before you start

Look at the message to see which steps you need:

| What you see | What to do |
| --- | --- |
| "In order to keep your account secure, we require you to change your password before you can continue using the site." | [Change your password on the page](#change-your-password-on-the-page) |
| "Your account is currently security locked…" | [Reset your password by email](#reset-your-password-by-email) |
| "To access this page, you must first confirm your password." | [Confirm your password](#confirm-your-password) |

## Steps

### Change your password on the page

XenForo opens your **Password and security** page, whichever page you try to visit.

1. Enter the password you use now in **Your existing password**.
2. Enter a new one in **New password** and **Confirm new password**.
3. Select **Save**.

If you don't remember your existing password, log out and [reset it by email](./reset-your-password.md). That ends the lock too.

### Reset your password by email

When you first see the message, XenForo emails a link to the address on your account.

1. Open the email, which has "Please reset your password" in its subject, and select **Reset password**. The link works for 12 hours.
2. Enter a password in **New password** and **Confirm new password**. It must be different from your old one.
3. Select **Save**.

If you can't find the email or the link is too old, open any page of the board while you're logged in. Select **Resend request** in the message, then **Resend email**. Only the latest link works.

If you can't read email at that address, [contact the board](../getting-around/contact-the-board.md) and ask an administrator to help.

### Confirm your password

XenForo asks for this when you open your [two-step verification](./two-step-verification.md) settings, or add, edit or delete a [passkey](./passkeys.md). It stops someone who finds you logged in from changing them. Your account isn't locked and your password doesn't change.

Enter your password in **Password** and select **Confirm**. If you have a passkey, you can select **Passkey** instead.

XenForo doesn't ask again for the next hour, unless you log out.

## Check that it worked

You can open the pages of the board as usual. After a password change or reset, you also get an email about it, and you're logged out on your other devices.

## Related

- [An account is locked after failed logins](../../troubleshooting/access/account-locked.md): when the message says "temporarily been locked"
- [Change your password](./change-your-password.md): includes what else to check if someone has used your account
