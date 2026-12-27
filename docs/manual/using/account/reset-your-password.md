---
title: Reset a lost password
description: Request a password reset email and set a new password.
type: how-to
covers:
  - feature:XF:reset-password
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

If you've forgotten your password, you can have a link emailed to you and use it to choose a new one. Any member can do this without logging in. It also gives you a password if you've only ever logged in through another service, such as Google (a [connected account](../../concepts/members/connected-accounts.md)).

If you know your password, [change it](./change-your-password.md) from your account instead.

## Before you start

You need to be able to read email sent to the address on your account. If you can't, [contact the board](../getting-around/contact-the-board.md): an administrator can correct the address or set a password for you. If you're the board's only administrator, [use the database instead](#if-youre-the-only-administrator-and-email-doesnt-work).

## Steps

1. Select **Log in** at the top of the page, then **Forgot your password?**.
2. In **Email**, enter the address on your account. Your username doesn't work here.
3. Complete the **Verification** check, if there is one.
4. Select **Reset**. XenForo tells you that a password reset request has been emailed to you.
5. Open the email, which has "Password reset request" in its subject, and select **Reset password**. The link works for 12 hours.
6. Enter the same password in **New password** and **Confirm new password**, then select **Save**.

If you use [two-step verification](../../concepts/members/two-step-verification.md), a second check when you log in, XenForo then asks for that step as usual. A new password doesn't turn it off.

### If you're the only administrator and email doesn't work

This is for a self-hosted board, which runs on your own server. On XenForo Cloud, [contact support](../../account/customer-area/contact-support.md) instead. XenForo saves each reset request in the board's database before it sends the email, so if you can open the database, you can put the link together yourself.

1. In your host's database tool, such as phpMyAdmin, open your board's database. Its name is the `dbname` value in `src/config.php`, in the board's folder on the server.

2. If you aren't sure which email address your account uses, run this query, which lists the administrators:

   ```sql
   SELECT user_id, username, email FROM xf_user WHERE is_admin = 1;
   ```

3. On the board, request a reset with that address, as in steps 1 to 4 at the start of this section. XenForo says that it has emailed you, even if the email can't be sent.

4. In the database tool, run this query, and note the `user_id` and `confirmation_key` in your row:

   ```sql
   SELECT u.username, c.user_id, c.confirmation_key
   FROM xf_user_confirmation AS c
   INNER JOIN xf_user AS u ON (u.user_id = c.user_id)
   WHERE c.confirmation_type = 'password';
   ```

5. Open this address in your browser within 12 hours, with your own values in place of the placeholders. Don't share it, because anyone who opens it can set your password.

   ```text
   <board-url>/index.php?lost-password/<user-id>/confirm&c=<confirmation-key>
   ```

6. Enter the same password in **New password** and **Confirm new password**, then select **Save**.

Then log in to the admin control panel with the new password, and find out why [email isn't sending](../../troubleshooting/email/email-not-sending.md).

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
