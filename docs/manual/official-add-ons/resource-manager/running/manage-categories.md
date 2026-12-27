---
title: Manage resource categories
description: Reorder the tree, change a category or delete it.
type: how-to
covers:
  - acp-task:XFRM:edit-sort-delete-categories
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

You can change the order of your [resource categories](../concepts/categories.md) (the sections of the [Resource Manager](../index.md)), edit their settings, or delete the ones you don't need. You need to be an administrator with the **Manage resources** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Before you delete a category:

- [Back up your board](../../../installing/back-up-and-move/back-up.md). On XenForo Cloud, [back up now](../../../xenforo-cloud/backups/back-up-now.md) instead.
- [Move any resources](../moderating/move-resources.md) you want to keep to another category.

## Steps

### Sort categories

1. In the admin control panel, go to **Resources > Resource categories**, then select **Sort**.
2. Drag a category up or down by the icon at its left. To put it inside another category, drag it directly below that one, then to the right.
3. Select **Save**.

A category you move to a different parent takes on the new parent's [permissions](./set-category-permissions.md), except for any it sets itself. Check who can see it afterward.

### Edit a category

1. Go to **Resources > Resource categories**, then select the category.
2. Change its settings. [Create a resource category](./create-a-category.md) says what each one does.
3. Select **Save**.

If you clear one of the **Allowed resource types**, resources of that type already in the category stay, and their authors can still update them.

### Delete a category

1. Go to **Resources > Resource categories**, then select the delete icon at the end of the category's row.

2. If the category has others inside it, choose what happens to them:
   - **Move this category's children to its parent** keeps them and moves them up one level. This is selected by default. They no longer follow the deleted category's permissions, so if it was private, check who can see them afterward.
   - **Delete this category's children** deletes them and every resource in them.

   :::danger
   Deleting a category permanently deletes every resource in it, with its files, updates and version history. This can't be undone.
   :::

3. Select **Delete**. If there are a lot of resources to delete, keep the page open until it finishes.

[Discussion threads](../concepts/discussion-threads.md) that were created for the resources stay in their forum. By default, they're closed to new replies. To change that before you delete, go to **Setup > Options > XenForo Resource Manager** and edit **Resource deletion thread action**.

## Check that it worked

Select the **Resources** tab on the board. The **Categories** list at the side of the page shows the categories in their new order, without any you deleted. On a narrow screen, select the **Categories** button to open the list.

## Undo the change

To reverse a sort or an edit, sort or edit the category again. A deleted category can't be brought back from the admin control panel. The only way to recover its resources is to [restore your board from a backup](../../../installing/back-up-and-move/restore.md), which also loses everything posted since the backup was made. On XenForo Cloud, [contact support](../../../account/customer-area/contact-support.md) to get your board restored.

## Related

- [Set resource category permissions](./set-category-permissions.md): hide a category without deleting it
- [Delete and restore resources](../moderating/delete-and-restore-resources.md): for single resources
- [Choose a category's resource features](./choose-category-features.md)
