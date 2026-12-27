---
title: Let members log in with Yahoo
description: Register your board with Yahoo, then enter the client ID and secret so people can register and log in with a Yahoo account.
type: how-to
covers:
  - acp-task:XF:set-up-yahoo-connected-account
replaces:
  - /manual/configuration/connected-accounts/yahoo
verified: ""
sidebar_position: 14
---

Let people register and log in to your board with their Yahoo account, so they don't need a separate password for it. XenForo calls this a [connected account](../../../concepts/members/connected-accounts.md). You register your board with Yahoo, then enter the details Yahoo gives you in the admin control panel. You need the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Have a Yahoo account to own the registration.
- Work out your redirect URL, the address Yahoo sends people back to after they log in. It's your board's address followed by `/connected_account.php`, such as `https://example.com/community/connected_account.php`. Start it with the **Board URL** from **Setup > Options > Basic options**, exactly as it's written there. On XenForo Cloud, use the address shown in the customer area on xenforo.com.

## Steps

1. Follow Yahoo's instructions to [create an application](https://developer.yahoo.com/sign-in-with-yahoo/). Enter your redirect URL as the redirect URI. Under the OpenID Connect permissions, choose both profile and email.
2. Copy the client ID and client secret from Yahoo.
3. In your board's admin control panel, go to **Setup > Service providers > Connected accounts** and select **Yahoo**.
4. Enter the two values in **Client ID** and **Client secret**.
5. Select **Save**. Yahoo moves to **Active providers**, and its button appears on your board's login and registration pages straight away.

If Yahoo doesn't share a person's email address, the registration form asks for one.

## Check that it worked

1. In the **Connected accounts** list, select **Test provider** beside **Yahoo**, then select **Test**.
2. If Yahoo asks, log in and agree to share your details. You return to the admin control panel and see "Test passed!", with your Yahoo name and picture.
3. Log out of the board and open the login page. **Yahoo** is one of the buttons beside **Log in using**.

If the test fails, compare the redirect URL shown in the **Test provider** window with the one you gave Yahoo. They must match exactly. Then check the client ID and secret for missing characters or extra spaces.

## Undo the change

Go to **Setup > Service providers > Connected accounts**, select **Yahoo**, then select **Deactivate** and confirm. The Yahoo button disappears, and XenForo deletes the client ID and secret you entered.

Members who registered with Yahoo and never set a password must [reset their password](../../../using/account/reset-your-password.md) before they can log in, so tell them before you deactivate it.

## Related

- [Configure a connected account provider](./configure-a-connected-account-provider.md)
- [Connected accounts](../../../concepts/members/connected-accounts.md): what happens when someone logs in this way, and what XenForo stores
- [Log in with a connected account](../../../using/account/log-in-with-a-connected-account.md): the steps for a member
