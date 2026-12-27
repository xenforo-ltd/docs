---
title: Create an OAuth2 client
description: Register an application that can ask members for access to their account through OAuth2, and view or regenerate its secret.
type: how-to
covers:
  - acp-task:XF:create-an-oauth2-client
  - acp-navigation:XF:oAuthClients
  - route:XF:admin:oauth2/clients
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

An OAuth2 client is the record of an application, such as a mobile app or another website, that can ask your members for access to their accounts. Each member decides whether to agree, and the application never sees their password: see [how OAuth2 works](./index.md#oauth2). You need to be an administrator with the **Manage OAuth2 clients** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Get these from the application's author or its documentation:

- **Its redirect URIs**: the web addresses that members return to after they agree. They start with `https://` or `http://`.
- **Its client type**: confidential if it runs on a server, where it can keep a secret. Public if it runs on the member's own device, such as a mobile app, where it can't.
- **The scopes it needs**: the parts of members' accounts and the board it uses, such as `user:read` for reading profile information.

## Steps

1. In the admin control panel, go to **Setup > Service providers > OAuth2 clients**. If XenForo asks for your password, enter it.
2. Select **Add OAuth2 client**.
3. In **Title**, enter the application's name. In **Description**, you can say what it does. Members see both when they're asked to agree.
4. In **Client type**, select **Confidential** or **Public**.
5. In **Redirect URIs**, enter each address exactly as the application gives it. Another box appears when you fill in the last one.
6. If you like, enter a **Homepage URL**, which the application's name links to, and add a logo in **Image URL**.
7. In **Allowed scopes**, select only the ones the application needs. Don't select `auth`, `auth:login_token` or `alert:write`: they work only with a super user [API key](./create-an-api-key.md).
8. Leave **Client is active** selected, then select **Save**.
9. Select the client in the list. Copy these into the application:
   - **Client ID**
   - **Client secret**, for a confidential client. Select **View secret** to see all of it, and keep it as safe as a password.
   - **Authorization endpoint**, **Token endpoint** and **Token revocation endpoint**, if it asks for them. These are the addresses on your board that it uses.

## Check that it worked

1. In the application, start connecting to your board, and log in if you're asked to. Your board shows the application's name and what it's asking for.
2. Select **Authorize**. You return to the application.
3. On the board, open your [list of authorized applications](../../../using/account/authorized-applications.md). The application is there.

If you see "The provided redirect URI is not valid or does not match a registered redirect URI.", compare the address the application uses with **Redirect URIs**. Even a missing `/` at the end counts as different.

## Replace the client secret

If someone else may have seen the secret, open the client, select **Regenerate secret**, then **Regenerate client secret**. The old secret stops working, so put the new one into the application straight away. Members don't have to agree again.

## Undo the change

To stop the application for everyone, use the switch beside it in the list. While it's off, the application can't use any member's account. If you turn it back on, access that members gave earlier can work again.

Clearing a scope in **Allowed scopes** doesn't take it away from members who have already agreed. The application keeps that scope for them until they revoke the application.

:::danger
Deleting a client also deletes every member's agreement, and this can't be undone. If you create the client again, it gets a different ID and secret, and each member has to agree again.
:::

To remove the application for good, select the delete icon beside it in the list and confirm.

## Related

- [Revoke a member's applications](../../members/users/revoke-a-members-authorized-applications.md): stop an application for one member
- [Set up login with another XenForo board](../../members/registration-and-login/log-in-with-xenforo.md): the values to use when the application is a XenForo board
- [Call the REST API with OAuth2](../../../../devs/rest-api/call-the-api-with-oauth2.md): for developers
