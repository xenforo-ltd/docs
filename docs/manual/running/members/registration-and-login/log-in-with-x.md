---
title: Let members log in with X (Twitter)
description: Connect an existing X app to your board so people can register and log in with an X (Twitter) account. New X apps can't be used.
type: how-to
covers:
  - acp-task:XF:set-up-x-connected-account
replaces:
  - /manual/configuration/connected-accounts/twitter
verified: ""
sidebar_position: 12
---

Let people register and log in to your board with their X (formerly Twitter) account, so they don't need a separate password for it. XenForo calls this a [connected account](../../../concepts/members/connected-accounts.md). You connect your board to an app in your X developer account by entering its keys in the admin control panel. You need the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

:::warning
You can set this up only with an older X app. XenForo 2.3 logs people in with OAuth 1.0a, a login method that X has [turned off for newly created apps](https://docs.x.com/fundamentals/developer-apps). X says it will retire the method for every app on March 31, 2027.
:::

## Before you start

- Have an X app that already has OAuth 1.0a turned on. If you don't have one, you can't offer X login.
- Work out your redirect URL, the address X sends people back to after they log in. It's your board's address followed by `/connected_account.php`, such as `https://example.com/community/connected_account.php`. Start it with the **Board URL** from **Setup > Options > Basic options**, exactly as it's written there. On XenForo Cloud, use the address shown in the customer area on xenforo.com.

## Steps

1. In X's [developer console](https://developer.x.com/), open the settings of your app. Add your redirect URL as a callback URL, and make sure the app is allowed to be used to [log in with X](https://docs.x.com/fundamentals/authentication/guides/log-in-with-x).
2. Copy the app's API key and API key secret. XenForo calls these the consumer key and consumer secret. Don't use the client ID and client secret, which are for a different login method.
3. In your board's admin control panel, go to **Setup > Service providers > Connected accounts** and select **X**.
4. Enter the two values in **Consumer key** and **Consumer secret**.
5. Select **Save**. X moves to **Active providers**, and its button appears on your board's login and registration pages straight away.

XenForo doesn't get an email address from X, so the registration form asks people for one.

## Check that it worked

1. In the **Connected accounts** list, select **Test provider** beside **X**, then select **Test**.
2. If X asks, log in and agree to share your details. You return to the admin control panel and see "Test passed!", with your X name, username and picture.
3. Log out of the board and open the login page. **X** is one of the buttons beside **Log in using**.

If the test fails, compare the redirect URL shown in the **Test provider** window with the one you gave X. They must match exactly. Then check the consumer key and secret for missing characters or extra spaces.

## Undo the change

Go to **Setup > Service providers > Connected accounts**, select **X**, then select **Deactivate** and confirm. The X button disappears, and XenForo deletes the consumer key and secret you entered.

Members who registered with X and never set a password must [reset their password](../../../using/account/reset-your-password.md) before they can log in, so tell them before you deactivate it.

## Related

- [Configure a connected account provider](./configure-a-connected-account-provider.md)
- [Connected accounts](../../../concepts/members/connected-accounts.md): what happens when someone logs in this way, and what XenForo stores
- [Log in with a connected account](../../../using/account/log-in-with-a-connected-account.md): the steps for a member
