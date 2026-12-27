---
title: Choose GD or ImageMagick for images
description: Select the image library XenForo uses and check it works.
type: how-to
covers:
  - acp-task:XF:configure-image-processing
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo resizes the images people upload, for example to make avatars and thumbnails, the small copies of [attached images](../../concepts/system/attachments-and-file-storage.md). It can use one of two pieces of software for this: GD, which every board has because XenForo requires it, or ImageMagick, which you install yourself. The main reason to change is animated GIFs: GD keeps only the first frame when it resizes one, and ImageMagick keeps the animation. You need the **Manage options** [admin permission](../../concepts/groups-and-permissions/administrators.md).

## Before you start

GD is the default, so if it does all you need, there's nothing to change. To use ImageMagick, your server needs both the ImageMagick software and PHP's `imagick` extension. If you don't manage the server, you need your host to install them.

## Steps

### Check for the imagick extension

1. In the admin control panel, open the dashboard, the first page you see after logging in.

2. Under **Server environment report**, look at **Imagick support**. You need the **View server information** admin permission to see the report. If it says **Yes**, go on to [choose the library](#choose-the-library).

3. If it says **No**, ask your host to install the extension. If you manage the server, install it there with [PIE](https://php.github.io/pie/), PHP's extension installer:

   ```bash
   pie install imagick/imagick
   ```

4. Restart PHP, then check that **Imagick support** says **Yes**.

### Choose the library

1. In the admin control panel, go to **Setup > Options > Attachments**.
2. Find **Default image processor**. If you can't see it, [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md) first.
3. Select **ImageMagick (via PIE)** or **PHP built-in GD image library**. You can't select ImageMagick until its extension is installed.
4. Select **Save**.

The choice applies to images uploaded from now on. Existing avatars and thumbnails stay as they are.

## Check that it worked

Attach a large photo to a post. A thumbnail should appear in the attachment list below the editor. If you chose ImageMagick, also [set an animated GIF as your avatar](../../using/profiles/set-your-avatar.md): it should still move next to your posts. This replaces any picture you uploaded as your avatar before.

If images fail, see [Images can't be processed](../../troubleshooting/features/images-not-processed.md).

## Undo the change

Select the other library and save. If the `imagick` extension is ever removed from the server, XenForo uses GD on its own.

## Related

- [Images can't be processed](../../troubleshooting/features/images-not-processed.md)
- [Attachment options](../../reference/options/attachment.md): thumbnail sizes and image optimization
- [Image and upload settings in config.php](../config/images-and-uploads.md): limits on the size of image XenForo resizes
