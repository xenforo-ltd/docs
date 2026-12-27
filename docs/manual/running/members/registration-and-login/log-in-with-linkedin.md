---
title: Let members log in with LinkedIn
description: Register your board with LinkedIn, then enter the client ID and secret so people can register and log in with a LinkedIn account.
type: how-to
covers:
  - acp-task:XF:set-up-linkedin-connected-account
replaces:
  - /manual/configuration/connected-accounts/linkedin
verified: ""
sidebar_position: 10
---

:::warning[Unconfirmed]
It hasn't been confirmed that XenForo 2.3 can read a member's details from LinkedIn, which has changed how websites request them. Run the test on this page as soon as you've saved the details, and keep LinkedIn login only if it passes.
:::

Let people register and log in to your board with their LinkedIn account, so they don't need a separate password for it. XenForo calls this a [connected account](../../../concepts/members/connected-accounts.md). You register your board with LinkedIn, then enter the details LinkedIn gives you in the admin control panel. You need the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Have a LinkedIn account to own the registration. LinkedIn may also ask you to [associate the app with a LinkedIn Page](https://www.linkedin.com/help/linkedin/answer/a548360), which an administrator of that page has to approve.
- Work out your redirect URL, the address LinkedIn sends people back to after they log in. It's your board's address followed by `/connected_account.php`, such as `https://example.com/community/connected_account.php`. Start it with the **Board URL** from **Setup > Options > Basic options**, exactly as it's written there. On XenForo Cloud, use the address shown in the customer area on xenforo.com. It must start with `https://`.

## Steps

1. Create an app in LinkedIn's [developer portal](https://www.linkedin.com/developers/apps/), and add your redirect URL to it.
2. Request the [Sign in with LinkedIn using OpenID Connect](https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/sign-in-with-linkedin-v2) product for the app. XenForo asks for the `openid`, `profile` and `email` permissions, which come with it.
3. Copy the client ID and client secret from LinkedIn.
4. In your board's admin control panel, go to **Setup > Service providers > Connected accounts** and select **Linkedin**, as XenForo spells it.
5. Enter the two values in **Client ID** and **Client secret**.
6. Select **Save**. The provider moves to **Active providers**, and its button appears on your board's login and registration pages straight away, so run the test below now.

## Check that it worked

1. In the **Connected accounts** list, select **Test provider** beside **Linkedin**, then select **Test**.
2. If LinkedIn asks, log in and agree to share your details. You return to the admin control panel and see the message "Test passed!". **Name** reads "N/A" even when the test passes.
3. Log out of the board and open the login page. **Linkedin** is one of the buttons beside **Log in using**.

If the test fails, compare the redirect URL shown in the **Test provider** window with the one you gave LinkedIn. They must match exactly. Then check the client ID and secret for missing characters or extra spaces.

If you see "Test failed while connecting with Linkedin. Unable to retrieve provider key.", LinkedIn accepted the login but XenForo couldn't read your account's ID. Deactivate the provider, because members can't use it either.

## Undo the change

Go to **Setup > Service providers > Connected accounts**, select **Linkedin**, then select **Deactivate** and confirm. The LinkedIn button disappears, and XenForo deletes the client ID and secret you entered.

Members who registered with LinkedIn and never set a password must [reset their password](../../../using/account/reset-your-password.md) before they can log in, so tell them before you deactivate it.

## Related

- [Configure a connected account provider](./configure-a-connected-account-provider.md)
- [Connected accounts](../../../concepts/members/connected-accounts.md): what happens when someone logs in this way, and what XenForo stores
- [Log in with a connected account](../../../using/account/log-in-with-a-connected-account.md): the steps for a member
