---
title: Batch update media and albums
description: Find media items or albums by their properties and change or delete them all at once.
type: how-to
covers:
  - acp-task:XFMG:batch-update-media
  - acp-task:XFMG:batch-update-albums
  - acp-navigation:XFMG:xfmgBatchUpdateAlbums
  - acp-navigation:XFMG:xfmgBatchUpdateMedia
  - route:XFMG:admin:media-gallery/batch-update/albums
  - route:XFMG:admin:media-gallery/batch-update/media
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 19
---

A batch update makes the same change to many media items or [albums](../concepts/albums.md) in [XenForo Media Gallery](../index.md) at once. You could approve everything that's waiting in one category, for example, or add a [watermark](../concepts/watermarks.md) to every older image. You search for the items, then choose what to do with them. You need to be an administrator with the **Manage media gallery** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

A batch update can't move items. To do that, or to change only a few, [select them in the gallery](../moderating/moderate-several-items.md) instead.

## Before you start

[Back up your board](../../../installing/back-up-and-move/back-up.md). On XenForo Cloud, [back up now](../../../xenforo-cloud/backups/back-up-now.md) instead.

## Steps

Find the items first. Then either change them or delete them permanently.

### Find the items

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Media > Batch update > Media** or **Media > Batch update > Albums**.

2. Fill in only the criteria you need. An item must match all of them.

   - **Title** and **Created by** match part of a title or name, so "sam" also finds items by "samantha".
   - **State** includes deleted items and items [waiting for approval](../../../concepts/content/content-states.md), unless you clear **Deleted** and **Moderated**.
   - For media, you can also choose **Specific category**, **Watermark state**, **Featured** and **Media type**. You can't search for albums by category.

3. Select **Search**. The number beside **Matched** is how many items you're about to change.

4. To check them, select **View or filter matches**. This list holds at most 500 items, and only the ticked ones are updated.

5. To leave some out, clear their boxes. Leave at least one ticked: with none, XenForo matches every media item or album in the gallery.

6. When you've finished with the list, select **Batch update**.

### Change the items

1. Under **Update items**, choose one or more changes:

   - **Approve** makes items visible. It also brings back any [soft-deleted](../../../concepts/content/soft-and-permanent-deletion.md) items in the match.
   - **Unapprove** hides items and puts them in the [approval queue](../../../moderating/approvals/index.md).
   - **Soft delete items** hides items, but keeps them so that they can be brought back. For an album, this hides the media in it too.
   - **Watermark items** and **Unwatermark items** (media only) add or remove your board's watermark. Adding one needs [watermarking to be set up](./set-up-watermarking.md). Only images are changed, and GIF images are skipped. If an image came from a forum post through [mirroring](./mirror-forum-attachments.md), the picture in the post changes too.
   - **Feature media items** and **Unfeature media items** (media only) add items to the board's [featured content](../../../using/finding-content/featured-content.md), or remove them.

2. Select **Update items**, and keep the page open until you see "The batch update was completed successfully."

### Delete the items permanently

1. Under **Delete items**, tick the box that confirms the deletion, and check the number in it.

   :::danger
   This permanently deletes the items, with their files, comments and ratings. Deleting an album also deletes all the media in it, including items that other members added. It can't be undone. To hide them instead, use **Soft delete items**.
   :::

2. Select **Delete**, and keep the page open until the same message appears. The media in a deleted album is removed in the background afterward.

## Check that it worked

Open a few of the items in the gallery. If you permanently deleted every match, run the same search again. It should say "No items matched your filter."

## Undo the change

For most changes, find the items again and choose the opposite one. To bring back soft-deleted items, search with only **Deleted** ticked under **State**, then choose **Approve**. The search can also match items that were already that way before your update, so check the matches first.

Items that you deleted permanently exist only in your backup. [Restoring it](../../../installing/back-up-and-move/restore.md) loses everything posted on the board since.

## Related

- [Move media and albums](../moderating/move-media-and-albums.md)
- [Delete and restore media and albums](../moderating/delete-and-restore-media.md)
- [Rebuild gallery data](./rebuild-gallery-data.md): put a changed watermark image on every watermarked item
