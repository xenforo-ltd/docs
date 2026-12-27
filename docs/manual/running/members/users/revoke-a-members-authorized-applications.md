---
title: Revoke a member's applications
description: See which outside applications and accounts are linked to a member's account, and stop an application using it.
type: how-to
covers:
  - acp-task:XF:revoke-a-users-authorized-applications
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 18
---

An application is other software, such as a mobile app or another website, that a member has allowed to use their account on your board through OAuth2, a standard way to give access without sharing a password. If a member loses a device or no longer trusts an application, you can revoke its access for them. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

Members can do this themselves: see [Authorize and revoke applications](../../../using/account/authorized-applications.md).

## Steps

1. In the admin control panel, go to **Users > Search for users**, then [find the member](./find-a-member.md) and open their edit page.
2. Select the **Extra** tab. It has two lists:
   - **Connected accounts** shows the accounts on other sites, such as Google, that the member can [log in with](../../../concepts/members/connected-accounts.md). You can only look at these. The member has to disconnect one themselves.
   - **Authorised applications** shows the applications that can use the member's account. Ones that have been turned off for the whole board aren't listed.
3. Next to the application, select **Revoke**.
4. Select **Revoke access** to confirm.

The application can't use the member's account from then on. It may still have information it copied earlier. XenForo doesn't tell the member, so let them know yourself.

## Check that it worked

Open the **Extra** tab again. The application is no longer under **Authorised applications**.

## Undo the change

You can't give the access back yourself. The member can, by connecting the application to your board again and approving its request.

That also means revoking doesn't block an application. To stop it for every member, an administrator with the **Manage OAuth2 clients** admin permission can turn it off in **Setup > Service providers > OAuth2 clients**.

## Related

- [Create an OAuth2 client](../../communication-and-seo/integrations/create-an-oauth2-client.md): how an application is registered with your board
- [Change a member's password](./change-a-members-password.md): if someone else may be using the account
- [Edit a member](./edit-a-member.md)
