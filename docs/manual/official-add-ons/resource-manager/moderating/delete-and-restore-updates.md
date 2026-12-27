---
title: Delete and restore resource updates
description: Remove a single update from a member's resource, or bring back one that was hidden.
type: how-to
covers:
  - mod-action:XFRM:moderate-resource-updates
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

An [update](../concepts/versions-and-updates.md) is news that an author posts about their resource in [XenForo Resource Manager](../index.md), such as what has changed in a new release. As a [moderator](../../../moderating/concepts/moderators.md), you can delete one update and leave the rest of the resource alone. You can hide it, so that it can be restored, or erase it permanently. [Soft deletion and permanent deletion](../../../concepts/content/soft-and-permanent-deletion.md) compares the two. To hide an update, you need the **Delete any resources** [permission](../../../concepts/groups-and-permissions/permissions.md). Erasing and restoring need more.

## Before you start

- Before you delete anything permanently, consider whether you might need it as evidence. If so, hide it instead, or ask an administrator to [back up the board](../../../installing/back-up-and-move/back-up.md) first.

- You need the same permissions as for whole resources:

  | To | Permissions |
  | --- | --- |
  | Hide | **Delete any resources** |
  | Erase permanently | **Delete any resources** and **Hard-delete any resources** |
  | Restore | **Undelete resources** and **View deleted resources** |

- The description on the **Overview** tab isn't an update, so you can't delete it by itself. [Edit it](./edit-members-resources.md), or [delete the resource](./delete-and-restore-resources.md).

## Steps

### Delete an update

1. Open the resource, then select the **Updates** tab.

2. Below the update, select **Delete**. On a narrow screen, select **•••** below it first.

3. Choose the **Deletion type**:

   - **Remove from public view** hides it. You can enter a reason, which only people who can view deleted resources see.
   - **Permanently delete** erases it.

   If you can't delete permanently, you see only **Reason for deletion**, and the update is hidden.

4. To tell the resource's author, select **Notify author of this action.** and enter a reason for them to read. The alert goes to the author even if someone on their [team](../concepts/resource-teams.md) posted the update.

   :::danger
   **Permanently delete** erases the update with its attachments. This can't be undone.
   :::

5. Select **Delete**.

Two related things stay, so remove them yourself if you need to:

- **A version released with the update:** [delete it from the version history](./edit-members-resources.md#delete-an-old-version), if it isn't the current one.
- **The post about the update** in the resource's [discussion thread](../concepts/discussion-threads.md): [delete the post](../../../moderating/posts/delete-posts.md).

### Restore an update

1. Open the resource, then select the **Updates** tab. If you're allowed to view deleted resources, the update is still there, with a notice that says who deleted it, when and why.
2. Below it, select **Undelete**. On a narrow screen, select **•••** first.
3. Select **Undelete** to confirm.

Restoring always makes the update visible, even if it was waiting for [approval](./approve-resources.md) when it was deleted, so read it first.

## Check that it worked

Members no longer see a deleted update on the **Updates** tab. If it was the resource's only update, they don't see the tab either. A restored update is back, without the notice.

## Undo the change

Restore an update you hid, or delete one you restored. A permanently deleted update can't be recovered from within XenForo.

## Related

- [Edit members' resources and updates](./edit-members-resources.md): correct an update instead of removing it
- [Edit or delete a resource update](../publishing/edit-or-delete-an-update.md): what authors can do themselves
