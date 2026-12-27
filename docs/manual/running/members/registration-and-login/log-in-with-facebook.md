---
title: Let members log in with Facebook
description: Create the app at Facebook, then enter its credentials in the Facebook connected account provider.
type: how-to
covers:
  - acp-task:XF:set-up-facebook-connected-account
replaces:
  - /manual/configuration/connected-accounts/facebook
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

You can let people register and log in to your board with their Facebook account. Facebook is one of XenForo's [connected account](../../../concepts/members/connected-accounts.md) providers. To offer it, you create an app with Facebook, which identifies your board to it, then enter the app's ID and secret in XenForo. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- You need a Facebook account, which you use to create apps at [Meta for Developers](https://developers.facebook.com/).
- Your board's address must start with `https://`.
- Work out your redirect URL, the address Facebook sends people back to. It's your **Board URL** (from **Setup > Options > Basic options**) followed by `/connected_account.php`, such as `https://example.com/community/connected_account.php`.

## Steps

### Create the app at Facebook

1. [Create an app](https://developers.facebook.com/docs/development/create-an-app/) for logging people in with Facebook Login.
2. In the app's Facebook Login settings, add your redirect URL to the [valid OAuth redirect URIs](https://developers.facebook.com/docs/facebook-login/security/). It must match exactly.
3. Copy the app's ID and secret from its basic settings.
4. Complete whatever Facebook asks for to make the app available to the public. Until then, the login may work for you but not for your members.

### Enter the details in XenForo

1. In the admin control panel, go to **Setup > Service providers > Connected accounts**, then select **Facebook**.
2. Enter the ID in **App ID** and the secret in **App secret**.
3. Select **Save**.

People who register with Facebook still have to confirm their email address if [your registration settings](./configure-registration.md) ask for it.

## Check that it worked

[Test the provider](./configure-a-connected-account-provider.md#check-that-it-worked). You should see "Test passed!" with your Facebook name, email address and picture. **N/A** means Facebook didn't share that detail, for example because the account has no email address or picture.

Then ask someone who has no part in the Facebook app to log in with Facebook, to check that it's open to everyone.

## Undo the change

[Deactivate the provider](./configure-a-connected-account-provider.md#undo-the-change). You can copy the ID and secret from Facebook again if you want it back.

## Related

- [Log in with a connected account](../../../using/account/log-in-with-a-connected-account.md): what members do
- [Set the terms and privacy policy](../../spam-and-safety/terms-and-privacy/set-terms-and-privacy-policy.md): Facebook may ask for the address of your privacy policy
