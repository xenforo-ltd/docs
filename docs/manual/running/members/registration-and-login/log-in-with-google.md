---
title: Let members log in with Google
description: Register your board with Google, then enter the client ID and secret so people can register and log in with a Google account.
type: how-to
covers:
  - acp-task:XF:set-up-google-connected-account
replaces:
  - /manual/configuration/connected-accounts/google
verified: ""
sidebar_position: 9
---

Let people register and log in to your board with their Google account, so they don't need a separate password for it. XenForo calls this a [connected account](../../../concepts/members/connected-accounts.md). You register your board with Google, then enter the details Google gives you in the admin control panel. You need the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Have a Google account to own the registration.
- Work out your redirect URL, the address Google sends people back to after they log in. It's your board's address followed by `/connected_account.php`, such as `https://example.com/community/connected_account.php`. Start it with the **Board URL** from **Setup > Options > Basic options**, exactly as it's written there. On XenForo Cloud, use the address shown in the customer area on xenforo.com. Google accepts only addresses that start with `https://`.

## Steps

1. Follow Google's instructions to [create an OAuth client](https://support.google.com/cloud/answer/15549257) for a web application. Enter your redirect URL as an authorized redirect URI. If Google asks which data you need, XenForo uses only the `profile` and `email` scopes.
2. Copy the client ID and client secret. Google shows the secret only once.
3. Check the [publishing status](https://support.google.com/cloud/answer/15549945) of your Google project. While it's in testing, only the test users you list at Google can log in, so publish it before you offer it to members.
4. In your board's admin control panel, go to **Setup > Service providers > Connected accounts** and select **Google**.
5. Enter the two values in **Client ID** and **Client secret**.
6. Select **Save**. Google moves to **Active providers**, and its button appears on your board's login and registration pages straight away.

## Check that it worked

1. In the **Connected accounts** list, select **Test provider** beside **Google**, then select **Test**.
2. If Google asks, log in and agree to share your details. You return to the admin control panel and see "Test passed!", with your Google name and picture.
3. Log out of the board and open the login page. **Google** is one of the buttons beside **Log in using**.

If the test fails, compare the redirect URL shown in the **Test provider** window with the one you gave Google. They must match exactly. Then check the client ID and secret for missing characters or extra spaces.

## Undo the change

Go to **Setup > Service providers > Connected accounts**, select **Google**, then select **Deactivate** and confirm. The Google button disappears, and XenForo deletes the client ID and secret you entered.

Members who registered with Google and never set a password must [reset their password](../../../using/account/reset-your-password.md) before they can log in, so tell them before you deactivate it.

## Related

- [Configure a connected account provider](./configure-a-connected-account-provider.md)
- [Connected accounts](../../../concepts/members/connected-accounts.md): what happens when someone logs in this way, and what XenForo stores
- [Log in with a connected account](../../../using/account/log-in-with-a-connected-account.md): the steps for a member
