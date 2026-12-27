---
title: Change or reset your customer password
description: Set a new password, including after the account has been locked.
type: how-to
covers:
  - customer-area:XF:reset-password
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Your customer password logs you in to the [customer area](./index.md) on xenforo.com. Change it if someone else may know it, or reset it by email if you've forgotten it or XenForo has locked your account. You can do this for your own customer account only.

This doesn't change your password on XenForo's community forums or on your own board. For a board, see [Reset a lost password](../../using/account/reset-your-password.md).

## Before you start

- To change a password you know, you need to be able to log in.
- To reset one, you need access to the mailbox of the email address on your customer account. If you've lost that too, use the [contact form](https://xenforo.com/contact/) to ask XenForo for help.

## Steps

Use the section that matches your situation: you know your password, you've forgotten it, or your account is locked.

### Change a password you know

1. Log in to the [customer area](https://xenforo.com/customers/).
2. Select **Options** at the top of the page, then **Security**.
3. Select **Change password...**.
4. Enter your **Current password**, then enter the new one in **New password** and **Confirm new password**.
5. Select **Update password**.

### Reset a password you've forgotten

1. On the [customer area login page](https://xenforo.com/customers/), select **Forgot your password?**.
2. Enter the email address of your customer account and select **Reset**. "No customer could be found with that email address" means that your account uses a different address.
3. Open the email with the subject "XenForo - Lost password reset" and select **Reset password**. The link works for 24 hours. If you asked more than once, use the most recent email.
4. Enter your **Email address** again, then the new password in **New password** and **Confirm new password**.
5. Select **Save**. You're logged in. If you use [two-step verification](./turn-on-two-step-verification.md), you're asked for a code first.

### Unlock an account that's been locked

What to do depends on the message you see when you log in:

- **"Account locked for security"**: XenForo has noticed suspicious activity and locked your account until you set a new password. Open the email with the subject "XenForo - Security reset", select **Reset password**, then follow steps 4 and 5 of [Reset a password you've forgotten](#reset-a-password-youve-forgotten). The link works for 24 hours, and logging in again sends another. If you weren't the one trying to log in, someone else knows your password: reset it, then [contact support](./contact-support.md).
- **"Your account has temporarily been locked due to failed login attempts"**: too many wrong passwords or two-step verification codes were entered. Wait and try again later. If the password was wrong, you can also reset it.

If you log in and only see the login page again, with no message, reset your password as if you'd forgotten it. A security lock can look like this when two-step verification is on.

If no email arrives, check your spam folder, then use the [contact form](https://xenforo.com/contact/).

## Check that it worked

XenForo sends you an email with the subject "XenForo - Password changed". Log out, then log in with the new password. If you get this email without having changed your password, [contact XenForo](https://xenforo.com/contact/) straight away.

## Related

- [Secure your customer account](./turn-on-two-step-verification.md): ask for a code as well as your password
- [Create your customer account](./create-an-account.md): includes how to log in
- [View and update your account details](./update-account-details.md)
