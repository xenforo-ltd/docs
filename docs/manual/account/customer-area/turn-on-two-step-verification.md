---
title: Secure your customer account
description: Turn on two-step verification for the customer area, keep your backup codes safe and move to a new phone.
type: how-to
covers:
  - customer-area:XF:two-step
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Two-step verification adds a second step to logging in: after your password, you enter a six-digit code from an app on your phone. Someone who learns your password still can't get into your xenforo.com [customer account](./index.md), which holds your licenses, XenForo Cloud subscriptions and support tickets. Any customer can turn it on.

This protects your customer account only. Your account on a [board](../../concepts/board/index.md), including the XenForo community forums, has its own setting: see [Set up two-step verification](../../using/account/two-step-verification.md).

## Before you start

- [Confirm your customer account email](./confirm-your-email.md). You can't turn on two-step verification until you have.
- Install an app that generates verification codes on your phone, such as [Google Authenticator](https://support.google.com/accounts/answer/1066447?hl=en) or [Authy](https://www.authy.com).

## Steps

The customer area may ask for your account password before it opens a page in these steps. Enter it, then select **Confirm**.

### Turn on two-step verification

1. Log in to the [customer area](https://xenforo.com/customers/).
2. In the **Security** section, select **Enable two-step verification...**.
3. In the app on your phone, scan the QR code shown on the page. If you can't scan it, type the secret shown below it into the app instead.
4. In **Verification code**, enter the code the app shows, then select **Confirm**. A window opens with 10 backup codes.
5. Save the backup codes somewhere other than your phone, such as a password manager. Each one gets you in once if you don't have the app.

### Log in without your phone

1. Log in to the [customer area](https://xenforo.com/customers/) with your email address and password.
2. On the **Two-step verification required** page, select the **Backup codes** tab.
3. Enter one of your codes in **Backup code**, then select **Confirm**. XenForo emails you to say a backup code was used.

If you have neither the app nor a backup code, use the [contact form](https://xenforo.com/contact/) to ask XenForo for help.

### Move to a new phone or replace your backup codes

1. In the **Security** section, select **Manage two-step verification...**.

2. Select **Manage** beside the method you want to change:

   - **Verification code via app**: select **Regenerate secret for a new device**, then **Confirm**. Scan the new QR code with the new phone, enter the code it shows and select **Confirm** again. Codes from the old phone then stop working.
   - **Backup codes**: the page lists your codes, with used ones crossed out. To replace them all, select **Generate new backup codes**, then **Confirm regeneration**.

If you use your last backup code, XenForo makes 10 more. To see them, select **Manage** beside **Backup codes**.

## Check that it worked

Select **Options** at the top of the customer area, then **Log out**. Log in again. After your password, you should see the **Two-step verification required** page. You're asked for a code every time you log in.

## Undo the change

In the **Security** section, select **Manage two-step verification...**, then **Disable two-step verification**, then **Confirm**. This also deletes your backup codes. If you turn it on again, you scan a new QR code and get new backup codes.

## Related

- [Change or reset your customer password](./reset-your-password.md)
- [View and update your account details](./update-account-details.md)
- [Contact support](./contact-support.md)
