---
title: Add a forum moderator
description: Make a member a moderator of one forum or category, and choose which moderation tools they can use there.
type: how-to
covers:
  - acp-task:XF:add-a-forum-moderator
  - route:XF:admin:moderators/content
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A forum moderator is a [moderator](../../../moderating/concepts/moderators.md) who looks after the threads and posts in one [forum](../../../concepts/forums/index.md), or in a category and every forum inside it. Add one when someone knows a subject well but doesn't need to moderate the rest of the board. For someone who moderates everything, [add a super moderator](./add-a-super-moderator.md). You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- The person needs an account on your board. If they don't have one, ask them to register or [create it for them](../users/create-a-member.md).
- If the forum is private, [give them access to it](../groups-and-permissions/set-node-permissions.md). Being its moderator doesn't let them see it.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Groups & permissions > Staff > Moderators**.
2. Select **Add moderator**.
3. In **Moderator username**, enter the member's username.
4. In **Type of moderator**, select **Forum moderator**, then choose the forum or category from the list next to it.
5. Select **Add moderator...**. A form opens, with the forum's name at the top. They aren't added until you save it.
6. Leave **Display user as staff** selected to show the member publicly as staff, for example in the **Staff members** list on the [members page](../../../using/profiles/members-list.md), which the **Members** tab at the top of the board opens. It gives them no extra powers.
7. In **Add moderator to user groups**, you can select [user groups](../../../concepts/groups-and-permissions/user-groups.md) to put them in for as long as they're a moderator, such as **Moderating**. This is optional.
8. Under [**Forum moderator permissions**](../../../reference/permissions/forum-moderator.md), at the end of the form, select what they can do in this forum. None is selected for you.
9. Look at the other groups, such as [**General moderator permissions**](../../../reference/permissions/general-moderator.md). These [permissions](../../../concepts/groups-and-permissions/permissions.md) apply to the whole board, even for a forum moderator. For example, **Ban users** lets them ban a member from the board, not only from this forum. Select only the ones you want them to have everywhere, and don't use the **Select all** checkbox above the groups, which selects these too.
10. Select **Save**.

To make the same person a moderator of another forum, repeat the steps. The forum moderator permissions are separate for each forum. The staff setting, the user groups and the board-wide permissions are shared, so changing them for one forum changes them for all.

## Check that it worked

On the **Moderators** page, under **Content moderators**, the member's name has the forum below it. When they next open the board, they see a **Moderator** menu in a bar at the top of the page, and the tools you selected work on threads in that forum.

## Undo the change

[Remove the moderator](./edit-or-remove-a-moderator.md#remove-a-moderator) from the forum. Their account stays.

## Related

- [Edit or remove a moderator](./edit-or-remove-a-moderator.md): change these choices later
- [Moderating a board](../../../moderating/index.md): the guides to send your new moderator
- [A moderation option is missing](../../../moderating/basics/moderator-tool-missing.md)
