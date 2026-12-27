---
title: Let members log in with Microsoft
description: Register your board with Microsoft, then enter the client ID and secret so people can register and log in with a personal Microsoft account.
type: how-to
covers:
  - acp-task:XF:set-up-microsoft-connected-account
replaces:
  - /manual/configuration/connected-accounts/microsoft
verified: ""
sidebar_position: 11
---

:::warning[Unconfirmed]
It hasn't been confirmed that Microsoft still supports the service XenForo 2.3 uses to read a member's details. Run the test on this page as soon as you've saved the details, and keep Microsoft login only if it passes.
:::

Let people register and log in to your board with their personal Microsoft account, such as an Outlook.com or Xbox account, so they don't need a separate password for it. XenForo calls this a [connected account](../../../concepts/members/connected-accounts.md). You register your board with Microsoft, then enter the details Microsoft gives you in the admin control panel. You need the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md). Work and school accounts can't be used.

## Before you start

- Have a Microsoft account that can register applications in Microsoft Entra, Microsoft's service for managing them.
- Work out your redirect URL, the address Microsoft sends people back to after they log in. It's your board's address followed by `/connected_account.php`, such as `https://example.com/community/connected_account.php`. Start it with the **Board URL** from **Setup > Options > Basic options**, exactly as it's written there. On XenForo Cloud, use the address shown in the customer area on xenforo.com. Microsoft accepts only addresses that start with `https://`.

## Steps

1. Follow Microsoft's instructions to [register an application](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app). For the supported account types, choose an option that includes personal Microsoft accounts.
2. [Add your redirect URL](https://learn.microsoft.com/en-us/entra/identity-platform/how-to-add-redirect-uri) to the application, for the Web platform.
3. [Add a client secret](https://learn.microsoft.com/en-us/entra/identity-platform/how-to-add-credentials), and copy its value, not its ID. Microsoft shows the value only once. Note the date it expires, which is at most two years away: Microsoft login stops working then unless you've entered a new secret in XenForo.
4. Copy the application (client) ID.
5. In your board's admin control panel, go to **Setup > Service providers > Connected accounts** and select **Microsoft**.
6. Enter the application (client) ID in **Client ID** and the secret's value in **Client secret**.
7. Select **Save**. Microsoft moves to **Active providers**, and its button appears on your board's login and registration pages straight away, so run the test below now.

## Check that it worked

1. In the **Connected accounts** list, select **Test provider** beside **Microsoft**, then select **Test**.
2. If Microsoft asks, log in and agree to share your details. You return to the admin control panel and see "Test passed!", with your Microsoft name and picture.
3. Log out of the board and open the login page. **Microsoft** is one of the buttons beside **Log in using**.

If the test fails, compare the redirect URL shown in the **Test provider** window with the one you gave Microsoft. They must match exactly. Then check the client ID and secret for missing characters or extra spaces.

If those are right and the test still fails, deactivate the provider, because members can't use it either.

## Undo the change

Go to **Setup > Service providers > Connected accounts**, select **Microsoft**, then select **Deactivate** and confirm. The Microsoft button disappears, and XenForo deletes the client ID and secret you entered.

Members who registered with Microsoft and never set a password must [reset their password](../../../using/account/reset-your-password.md) before they can log in, so tell them before you deactivate it.

## Related

- [Configure a connected account provider](./configure-a-connected-account-provider.md)
- [Connected accounts](../../../concepts/members/connected-accounts.md): what happens when someone logs in this way, and what XenForo stores
- [Log in with a connected account](../../../using/account/log-in-with-a-connected-account.md): the steps for a member
