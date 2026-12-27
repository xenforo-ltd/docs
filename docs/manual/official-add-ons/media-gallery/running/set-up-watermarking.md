---
title: Set up watermarking
description: Enable watermarks, upload the watermark image and apply a change to existing images.
type: how-to
covers:
  - acp-task:XFMG:set-up-watermarking
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

A [watermark](../concepts/watermarks.md) is a small image, such as your logo, that the [Media Gallery](../index.md) adds to the corner of images members upload, so that copies show where they came from. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md). To change existing images, you also need **Rebuild caches** to replace a watermark, and **Manage media gallery** to add or remove one with a batch update.

## Before you start

Prepare the watermark as a PNG image with a transparent background. XenForo doesn't check the file you upload, so make sure it opens as an image.

The gallery places it in the bottom right corner, slightly see-through. It scales the watermark, up or down, to fit within 20% of the image's width and 15% of its height, so fine detail and small text may not be readable.

## Steps

Turn watermarks on first. They then apply to new uploads. Changing images that are already in the gallery is a separate task.

### Turn watermarks on

1. In the admin control panel, go to **Setup > Options > XenForo Media Gallery**.
2. Select **Enable image watermarks**, then choose your watermark file.
3. Select **Save**. The image appears under **Current watermark:**.

Every image uploaded to the gallery from now on gets the watermark, except GIF files. To exempt a trusted [user group](../../../concepts/groups-and-permissions/user-groups.md), set its **Add media items without watermark** [permission](../../../running/members/groups-and-permissions/set-user-group-permissions.md) to **Yes**. No group has it when the add-on is installed, not even your staff.

### Replace the watermark on existing images

If you upload a different watermark, images that already have one keep the old one until you update them:

1. Go to **Tools > Data maintenance > Rebuild caches**.
2. Under **XFMG: Update media watermarks**, select **Rebuild now**, and keep the page open until it finishes.

XenForo keeps each image as it was before the watermark, so the new one replaces the old one cleanly.

### Add the watermark to older images

Images uploaded before you turned watermarks on don't have one, and the tool above skips them. To add it:

1. Go to **Media > Batch update > Media**.

2. Under **Watermark state**, leave only **Not watermarked** selected. Choose other conditions if you don't want to change the whole gallery, then select **Search**.

3. Select **Watermark items**, then **Update items**.

   This includes images from members you've exempted. If a category [mirrors attachments from a forum](./mirror-forum-attachments.md), the image in the forum post gets the watermark too, because both show the same file.

## Check that it worked

Log in as a member who isn't exempt, upload a JPEG or PNG image to the gallery and open it. The watermark is in the bottom right corner. [Thumbnails](../concepts/thumbnails-and-posters.md) don't show it.

## Undo the change

Clear **Enable image watermarks** and save. New uploads no longer get a watermark, but existing images keep theirs. To remove it from them, go to **Media > Batch update > Media**, search with only **Watermarked** selected under **Watermark state**, then select **Unwatermark items** and **Update items**.

## Related

- [Add or remove a watermark on your media](../posting/watermark-your-media.md) and [Watermark members' media](../moderating/watermark-members-media.md): change single images
- [Batch update media and albums](./batch-update-media.md)
- [Rebuild gallery data](./rebuild-gallery-data.md)
