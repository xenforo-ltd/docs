---
title: Log in with a connected account
description: Register or log in with Google, Apple or another external provider, and connect or disconnect accounts.
type: how-to
covers:
  - feature:XF:connected-accounts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A [connected account](../../concepts/members/connected-accounts.md) is an account you have with another service, such as Google or Apple, that you've linked to your account on the board. You can then log in through that service, called a provider, without entering a password on the board. The board never sees your password for the other service. Any member can link one account from each provider the board offers.

## Before you start

You need an account with one of the providers the board offers. Their buttons are on the board's login and registration pages. If you see only **Passkey** under **Log in using**, the board doesn't offer any.

If you already have an account on the board, don't register a second one: [connect the two](#connect-a-provider-to-your-account).

## Steps

### Register with a provider

1. Select **Register** at the top of the page.
2. Next to **Register faster using**, select the provider, then **Confirm**.
3. On the provider's site, log in if it asks, and agree to share your details. You return to the board.
4. Enter a **Username**, and fill in anything else the form asks for. You don't have to enter details the provider shared, which often include your email address.
5. Select **Register**.

The board may still ask you to [confirm your email address or wait for approval](./confirm-your-email.md).

### Log in with a provider

1. Select **Log in** at the top of the page.
2. Next to **Log in using**, select the provider, then **Confirm**.
3. Log in on the provider's site if it asks. You return to the board, logged in. If you use [two-step verification](./two-step-verification.md) on the board, complete the second step.

You stay logged in on this device, so on a computer other people use, [log out](./log-in.md#log-out) when you've finished.

If you see a registration form instead, the provider's account isn't connected to an account on the board. If a message says that its email address belongs to another member's account, that's probably your own account on the board. In both cases, log in with your password, then [connect the two](#connect-a-provider-to-your-account).

### Connect a provider to your account

1. [Log in](./log-in.md) to the board.
2. Select your username (on a narrow screen, your avatar) at the top of the page, then **Connected accounts**.
3. Next to the provider, select the button that starts **Continue with**, then **Confirm**.
4. Log in on the provider's site if it asks, and agree to share your details.
5. Back on the board, enter your **Password** for the board, not for the provider, and select **Associate**.

If your account on the board has no password yet, XenForo emails you a link to create one. Create it, then enter it here.

## Check that it worked

After you connect a provider, open **Connected accounts** again. Under the provider, you now see your name on that service, your picture or the words "Account associated", with a checkbox under it that starts **Disassociate**.

## Undo the change

If you registered with a provider and never set a password, check before you disconnect that the email address on your account is one you can open. When you disconnect your last provider, XenForo emails you a link to choose a password, and unless you have another way in, such as a passkey, you need that password to log in.

To disconnect a provider:

1. Open **Connected accounts** from the account menu.
2. Under the provider, select the checkbox that starts **Disassociate**.
3. Select **Confirm disassociation**.

## Related

- [Change your password](./change-your-password.md): also how to get a password if your account has none
- [Log in with a passkey](./passkeys.md): another way to log in without a password
- [Authorize and revoke applications](./authorized-applications.md): the opposite, letting an application use your account on the board
- [Configure a connected account provider](../../running/members/registration-and-login/configure-a-connected-account-provider.md): for administrators
