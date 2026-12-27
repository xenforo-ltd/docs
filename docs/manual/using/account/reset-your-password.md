---
title: Reset a lost password
description: Request a password reset email and set a new password.
type: how-to
covers:
  - feature:XF:reset-password
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

If you've forgotten your password, you can have a link emailed to you and use it to choose a new one. Any member can do this without logging in. It also gives you a password if you've only ever logged in through another service, such as Google (a [connected account](../../concepts/members/connected-accounts.md)).

If you know your password, [change it](./change-your-password.md) from your account instead.

## Before you start

You need to be able to read email sent to the address on your account. If you can't, [contact the board](../getting-around/contact-the-board.md): an administrator can correct the address or set a password for you.

## Steps

1. Select **Log in** at the top of the page, then **Forgot your password?**.
2. In **Email**, enter the address on your account. Your username doesn't work here.
3. Complete the **Verification** check, if there is one.
4. Select **Reset**. XenForo tells you that a password reset request has been emailed to you.
5. Open the email, which has "Password reset request" in its subject, and select **Reset password**. The link works for 12 hours.
6. Enter the same password in **New password** and **Confirm new password**, then select **Save**.

If you use [two-step verification](../../concepts/members/two-step-verification.md), a second check when you log in, XenForo then asks for that step as usual. A new password doesn't turn it off.

### If something goes wrong

- **"The requested member could not be found."** No account uses that address. Try any others you have.
- **No email arrives.** Check your spam folder, then ask for another. The board may make you wait between requests, 3 minutes by default. Use the link in the latest email, because earlier ones stop working.
- **"Your action could not be confirmed. Please request a new confirmation."** The link is too old, has been used, or was replaced by a later one. Start again from step 1.

## Check that it worked

XenForo shows "Your password has been reset." and you're logged in. You're logged out everywhere else, so use the new password on your other devices. You also get an email saying that your password has been reset.

## Related

- [Log in to the board](./log-in.md)
- [Use two-step verification backup codes](./backup-codes.md): if you can't complete the second step
- [An account is locked after failed logins](../../troubleshooting/access/account-locked.md)
