---
title: Sort, edit and delete media categories
description: Reorder the category tree, change a category or delete it along with its contents.
type: how-to
covers:
  - acp-task:XFMG:edit-sort-delete-categories
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

You can change the order of your [media categories](../concepts/categories.md) (the sections of the [Media Gallery](../index.md)), edit their settings, or delete the ones you don't need. You need to be an administrator with the **Manage media gallery** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Before you delete a category:

- [Back up your board](../../../installing/back-up-and-move/back-up.md).
- [Move any media and albums](../moderating/move-media-and-albums.md) you want to keep to another category.

:::note[XenForo Cloud]
On XenForo Cloud, [back up now](../../../xenforo-cloud/backups/back-up-now.md) instead.
:::

## Steps

### Sort categories

1. In the admin control panel, go to **Media > Media categories**, then select **Sort**.
2. Drag a category up or down by the icon at its left. To put it inside another category, drag it directly below that one, then to the right.
3. Select **Save**.

A category you move to a different parent takes on the new parent's [permissions](./set-category-permissions.md), except for any it sets itself. Check who can see it afterward.

### Edit a category

1. Go to **Media > Media categories**, then select the category.
2. Change its settings. [Create a media category](./create-a-category.md) says what each one does.
3. Select **Save**.

**Category type** can be changed only while the category is empty. Deleted media and albums that a [moderator](../../../moderating/concepts/moderators.md) could still restore count too, and so do ones waiting for approval.

### Delete a category

1. Go to **Media > Media categories**, then select the delete icon at the end of the category's row.

2. If the category has others inside it, choose what happens to them:
   - **Move this category's children to its parent** keeps them and moves them up one level. This is selected by default.
   - **Delete this category's children** deletes them and everything in them.

   :::danger
   Deleting a category permanently deletes every album and media item in it, with their comments and ratings. This can't be undone.
   :::

3. Select **Delete**. If there's a lot to delete, keep the page open until it finishes.

[Attachments mirrored from your forums](../concepts/attachment-mirroring.md) are removed from the gallery but stay in the posts they came from.

## Check that it worked

On the board, select the **Media** tab in the navigation at the top of the page (on a narrow screen, it's behind the button with three lines). The **Navigation** block at the side of the page lists the categories in their new order, without any you deleted.

## Undo the change

To reverse a sort or an edit, sort or edit the category again. A deleted category can't be brought back from the admin control panel. The only way to recover its contents is to [restore your board from a backup](../../../installing/back-up-and-move/restore.md), which also loses everything posted since the backup was made.

## Related

- [Set media category permissions](./set-category-permissions.md): hide a category without deleting it
- [Batch update media and albums](./batch-update-media.md)
- [Delete and restore media and albums](../moderating/delete-and-restore-media.md): for single items
