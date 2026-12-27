---
title: Images can't be processed
description: Fix images that XenForo refuses as invalid or too big, and attached images that have no thumbnail.
type: troubleshooting
covers:
  - troubleshooting:XF:images-not-resizing
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

XenForo refuses an image with a message such as "The uploaded image is too big.", or accepts an [attached](../../concepts/system/attachments-and-file-storage.md) image but shows no thumbnail (the small preview). It happens when XenForo can't open the image to resize it. The person uploading can often fix the file. If many images fail, an [administrator](../../concepts/groups-and-permissions/administrators.md) needs to check the board or its server.

If the message is about the file's size or extension instead, see [Uploads fail or files are too large](./uploads-fail.md).

## Before you start

Try a small JPEG photo first. If it works, the problem is in the file that failed, so start with the first two sections, which anyone can follow. If it fails too, go to [Check the image software](#check-the-image-software).

Changing the image software needs the **Manage options** admin permission, and rebuilding thumbnails needs the **Rebuild caches** admin permission.

## Save the image in a format XenForo can read

This is the likely cause of any of these messages:

- "The uploaded file was not an image as expected."
- "The uploaded file must be a valid image."
- "The new avatar could not be processed. Please try another image."
- "The new banner could not be processed. Please try another image."

XenForo reads GIF, JPEG, PNG and WebP images. Renaming a file, such as a phone's HEIC photo, to `.jpg` doesn't convert it.

1. Open the image in an image editor.
2. Export or save a copy as JPEG or PNG.
3. Upload the copy.

Do the same for "The uploaded image contains invalid content. Please upload a different image." XenForo found text in the file that looks like PHP code, and a new copy often doesn't have it.

## Make the image smaller

"The uploaded image is too big." is about width and height, not the size of the file. By default, XenForo processes images of up to 48 million pixels, such as 8,000 by 6,000. It refuses a larger avatar or profile banner. It usually accepts a larger attachment, but without a thumbnail.

1. Resize the image in an image editor, then upload it again.

With ImageMagick (see [Check the image software](#check-the-image-software)), on XenForo 2.3.15 or later an animated image also has a lower limit that counts the pixels in every frame, so use fewer frames or a smaller size. On a self-hosted board, you can [change the limits](../../installing/config/images-and-uploads.md) in `config.php`, but larger images need more of the server's memory.

## Check the image software

XenForo uses one of two image libraries: GD, which is part of PHP, or ImageMagick. If one of them can't open a type of image, the other might.

:::note[XenForo Cloud]
On XenForo Cloud, you can't change the server's software. If ordinary JPEG and PNG images fail, [get help](../../get-started/get-help.md).
:::

1. In the admin control panel, go to **Setup > Options > Attachments**.
2. Find **Default image processor**. If it isn't there, [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md).
3. Note which library is selected, then select the other one and **Save**. ImageMagick can be selected only if [its PHP extension is installed](../../installing/server/choose-image-library.md).
4. Upload the image again. It should be accepted, and an attached image should get a thumbnail.

If only WebP images fail with GD, PHP's GD extension may have been built without WebP support. The `gd` section of the [PHP information page](../../running/system/logs-and-maintenance/view-php-information.md) says whether it has it. Ask your host to add it.

To undo the fix, select the library you noted.

## Rebuild missing thumbnails

Images that were attached while something was wrong don't get a thumbnail later on their own. Once new images work:

1. Go to **Tools > Data maintenance > Rebuild caches**.
2. Under **Rebuild attachment thumbnails**, select **Rebuild now**, and keep the page open until it says "Cache rebuilt successfully."

On a large self-hosted board, it's better to run this [from the command line](../../installing/command-line/use-the-command-line.md), in your board's folder:

```bash
php cmd.php xf-rebuild:attachment-thumbnails
```

Open a post that had no thumbnail. It should have one now, unless the image is over the pixel limit. The rebuild doesn't change the original images.

## If none of these fixed it

Look in the [server error log](../../running/system/logs-and-maintenance/review-server-error-log.md) at the time of the upload. An entry about memory is covered in [PHP runs out of memory](../errors/out-of-memory.md), and one about a file that can't be written in [A directory isn't writable](../errors/directory-not-writable.md). Otherwise, keep the image that fails, note the exact message and your XenForo version, and see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Choose GD or ImageMagick for images](../../installing/server/choose-image-library.md)
- [Optimize uploaded images](../../running/forums-and-content/attachments/optimize-images.md): converting images to WebP, and thumbnail sizes
- [Set your avatar](../../using/profiles/set-your-avatar.md)
