---
title: Set up login with another XenForo board
description: Let people register and log in to your board with their account on another XenForo board, using an OAuth2 client on that board.
type: how-to
covers:
  - acp-task:XF:set-up-xenforo-connected-account
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 13
---

If you run two XenForo boards, people can use their account on one to register and log in to the other. XenForo calls this a [connected account](../../../concepts/members/connected-accounts.md). The boards stay separate: each keeps its own members, [user groups](../../../concepts/groups-and-permissions/user-groups.md) and content.

These steps let people log in to **your board** with an account from **the other board**. You need an administrator account on both: with the **Manage OAuth2 clients** [admin permission](../../../concepts/groups-and-permissions/administrators.md) on the other board, and **Manage users and moderators** on your board.

## Before you start

- The other board must run XenForo 2.3 or later.
- The other board's web server must accept [friendly URLs](../../../installing/server/set-up-friendly-urls.md). To check, open `<other-board-url>/oauth2/authorize` in a browser, with that board's address in place of `<other-board-url>`. If the page has that board's own header and style, even with a login form or an error message, it's ready. If it's a plain "not found" page without them, set up friendly URLs there first.
- The other board's REST API (the way other programs exchange data with a board), which XenForo uses to read the member's details, must be on. It is unless someone turned it off in [`config.php`](../../../installing/config/admin-api-and-payments.md).
- You can connect your board to only one other XenForo board this way.

## Steps

### Create an OAuth2 client on the other board

An [OAuth2 client](../../communication-and-seo/integrations/create-an-oauth2-client.md) is the record that lets your board ask the other one who a person is.

1. In the other board's admin control panel, go to **Setup > Service providers > OAuth2 clients** and select **Add OAuth2 client**. You may be asked for your password.
2. In **Title**, enter your board's name. People see it when the other board asks them to agree.
3. Leave **Client type** set to **Confidential**.
4. In **Redirect URIs**, enter your board's address followed by `/connected_account.php`, such as `https://example.com/community/connected_account.php`. The first part must match your board's **Board URL**, in **Setup > Options > Basic options**. On XenForo Cloud, there's no **Board URL** field: use your board's address as the customer area on xenforo.com shows it.
5. In **Allowed scopes**, select `user:read`. Your board needs no others.
6. Make sure **Client is active** is selected, then select **Save**.
7. Select the client in the list. Copy the **Client ID**, then select **View secret** and copy the **Client secret**.

### Enter the details on your board

1. In your board's admin control panel, go to **Setup > Service providers > Connected accounts** and select **XenForo**.
2. In **Display title**, enter the other board's name. It becomes the text on the login button.
3. In **Board URL**, enter the other board's address, without a `/` or `index.php` at the end.
4. Enter the **Client ID** and **Client secret** you copied.
5. Select **Save**. The provider moves to **Active providers** under its display title, and its button appears on your board's login and registration pages straight away.

To let people log in the other way round too, repeat both parts with the boards swapped.

## Check that it worked

[Test the provider](./configure-a-connected-account-provider.md), which is listed under the other board's name. Log in to the other board if it asks, then select **Authorize**. You should see "Test passed!", with your name and picture from the other board.

If the other board says "The provided redirect URI is not valid or does not match a registered redirect URI.", copy the URL shown in the **Test provider** window into the client's **Redirect URIs**.

## Undo the change

Members who registered this way and never set a password must [reset their password](../../../using/account/reset-your-password.md) before they can log in, so tell them first. Then, on your board, [deactivate the provider](./configure-a-connected-account-provider.md). XenForo deletes the details you entered.

:::danger
Deleting the client on the other board also deletes every member's agreement to it, and this can't be undone.
:::

On the other board, delete the client, or clear **Client is active**.

## Related

- [Create an OAuth2 client](../../communication-and-seo/integrations/create-an-oauth2-client.md)
- [Configure a connected account provider](./configure-a-connected-account-provider.md)
- [Connected accounts](../../../concepts/members/connected-accounts.md): what happens when someone logs in this way, and what XenForo stores
- [Log in with a connected account](../../../using/account/log-in-with-a-connected-account.md): the steps for a member
