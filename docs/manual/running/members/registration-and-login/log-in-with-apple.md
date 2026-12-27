---
title: Let members log in with Apple
description: "Create the credentials at Apple, enter them in XenForo, and make sure members who hide their email address get your email."
type: how-to
covers:
  - acp-task:XF:set-up-apple-connected-account
replaces:
  - /manual/configuration/connected-accounts/apple
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Sign in with Apple lets people register and log in to your board with their Apple Account. It's one of XenForo's [connected account](../../../concepts/members/connected-accounts.md) providers. To offer it, you set it up in a paid Apple developer account, then enter four values in XenForo. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Join the [Apple Developer Program](https://developer.apple.com/programs/enroll/), which is a paid membership.
- Your board needs a public domain name.
- Work out your redirect URL, which Apple calls a return URL: the address Apple sends people back to. It's your **Board URL** (from **Setup > Options > Basic options**) followed by `/connected_account.php`, such as `https://example.com/community/connected_account.php`.

## Steps

### Set up your board with Apple

1. In your Apple developer account, create an App ID with Sign in with Apple enabled. Apple requires one, even if you have no app.
2. [Create a Services ID for the web](https://developer.apple.com/help/account/capabilities/configure-sign-in-with-apple-for-the-web/) that uses this App ID. Enter your board's domain, and your redirect URL as the return URL.
3. [Create a private key](https://developer.apple.com/help/account/keys/create-a-private-key/) with Sign in with Apple enabled for the same App ID, and download it. Apple lets you download it only once, so keep a copy somewhere safe.

### Enter the details in XenForo

1. In the admin control panel, go to **Setup > Service providers > Connected accounts**, then select **Apple**.

2. Fill in the fields:

   | Field | What to enter |
   | --- | --- |
   | **Team ID** | The 10-character ID of your Apple developer membership |
   | **Services ID** | The identifier you chose for the Services ID, not the App ID |
   | **Key ID** | The ID Apple gave your private key |
   | **Key file** | The `.p8` file you downloaded |

3. Select **Save**.

### Register your email address with Apple

People can hide their email address from your board. Apple then gives XenForo a private address that forwards to the real one, but rejects email from senders it doesn't know. Without this step, those members don't get your email, including password resets.

1. Find the address your board sends from: **Default email address** in **Setup > Options > Email options**.
2. [Register its domain or the address itself](https://developer.apple.com/help/account/capabilities/configure-private-email-relay-service/) with Apple's private email relay service. That page also lists the checks your email must pass.

If your [welcome email](./configure-registration.md) comes from a different address, register that too.

## Check that it worked

[Test the provider](./configure-a-connected-account-provider.md#check-that-it-worked). You should see "Test passed!" and your email address, or the private one. Apple doesn't share a name or picture with XenForo.

## Undo the change

[Deactivate the provider](./configure-a-connected-account-provider.md#undo-the-change). To set it up again, you need the key file, so keep your copy.

## Related

- [Log in with a connected account](../../../using/account/log-in-with-a-connected-account.md): what members do
- [Set up outgoing email](../../../installing/email/set-up-outgoing-email.md)
- [Set up DKIM email authentication](../../../installing/email/set-up-dkim.md)
