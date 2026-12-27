---
title: Create a member account
description: Create a member account from the admin control panel.
type: how-to
covers:
  - acp-task:XF:create-a-user
  - acp-navigation:XF:createNewUser
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Most members create their own account by registering on your board. You can also create one for them in the admin control panel, for example when your board is closed to new registrations, or when you want a test account to see the board as a member does. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

XenForo doesn't email the person about an account you create. Decide how you'll give them their username and password.

## Steps

1. In the admin control panel, go to **Users > Create new user**.
2. In **Username**, enter a name that no other member has. It can be up to 50 characters, and can't contain a comma or look like an email address. The other [username rules for people who register](../../../reference/options/user-registration.md) don't apply here.
3. In **Email**, enter the person's email address. You can leave it empty, but then XenForo can't email them, and they can't reset a lost password themselves.
4. In **Password**, enter a password. XenForo doesn't check how strong it is.
5. Leave **User group** set to **Registered**, the [group every member normally belongs to](../../../concepts/groups-and-permissions/built-in-user-groups.md). To give the member anything extra, select [user groups](../../../concepts/groups-and-permissions/user-groups.md) under **Secondary user groups**.
6. Leave **User state** set to **Valid**, so that they can use the account straight away. The other [user states](../../../concepts/members/user-states.md) hold an account back.
7. To make the person replace your password when they first log in, set [**Security lock**](../../../concepts/members/security-locks.md) to **Locked: User must change password**.
8. Fill in anything else you know. The preferences and privacy settings start with your board's defaults for new members, except **Language**, which starts as the one you use in the admin control panel. The member can change them later. [Edit a member](./edit-a-member.md) describes each part of the form.
9. Select **Save**.

## Check that it worked

The **Search for users** page opens with **Changes saved** at the top. Below that message is a link made of **Edit**, the member's name and **again**. Select it to open the account again.

## Undo the change

[Delete the member](./delete-a-member.md). If they might need the account later, set **User state** to **Disabled** instead.

## Related

- [Configure registration](../registration-and-login/configure-registration.md): how people create their own accounts
- [Change a member's password](./change-a-members-password.md)
- [Add an administrator](../staff/add-an-administrator.md): give an account access to the admin control panel
- [Import a member from another board](../../spam-and-safety/terms-and-privacy/import-a-members-data.md)
