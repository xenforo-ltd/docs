---
title: Let members log in with GitHub
description: Register your board with GitHub, then enter the client ID and secret so people can register and log in with a GitHub account.
type: how-to
covers:
  - acp-task:XF:set-up-github-connected-account
replaces:
  - /manual/configuration/connected-accounts/github
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

Let people register and log in to your board with their GitHub account, so they don't need a separate password for it. XenForo calls this a [connected account](../../../concepts/members/connected-accounts.md). You register your board with GitHub, then enter the details GitHub gives you in the admin control panel. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Have a GitHub account to own the registration.
- Work out your redirect URL, the address GitHub sends people back to after they log in. It's your board's address followed by `/connected_account.php`, such as `https://example.com/community/connected_account.php`. Start it with the **Board URL** from **Setup > Options > Basic options**, exactly as it's written there. On XenForo Cloud, there's no **Board URL** field: start it with your board's address as the customer area on xenforo.com shows it.

## Steps

1. Follow GitHub's instructions to [create an OAuth app](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app). Choose an OAuth app, not a GitHub App. Enter your redirect URL as the authorization callback URL.
2. Copy the client ID and a client secret from GitHub.
3. In your board's admin control panel, go to **Setup > Service providers > Connected accounts** and select **GitHub**.
4. Enter the two values in **Client ID** and **Client secret**.
5. Select **Save**. GitHub moves to **Active providers**, and its button appears on your board's login and registration pages straight away.

XenForo takes an email address from the person's public GitHub profile. If they keep theirs private, the registration form asks for one.

## Check that it worked

[Test the provider](./configure-a-connected-account-provider.md), which also covers what to compare if the test fails. If GitHub asks, log in and agree to share your details. You should see "Test passed!", with your GitHub name and picture. **Name** reads "N/A" if your GitHub profile has no name, which is not a fault.

## Undo the change

[Deactivate the provider](./configure-a-connected-account-provider.md). The GitHub button disappears, and XenForo deletes the client ID and secret you entered.

Members who registered with GitHub and never set a password must [reset their password](../../../using/account/reset-your-password.md) before they can log in, so tell them before you deactivate it.

## Related

- [Configure a connected account provider](./configure-a-connected-account-provider.md)
- [Connected accounts](../../../concepts/members/connected-accounts.md): what happens when someone logs in this way, and what XenForo stores
- [Log in with a connected account](../../../using/account/log-in-with-a-connected-account.md): the steps for a member
