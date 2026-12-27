---
title: Create a user group
description: Create a user group, set its permissions and how its members' names and banners look.
type: how-to
covers:
  - acp-task:XF:create-a-user-group
  - acp-navigation:XF:userGroups
  - route:XF:admin:user-groups
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A [user group](../../../concepts/groups-and-permissions/user-groups.md) is a named set of members that you can give [permissions](../../../concepts/groups-and-permissions/permissions.md) to: the things they may do on your [board](../../../concepts/board/index.md). Every board starts with [four groups](../../../concepts/groups-and-permissions/built-in-user-groups.md). Create another when some members should be able to do more, or less, than the rest, or when you want them to stand out. Examples are "Supporters" for members who pay, or "Restricted" for members who break the rules. You need to be an administrator with the **Manage user groups** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Decide what the group's members should have that others don't. Members stay in the **Registered** group as well, so the new group needs only the differences. You don't have to copy the permissions they already have.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Groups & permissions > User groups**.
2. Select **Add user group**.
3. Enter a **Title** of up to 50 characters.
4. In **Display styling priority**, enter a number. A member's title and name styling come from whichever of their groups has the highest number, although a custom title set for that one member shows instead of a group's. **Registered** has 0, **Moderating** has 900 and **Administrative** has 1000 on a new board, so a number such as 100 puts your group above ordinary members and below your staff.
5. If you want the group's members to look different, fill in the title, username and banner settings. A banner is a small label under a member's name. See [Style a user group's names and banners](./style-a-user-group.md). You can also leave these and come back later.
6. Set the group's permissions, further down the same page. They all start at **No**, or 0 for a limit, which means the group adds nothing. Choose **Yes** for what the group should add, or [**Never**](../../../concepts/groups-and-permissions/permission-values.md) for what its members must not do, whatever their other groups allow. [Set user group permissions](./set-user-group-permissions.md) explains each control.
7. Select **Save**.

The group has no members yet. Add them in one of these ways, as a secondary group so that they stay in **Registered**:

- one at a time: [edit a member](../users/edit-a-member.md) and select the group under **Secondary user groups**
- many at once: in a [batch update](../users/batch-update-members.md), set **Add secondary user group**
- automatically, with a [user group promotion](./promote-members-automatically.md) or a [user upgrade](../user-upgrades/create-a-user-upgrade.md) that members pay for

Adding members by hand, one at a time or in a batch, needs the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Check that it worked

The new group is in the list at **Groups & permissions > User groups**. Once it has a member, [analyze that member's permissions](./analyze-permissions.md) to see that they get what you set. That also needs **Manage users and moderators**.

## Undo the change

To change the group's settings, select it in the list. To remove it, [delete the user group](./delete-a-user-group.md).

## Related

- [Set node permissions](./set-node-permissions.md): give the group different permissions in one forum
- [Make a forum private](./make-a-forum-private.md): create a forum that only this group can see
- [Permission values: Yes, No and Never](../../../concepts/groups-and-permissions/permission-values.md)
