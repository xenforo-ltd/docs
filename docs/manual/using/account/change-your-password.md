---
title: Change your password
description: Set a new password, or request one if your account has none.
type: how-to
covers:
  - feature:XF:change-password
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

You can set a new password from your account pages whenever you're logged in. Do it if someone else may know your password, or if you use the same one on another site. Any member can change their own.

## Before you start

You need your existing password. If you don't remember it, [reset it by email](./reset-your-password.md) instead.

## Steps

### Change your password

1. Select your username (on a narrow screen, your avatar) at the top of the page, then **Password and security**.
2. Enter the password you use now in **Your existing password**.
3. Enter the new one in **New password** and **Confirm new password**.
4. Select **Save**.

### Request a password if you don't have one

If you registered through another service, such as Google (a [connected account](../../concepts/members/connected-accounts.md)), your account may have no password. The **Password and security** page then says "Your account does not currently have a password."

1. On that page, select **Request a password be emailed to you**.
2. Check the email address shown, then select **Request password**.
3. Open the email, which has "Password reset request" in its subject, and select **Reset password**. The link works for 12 hours.
4. Enter a password in **New password** and **Confirm new password**, then select **Save**.

You can still log in through the other service. A password also lets you log in without it, and you need one to [change your email address](./change-your-email.md).

## Check that it worked

After a change, XenForo emails you to say that your password was changed. You stay logged in on this browser and are logged out everywhere else.

If you requested your first password, you usually have to log in again. Use the new password to check it.

If you get an email about a password change that you didn't make, [reset your password](./reset-your-password.md) straight away.

## If someone else has used your account

A new password doesn't remove every way in. On the **Password and security** page, also:

- delete any [passkey](./passkeys.md) under **Your passkeys** that you don't recognize
- check that [two-step verification](./two-step-verification.md) uses only your own methods, and select **Stop trusting other devices** there, if the button is shown.

If your account menu has **Connected accounts**, open it and unlink any [connected account](../../concepts/members/connected-accounts.md) you don't recognize, because it can log in to your account.

Then check under **Account details** that the email address is still yours, because anyone who can read email sent to it can reset your password.

## Related

- [Set up two-step verification](./two-step-verification.md): protects your account even if someone learns your password
- [Respond to a required password change](./required-password-change.md): when the board won't let you continue without a new password
