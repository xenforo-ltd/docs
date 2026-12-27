---
title: Delete and restore resources
description: Hide or erase a member's resource, explain why in its discussion thread, and restore one that was hidden.
type: how-to
covers:
  - mod-action:XFRM:delete-resources
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

As a [moderator](../../../moderating/concepts/moderators.md), you can remove a member's resource from [XenForo Resource Manager](../index.md). You can hide it, so that it can be restored, or erase it permanently. [Soft deletion and permanent deletion](../../../concepts/content/soft-and-permanent-deletion.md) compares the two. Hiding is the safer choice for almost everything. To hide a resource, you need the **Delete any resources** [permission](../../../concepts/groups-and-permissions/permissions.md). Erasing and restoring need more.

## Before you start

- Before you delete anything permanently, consider whether you might need it as evidence. If so, hide it instead, or ask an administrator to [back up the board](../../../installing/back-up-and-move/back-up.md) first.

- You need these permissions:

  | To | Permissions |
  | --- | --- |
  | Hide | **Delete any resources** |
  | Erase permanently | **Delete any resources** and **Hard-delete any resources** |
  | Restore | **Undelete resources** and **View deleted resources** |

- To remove one [update](./delete-and-restore-updates.md) or an [old version](./edit-members-resources.md#delete-an-old-version), you don't need to delete the resource.

## Steps

### Delete a resource

1. Open the resource, select the **•••** (**More options**) button near **Watch**, then select **Delete resource**. To delete several at once, [select them with the checkboxes](./moderate-several-resources.md) instead.

2. Choose the **Deletion type**:

   - **Remove from public view** hides it. You can enter a reason, which only people who can view deleted resources see.
   - **Permanently delete** erases it.

   If you can't delete permanently, you see only **Reason for deletion**, and the resource is hidden.

3. If you want to explain the deletion to everyone, enter a **Public deletion reason**. XenForo quotes it in a post in the resource's [discussion thread](../concepts/discussion-threads.md). The box is there only if the resource has a thread and the board posts about deletions, which it does by default.

4. To tell the author, select **Notify author of this action.** and enter a reason for them to read. See [Notify members about moderation actions](../../../moderating/basics/notify-members.md).

   :::danger
   **Permanently delete** erases the resource with its files, versions, updates and reviews. It can also erase ratings and reviews that belong to other resources. This can't be undone.
   :::

5. Select **Delete**.

### Restore a resource

1. Open the [category](../concepts/categories.md) the resource was in. If you're allowed to view deleted resources, it's still in the list, faded and with its title crossed out.
2. Select its title to open it. A notice says who deleted it, when and why.
3. Select **Undelete**, near **Watch**, then select **Undelete** again to confirm.

Restoring always makes the resource visible, even if it was waiting for [approval](./approve-resources.md) when it was deleted, so look at it first. Updates that were deleted separately stay deleted.

## Check that it worked

Members no longer see a deleted resource, and neither does its author. A restored one is back in its category, without the notice.

## What happens to the discussion thread

The thread stays in its forum, even if you erase the resource. By default, XenForo makes these changes to it when you delete a resource:

- It adds a post saying that the resource is no longer available, with your public reason if you gave one. The post is in the name of the resource's author, not yours.
- It locks the thread, if the thread was created for the resource. If you hide the resource, it also adds `[Deleted]` to the thread's title.

Restoring the resource unlocks the thread and puts its title back, but leaves the post there. An administrator can change all of this with **Resource deletion thread action** in the [Resource Manager options](../reference/options.md).

## Undo the change

Restore a resource you hid, or delete one you restored. A permanently deleted resource can't be recovered from within XenForo. An administrator can [restore a backup](../../../installing/back-up-and-move/restore.md), but that also loses everything added to the board since.

## Related

- [Deleted and unapproved resources](../concepts/hidden-resources.md): who can see deleted resources
- [Clean up a spammer](../../../moderating/members/clean-up-a-spammer.md): remove everything a spammer added
- [Moderate resource reviews](./moderate-reviews.md)
