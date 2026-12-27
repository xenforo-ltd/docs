---
title: Set permissions for one member
description: Give one user permissions that differ from the user groups they're in.
type: how-to
covers:
  - acp-task:XF:set-user-permissions
  - acp-navigation:XF:userPermissions
  - route:XF:admin:permissions/users
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A member normally gets their [permissions](../../../concepts/groups-and-permissions/permissions.md), the things they may do on your [board](../../../concepts/board/index.md), from the [user groups](../../../concepts/groups-and-permissions/user-groups.md) they're in. You can also set permissions for one member alone, for example to stop one person starting [threads](../../../concepts/content/threads-and-posts.md). You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Use a group instead if a second member may ever need the same. [Create a user group](./create-a-user-group.md) and add them both, so there's one place to change it.
- To give someone moderation tools, [add them as a moderator](../staff/index.md). If they're one already, change what they can do by [editing the moderator](../staff/edit-or-remove-a-moderator.md). A moderator's board-wide permissions also appear in the settings below, so take care not to clear them.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Groups & permissions > Permissions > User permissions**.
2. In **Set permissions for user**, enter the member's username, then select **Proceed...**. If the member already has permissions of their own, you can select them under **Users with permissions set** instead.
3. Find the permission. You can type part of its name in the **Filter...** box above the list. The page shows only what's set for this member alone, so a permission can say **No** here even though a group allows it.
4. Choose a value:
   - **Yes** gives the member the permission, unless one of their groups says **Never**.
   - **No** leaves it to their groups. It doesn't take anything away.
   - **Never** takes the permission away, whatever their groups say.
5. If the permission is a limit, enter a number or select **Unlimited**. The member gets the highest limit from here and their groups, so you can raise a limit but not lower it.
6. Select **Save**.

You can also reach these settings from the **Permissions** tab when you [edit a member](../users/edit-a-member.md).

These permissions apply across the whole board. To treat a member differently in one forum, [set node permissions](./set-node-permissions.md) for them there, which needs the **Manage nodes** admin permission.

## Check that it worked

The member is listed under **Users with permissions set** on the **User permissions** page. To see the final result, [analyze their permissions](./analyze-permissions.md).

## Undo the change

Select the member under **Users with permissions set**, set what you changed back to its earlier value (**No**, or 0 for a limit, if you hadn't set it), then save. Once nothing is set for them, they leave the list.

## Related

- [Permission values: Yes, No and Never](../../../concepts/groups-and-permissions/permission-values.md)
- [Set user group permissions](./set-user-group-permissions.md)
- [Ban, discourage and warn members](../../spam-and-safety/bans-and-warnings/index.md): other ways to deal with someone who breaks the rules
