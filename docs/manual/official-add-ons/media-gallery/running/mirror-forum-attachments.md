---
title: Mirror attachments into the gallery
description: Choose which forum's attachments are copied to a category and sync existing ones.
type: how-to
covers:
  - acp-task:XFMG:mirror-attachments
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

[Mirroring](../concepts/attachment-mirroring.md) adds the images, video and audio that members attach to posts in a [forum](../../../concepts/forums/index.md) to a [Media Gallery](../index.md) category, without the members doing anything. Use it to collect the photos from a busy forum in one place. You need to be an administrator with the **Manage media gallery** [admin permission](../../../concepts/groups-and-permissions/administrators.md), and **Rebuild caches** to include existing attachments.

:::warning
Everyone who can view the category can see the mirrored files, even if they can't view the forum. Don't mirror a private forum into a public category.
:::

## Before you start

- To include existing attachments, first [back up your board](../../../installing/back-up-and-move/back-up.md) or, on XenForo Cloud, [back up now](../../../xenforo-cloud/backups/back-up-now.md).
- You need a [media category](./create-a-category.md) whose **Category type** is **Media items only**. Its [allowed media types](./choose-allowed-media-types.md) decide what is mirrored.

## Steps

Choose the forums first. From then on, new attachments are mirrored as they're posted. Then sync if you want the existing ones too.

### Choose the forums

1. In the admin control panel, go to **Media > Media categories**, then select the category.
2. In **Mirror attachments from forums**, select the forums. To select more than one, hold Ctrl (Command on a Mac) while you select.
3. Select **Save**.

A forum can be mirrored into only one category. If you select a forum that another category already mirrors, it moves to this one. The same setting is on the forum's own edit form, as **Mirror attachments to media category**.

### Sync existing attachments

1. Go to **Tools > Data maintenance > Rebuild caches**, and find **XFMG: Sync attachment media mirroring**.

   :::danger
   Syncing covers the whole board. It permanently deletes mirrored items that no longer match your settings, such as those from a forum you've stopped mirroring, with their comments and ratings. The attachments in the posts stay.
   :::

2. Select **Rebuild now**, and keep the page open until it finishes. On a large board this can take a long time.

## What isn't mirrored

An attachment is left out when:

- its extension isn't in the [gallery's lists](./set-upload-limits.md), or the category doesn't allow that type
- it's video or audio that would need [converting](../concepts/transcoding.md) before it can play in a browser
- someone other than the post's author attached it
- it already existed before you started, and its author doesn't have the **Add media items without approval** [permission](./set-up-gallery-permissions.md) in the category

New attachments from authors without that permission are mirrored, but wait in the [approval queue](../moderating/approve-gallery-content.md).

## Check that it worked

Attach an image to a post in one of the forums, then open the category on the board. The image is there, with its file name as the title and you as the owner.

Mirrored items follow the post. Deleting the attachment deletes the item. [Soft deleting](../../../concepts/content/soft-and-permanent-deletion.md) the post or its [thread](../../../concepts/content/threads-and-posts.md) hides the item, and restoring the post doesn't bring it back: [restore it in the gallery](../moderating/delete-and-restore-media.md). Permanently deleting a visible post or thread leaves the item in the gallery, so delete it there too.

Moving a thread also affects its items. If it moves to a forum mirrored into another category, they move to that category. If it moves to a forum that isn't mirrored, they're permanently deleted, with their comments.

## Undo the change

Edit the category and select only **(None)** in **Mirror attachments from forums**. Nothing new is mirrored, and existing items stay in the gallery.

To remove them as well:

:::danger
Syncing permanently deletes those items, with their comments and ratings. This can't be undone.
:::

Run **XFMG: Sync attachment media mirroring** again, as in [Sync existing attachments](#sync-existing-attachments).

## Related

- [Rebuild gallery data](./rebuild-gallery-data.md)
- [Set media category permissions](./set-category-permissions.md): choose who can view the category
- [Attach files and images](../../../using/editor/attach-files.md): what members do
