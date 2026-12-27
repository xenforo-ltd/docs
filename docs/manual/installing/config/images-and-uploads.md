---
title: Image and upload settings in config.php
description: Set the largest image XenForo processes, the quality of resized images, and how many unposted attachments a member can have.
type: reference
covers:
  - config:XF:maximageresizepixelcount
  - config:XF:maximageanimationpixelcount
  - config:XF:maximageresizequality
  - config:XF:unassociatedattachmentlimit
replaces: []
verified: "2.3.15@0d08fab"
sidebar_label: Images and uploads
sidebar_position: 9
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

These settings limit the work your server does on uploaded images, and the files that members upload but don't post. They go in `src/config.php`, a file on your server. To change one, add a line for it, such as `$config['maxImageResizeQuality'] = 90;`. See [Edit config.php](./edit-config-php.md). For the limits members meet day to day, such as file size and dimensions, use the [attachment options](../../running/forums-and-content/attachments/set-attachment-limits.md) instead, under **Setup > Options > Attachments** in the admin control panel.

## Image size limits

XenForo resizes images to make avatars, profile banners and thumbnails. To do that, it must open the whole image in memory, so a very large image can use more memory than your server has. These limits stop that. They count pixels: an image's width multiplied by its height.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['maxImageResizePixelCount']` | `48000000` | The most pixels an image can have for XenForo to process it. The default allows an image of 8,000 by 6,000 pixels. |
| `$config['maxImageAnimationPixelCount']` | `16000000` | The most pixels an animated image can have, counting every frame. The default allows 100 frames of 400 by 400 pixels. This needs XenForo 2.3.15 or later. |

When an image is over a limit:

- **An avatar, a profile banner or the image for [featured content](../../using/finding-content/featured-content.md)** is refused if it's over `maxImageResizePixelCount`, with the message "The uploaded image is too big." An animated avatar over the animation limit can be refused too, with "The new avatar could not be processed. Please try another image." An animated banner over the animation limit gets "The uploaded image is too big." if it's wider than 640 pixels.
- **An [attachment](../../concepts/system/attachments-and-file-storage.md)** isn't resized, and gets no thumbnail. It's refused with the same message only if it's also larger than the **Maximum attachment image dimensions** option allows.

The animation limit matters only if your board [uses ImageMagick](../server/choose-image-library.md) to process images. The other image library, GD, opens only the first frame. With ImageMagick, the pixels in all the frames together must be within both limits.

Before you raise either limit, make sure that your server has memory to spare. If it runs out, see [PHP runs out of memory](../../troubleshooting/errors/out-of-memory.md).

## Image quality

This setting trades how good an image looks for how much space it takes.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['maxImageResizeQuality']` | `85` | The quality of the JPEG and WebP images XenForo saves, from `1` (smallest file) to `100` (best quality). |

It applies to thumbnails, avatars and other images that XenForo resizes or [optimizes](../../running/forums-and-content/attachments/optimize-images.md), and to images that a member's browser shrinks before uploading. Existing images stay as they are.

## Unposted attachments

A file is uploaded as soon as a member adds it to a message, before they post it. This limit stops one member from filling your server with files that are never posted.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['unassociatedAttachmentLimit']` | `100` | How many uploaded files a member can have that aren't part of a saved message or other content. `0` means no limit. |

At the limit, the member sees "You have reached the maximum limit for attachment uploads. Please try again later." They can post or remove some of the files, or wait. XenForo deletes unposted files after a day, or after the time that drafts are kept if that's longer. The **Save drafts as messages are being composed** option, in **Setup > Options > Messages**, sets that time. The limit doesn't apply to guests.

## Related

- [Uploads fail or files are too large](../../troubleshooting/features/uploads-fail.md)
- [Images can't be processed](../../troubleshooting/features/images-not-processed.md)
- [Attachment options](../../reference/options/attachment.md)
- [The config.php file](./index.md): the other groups of settings
