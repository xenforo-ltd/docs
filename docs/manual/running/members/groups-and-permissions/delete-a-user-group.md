---
title: Delete a user group
description: Delete a user group and understand what happens to its members.
type: how-to
covers:
  - acp-task:XF:delete-a-user-group
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Delete a [user group](../../../concepts/groups-and-permissions/user-groups.md), a named set of members, when you no longer need it. Its members keep their accounts and content, but they leave the group and lose the [permissions](../../../concepts/groups-and-permissions/permissions.md), title and banner it gave them. You need to be an administrator with the **Manage user groups** [admin permission](../../../concepts/groups-and-permissions/administrators.md). You can't delete the [four groups](../../../concepts/groups-and-permissions/built-in-user-groups.md) that every [board](../../../concepts/board/index.md) starts with.

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md). On XenForo Cloud, [back up now](../../../xenforo-cloud/backups/back-up-now.md) instead.
- Check what the group does, because all of its permissions go with it:
  - **Restrictions end.** If the group uses [**Never**](../../../concepts/groups-and-permissions/permission-values.md) to stop its members doing something, they may be able to do it again.
  - **Private forums can disappear.** If this is the only group that can see a [private forum](./make-a-forum-private.md), nobody can see that forum afterward, including you. Give another group access first.
- If members should move to another group, [batch update them](../users/batch-update-members.md) first. Once the group is gone, you can't search for the members who were in it. A batch update needs the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).
- Take the group out of any [user group promotion](./promote-members-automatically.md) that adds members to it (**Add user to user groups**), and any [user upgrade](../user-upgrades/create-a-user-upgrade.md) (**Additional user groups**). Deleting the group doesn't change them.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Groups & permissions > User groups**.

2. Select the delete icon next to the group. XenForo asks you to confirm.

   :::danger
   Deleting a user group can't be undone. Its settings, its permissions on the whole board and in every forum, and the list of who was in it are all lost.
   :::

3. Select **Delete**.

XenForo then takes the members out of the group. A large group can take a while, so leave the page open until it finishes. Members who had it as their primary group are moved to **Registered**. Members who had it as a secondary group keep their other groups.

## Check that it worked

The group is no longer in the list at **Groups & permissions > User groups**. If you [edit someone](../users/edit-a-member.md) who was in it, it's gone from their **User group** and **Secondary user groups** settings.

## Undo the change

You can't restore a deleted group from within XenForo. [Create it again](./create-a-user-group.md), set its permissions, then add its members.

To get the group back as it was, you'd have to [restore the whole board from a backup](../../../installing/back-up-and-move/restore.md), which also loses everything posted since.

## Related

- [Set user group permissions](./set-user-group-permissions.md): change what a group allows and keep the group
- [User groups](../../../concepts/groups-and-permissions/user-groups.md): primary and secondary groups
