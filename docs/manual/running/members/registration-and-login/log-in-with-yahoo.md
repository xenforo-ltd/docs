---
title: Let members log in with Yahoo
description: Register your board with Yahoo, then enter the client ID and secret so people can register and log in with a Yahoo account.
type: how-to
covers:
  - acp-task:XF:set-up-yahoo-connected-account
replaces:
  - /manual/configuration/connected-accounts/yahoo
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

Let people register and log in to your board with their Yahoo account, so they don't need a separate password for it. XenForo calls this a [connected account](../../../concepts/members/connected-accounts.md). You register your board with Yahoo, then enter the details Yahoo gives you in the admin control panel. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Have a Yahoo account to own the registration.
- Work out your redirect URL, the address Yahoo sends people back to after they log in. It's your board's address followed by `/connected_account.php`, such as `https://example.com/community/connected_account.php`. Start it with the **Board URL** from **Setup > Options > Basic options**, exactly as it's written there. On XenForo Cloud, there's no **Board URL** field: start it with your board's address as the customer area on xenforo.com shows it.

## Steps

1. Follow Yahoo's instructions to [create an application](https://developer.yahoo.com/sign-in-with-yahoo/). Enter your redirect URL as the redirect URI. Under the OpenID Connect permissions, choose both profile and email.
2. Copy the client ID and client secret from Yahoo.
3. In your board's admin control panel, go to **Setup > Service providers > Connected accounts** and select **Yahoo**.
4. Enter the two values in **Client ID** and **Client secret**.
5. Select **Save**. Yahoo moves to **Active providers**, and its button appears on your board's login and registration pages straight away.

If Yahoo doesn't share a person's email address, the registration form asks for one.

## Check that it worked

[Test the provider](./configure-a-connected-account-provider.md), which also covers what to compare if the test fails. If Yahoo asks, log in and agree to share your details. You should see "Test passed!", with your Yahoo name and picture.

## Undo the change

[Deactivate the provider](./configure-a-connected-account-provider.md). The Yahoo button disappears, and XenForo deletes the client ID and secret you entered.

Members who registered with Yahoo and never set a password must [reset their password](../../../using/account/reset-your-password.md) before they can log in, so tell them before you deactivate it.

## Related

- [Configure a connected account provider](./configure-a-connected-account-provider.md)
- [Connected accounts](../../../concepts/members/connected-accounts.md): what happens when someone logs in this way, and what XenForo stores
- [Log in with a connected account](../../../using/account/log-in-with-a-connected-account.md): the steps for a member
