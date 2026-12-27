---
title: Edit or delete your media
description: Change the title, description and fields of your media or delete it.
type: how-to
covers:
  - feature:XFMG:edit-delete-media
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

You can correct the details of a [media item](../concepts/media-types.md) you added to the [Media Gallery](../index.md), or remove it. These are separate [permissions](../../../concepts/groups-and-permissions/permissions.md): **Edit own media items** and **Delete own media items**. The board can also set a time limit for both, counted from when you added the item. When you can't do one of them, its link isn't there.

## Before you start

- You can't replace an uploaded file. To use a different version, [upload it](./upload-media.md) as a new item and delete the old one.
- You can't bring back an item you delete. If it's only in the wrong place, [move it](./move-your-media.md) instead.

## Steps

### Find your media

1. Select **Media** in the navigation at the top of the page, then **Your media** in the **Navigation** list at the side. On a narrow screen, the top navigation is behind the button with three lines, and the list opens when you select **Navigation**.
2. Select the item's title to open its page. With a mouse, point to the thumbnail to see the title.

### Edit an item

1. In the row of buttons with **Watch**, below the item's title and description, open the **•••** (**More options**) menu and select **Edit media item**.
2. Change the **Title**, the **Description** or any [custom fields](../../../concepts/content/custom-fields.md) the board has added. For an item from another site, you can also change the address in **Enter media URL**.
3. Select **Save**.

Tags, the thumbnail and the image itself have their own controls: see [Tag a media item](./tag-media.md), [Change a media item's thumbnail](./change-a-thumbnail.md) and [Crop, rotate or flip an image](./crop-rotate-or-flip-an-image.md).

### Delete an item

1. On the item's page, in the row of buttons with **Watch**, open the **•••** (**More options**) menu and select **Delete media item**.

2. If you want to, enter a **Reason for deletion**. Moderators can see it.

   :::danger
   Deleting an item also removes its comments and ratings, including other members'. You can't bring it back yourself.
   :::

3. Select **Delete**.

## Check that it worked

- After you edit an item, its page shows the new details. If it now says "Awaiting approval before being displayed publicly.", the board's spam checks held it, and other people can't see it until a moderator approves it.
- After you delete an item, the gallery's main page opens. The item is no longer in **Your media**, or in its category or album.

## Undo the change

To undo an edit, edit the item again. XenForo doesn't show you the earlier text, so you have to enter it yourself.

You can't undo a deletion. The item is hidden, not erased, so a moderator with the right permission can [restore it](../moderating/delete-and-restore-media.md) if you ask. [Soft deletion and permanent deletion](../../../concepts/content/soft-and-permanent-deletion.md) explains the difference.

## Related

- [Move your media](./move-your-media.md)
- [Edit or delete your album](../albums/edit-or-delete-an-album.md): change or remove a whole album
- [Edit members' media and albums](../moderating/edit-members-media.md): for moderators
