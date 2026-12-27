---
title: Set up two-step verification
description: Turn on a second login step using an authenticator app, email code or passkey.
type: how-to
covers:
  - feature:XF:two-step-verification
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 16
---

[Two-step verification](../../concepts/members/two-step-verification.md) asks for a second proof that it's you when you log in, after your password. Someone who learns your password still can't get into your account. Any member can turn it on for their own account, and some boards require it: you then see "You must enable two-step verification to continue." until you do.

## Before you start

- Your email address must be [confirmed](./confirm-your-email.md). If it isn't, you see "You must have a valid email and your account must be fully confirmed."

- Choose a method. You can add more than one, and choose between them each time you log in:

  | Method | What you need |
  | --- | --- |
  | **Verification code via app** | A code-generating app on your phone, such as Google Authenticator |
  | **Email confirmation** | Access to your email. Choose another method if you can: someone who gets into your email could also reset your password. |
  | A passkey | A device with a fingerprint reader, face recognition or a screen lock, or a hardware security key. [Adding a passkey](./passkeys.md) turns on two-step verification, so you don't need the steps below. |

## Steps

Turn it on first. Come back to move the app when you change phones.

### Turn on two-step verification

1. Select your username (on a narrow screen, your avatar) at the top of the page, then select **Password and security**.
2. Next to **Two-step verification**, select **Change**. If the board asks for your password, enter it and select **Confirm**.
3. Next to the method you want, select **Enable**.
4. Get your code:
   - **Verification code via app:** in the app, add an account and scan the QR code on the page. If you can't scan it, type the secret shown under it into the app. The app then shows a code that keeps changing.
   - **Email confirmation:** open the email the board has just sent you. Its code works for 15 minutes.
5. Enter the code, then select **Confirm**.
6. If this is your first method, the board shows your backup codes. Save them somewhere other than your phone, then select **I have saved the backup codes**. Each one gets you in once if you lose your usual method: see [Use two-step verification backup codes](./backup-codes.md).

If the board says "The two-step verification value could not be confirmed. Please try again.", enter the newest code. If codes from an app keep failing, check that your phone's clock is right, because the codes depend on the time.

### Move the app to a new phone

Do this while you can still log in:

1. On the **Two-step verification** page, select **Manage** next to **Verification code via app**.
2. Select **Regenerate secret for a new device**, then **Confirm**.
3. Scan the new QR code with the app on the new phone, enter the code it shows and select **Confirm**. Codes from the old phone stop working.

If you've already lost the old phone, log in with a backup code or another method first. If you have neither, [contact the board](../getting-around/contact-the-board.md) and ask an administrator to turn off two-step verification for you. You don't need to be logged in to do that. Give your username, and use the email address on your account.

## Check that it worked

Go back to **Password and security**. Next to **Two-step verification**, you see **Enabled**, followed by your methods. The next time you log in, the board asks for a code after your password, unless you've told it to [trust the device](./trusted-devices.md).

## Undo the change

On the **Two-step verification** page, select **Disable** next to the app or email method to remove only that one, or **Disable two-step verification** to turn everything off. Then select **Confirm**. Two-step verification also turns off when you remove your last method.

Turning it off also discards your backup codes and trusted devices. It doesn't delete your passkeys, which still log you in without a password. To remove those, [delete them](./passkeys.md).

## Related

- [Use two-step verification backup codes](./backup-codes.md)
- [Manage trusted devices](./trusted-devices.md): skip the second step on your own devices
- [Log in with a passkey](./passkeys.md)
- [Require two-step verification](../../running/members/registration-and-login/require-two-step-verification.md): for administrators
