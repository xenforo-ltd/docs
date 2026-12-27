---
title: Delete your resource
description: Remove a resource you published from the board, and see what happens to its reviews and discussion thread.
type: how-to
covers:
  - feature:XFRM:delete-resource
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 18
---

You can delete a [resource](../index.md) you published, for example because it no longer works or you don't want to share it any more. The rest of its [resource team](../concepts/resource-teams.md) can't do this for you. You need the **Delete own resources** [permission](../../../concepts/groups-and-permissions/permissions.md).

## Before you start

Deleting takes away everything on the resource's page, so check that you don't want one of these instead:

- **To correct something:** [edit the resource](./edit-a-resource.md) or [release a new version](./release-a-new-version.md).
- **To remove one faulty file:** [delete that version](./delete-an-old-version.md).
- **To hand the resource to someone else:** ask a [moderator](../../../moderating/concepts/moderators.md) to [reassign it](../moderating/reassign-a-resource.md).

If you go ahead, keep your own copy of the files and the description.

## Steps

1. [Open your resource](../using/view-an-authors-resources.md), then open the **•••** (**More options**) menu above the description and select **Delete resource**.

2. Enter a **Reason for deletion** if you like. People who can view deleted resources can see it.

   If you see **Deletion type** instead, you also have a moderator permission. Leave **Remove from public view** selected. **Permanently delete** removes the resource for good, and nobody can bring it back. See [Soft deletion and permanent deletion](../../../concepts/content/soft-and-permanent-deletion.md).

   :::danger
   Deleting a resource also takes away its files, updates and reviews, including what other members wrote. You can't bring it back yourself.
   :::

3. Select **Delete**.

## Check that it worked

The [category](../concepts/categories.md) that held the resource opens, and the resource is no longer in it or under **Your resources**, unless you can view deleted resources.

If the resource had a [discussion thread](../concepts/discussion-threads.md), the thread stays, unless the board is set to delete it. By default, XenForo closes the thread, adds "\[Deleted]" to its title and posts a reply in your name: "This resource has been removed and is no longer available."

## Undo the change

Ask a moderator to [restore the resource](../moderating/delete-and-restore-resources.md). They can bring back all of it, unless it was permanently deleted.

## Related

- [Edit or delete a resource update](./edit-or-delete-an-update.md): remove one update instead
- [Resource Manager options](../reference/options.md): for administrators, choose what happens to the thread
