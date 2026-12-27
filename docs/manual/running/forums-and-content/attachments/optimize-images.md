---
title: Optimize uploaded images
description: Convert existing attachments, avatars and profile banners to the optimized image format, and rebuild attachment thumbnails.
type: how-to
covers:
  - acp-task:XF:optimize-images
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

XenForo can convert images to WebP, a format designed for small image files. When you turn this on, images are converted as they're uploaded, but existing ones stay as they are until you convert them too. This page covers both, for [attachments](../../../concepts/system/attachments-and-file-storage.md), avatars (profile pictures) and profile banners. It also covers remaking thumbnails, the small previews of attached images, which you need to do after changing their size. You need two [admin permissions](../../../concepts/groups-and-permissions/administrators.md): **Manage options** and **Rebuild caches**.

## Before you start

- Before you convert existing images, make a backup. Each original is replaced by the converted file. See [Back up your board](../../../installing/back-up-and-move/back-up.md) or, on XenForo Cloud, [Back up now](../../../xenforo-cloud/backups/back-up-now.md).
- Some old browsers, such as those on Apple systems released before September 2020, can't show WebP images.
- Check that `webp` is one of the [allowed file extensions](./set-attachment-limits.md). If it isn't, XenForo refuses the images it converts as they're uploaded.
- GIFs stay as they are unless the board uses [ImageMagick](../../../installing/server/choose-image-library.md) 7.0.8-68 or later, which can keep the animation. Images that are too large for XenForo to process also stay as they are.

## Steps

Turning optimization on, converting existing images and rebuilding thumbnails are separate tasks. Do the ones you need.

### Turn on image optimization

1. In the admin control panel, go to **Setup > Options > Attachments**.
2. Under **Image optimization**, select **Optimize images**.
3. Select **Save**.

### Convert existing images

[Turn on image optimization](#turn-on-image-optimization) first.

1. Go to **Tools > Data maintenance > Rebuild caches**.

   :::danger
   The next two steps replace the original images with converted ones. The only way back is to restore a backup.
   :::

2. Under **Optimize attachments**, select **Rebuild now**. Keep the page open until it says "Cache rebuilt successfully."

3. Do the same under **Optimize avatars** and **Optimize profile banners**.

This can take a long time on a board with many images. If you close the page early, the work stops. After a few minutes, the **Rebuild caches** page shows "There are manual rebuild jobs awaiting completion." Select **Continue running them.** to go on from where it stopped.

On a self-hosted board, you can run the same work from a terminal, which suits a large board better. In your board's folder, [run each command](../../../installing/command-line/use-the-command-line.md) in turn. They show their progress until they finish.

```bash
php cmd.php xf-rebuild:attachment-optimization
php cmd.php xf-rebuild:avatar-optimization
php cmd.php xf-rebuild:profile-banner-optimization
```

### Rebuild attachment thumbnails

Do this after you change **Attachment thumbnail dimensions** or **Create retina thumbnails**, in **Setup > Options > Attachments**. It works whether image optimization is on or off, and leaves the full-size images alone.

1. Go to **Tools > Data maintenance > Rebuild caches**.
2. Under **Rebuild attachment thumbnails**, select **Rebuild now**, and keep the page open until it finishes.

From a terminal, the command is `php cmd.php xf-rebuild:attachment-thumbnails`.

## Check that it worked

Go to **Content > Attachments**. The names of converted images end in `.webp`. If none do, check that you saved the **Optimize images** setting: with it off, the rebuild reports success without converting anything.

After rebuilding thumbnails, open a [post](../../../concepts/content/threads-and-posts.md) that has a thumbnail in its text. If you changed the dimensions, it should be the new size.

## Undo the change

To stop converting new images, set **Image optimization** to **Do not optimize images**. Images that are already converted stay in WebP. Their originals exist only in your backup.

## Related

- [Find and delete attachments](./find-and-delete-attachments.md): find the largest files
- [Rebuild caches and counters](../../system/logs-and-maintenance/rebuild-caches.md): the other tools on that page
- [Rebuild jobs are waiting or stuck](../../../troubleshooting/errors/rebuild-jobs-waiting.md)
- [Image and upload settings in config.php](../../../installing/config/images-and-uploads.md): the quality of converted images, and the largest image XenForo processes
