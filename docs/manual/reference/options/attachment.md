---
title: Attachment options
description: The options under Setup > Options > Attachments, with what each one controls.
type: reference
covers:
  - option:XF:allowVideoUploads
  - option:XF:attachmentExtensions
  - option:XF:attachmentMaxDimensions
  - option:XF:attachmentMaxFileSize
  - option:XF:attachmentMaxPerMessage
  - option:XF:attachmentThumbnailDimensions
  - option:XF:attachmentThumbnailRetina
  - option:XF:imageLibrary
  - option:XF:imageOptimization
  - option:XF:lightBoxUniversal
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

These [options](../../concepts/board/options.md) are in the **Attachments** group. Administrators change them in the admin control panel at **Setup > Options > Attachments**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Maximum attachment file size {#attachmentMaxFileSize}

Provide the maximum attachment file size in kilobytes (KB). Attachments over this size will be rejected.

- **Option ID:** `attachmentMaxFileSize`
- **Type:** A whole number, 0 or more, in KB
- **Default:** 1024 KB
- **Read more:** [Uploads fail or files are too large](../../troubleshooting/features/uploads-fail.md), [Attach files and images](../../using/editor/attach-files.md), [Set attachment limits](../../running/forums-and-content/attachments/set-attachment-limits.md)

## Allow video/audio uploads with maximum file size {#allowVideoUploads}

Use this option to globally enable or disable video/audio uploads. If enabled, you must give specific users/groups the relevant permissions to upload video/audio.

You should also provide the maximum video/audio file size in kilobytes (KB). Video/audio over this size will be rejected.

- **Option ID:** `allowVideoUploads`
- **Type:** On or off, with more settings
- **Default:** Off
- **Read more:** [Upload a video](../../using/editor/upload-a-video.md), [Set attachment limits](../../running/forums-and-content/attachments/set-attachment-limits.md)

## Maximum attachments per message {#attachmentMaxPerMessage}

Use 0 to allow an unlimited number of attachments per message. To disable message attachments, use the permissions system.

- **Option ID:** `attachmentMaxPerMessage`
- **Type:** A whole number, 0 or more
- **Default:** 10
- **Read more:** [Attach files and images](../../using/editor/attach-files.md), [Set attachment limits](../../running/forums-and-content/attachments/set-attachment-limits.md)

## Allowed attachment file extensions {#attachmentExtensions}

List the file extensions that are allowed to be uploaded. Use spaces or line break between extensions. If video/audio uploads are enabled, the related extensions will be automatically allowed.

- **Option ID:** `attachmentExtensions`
- **Type:** Text, on several lines
- **Default:** `zip`, `txt`, `pdf`, `png`, `jpg`, `jpeg`, `jpe`, `gif`, `webp`
- **Read more:** [Attachments and file storage](../../concepts/system/attachments-and-file-storage.md), [Attach files and images](../../using/editor/attach-files.md), [Set attachment limits](../../running/forums-and-content/attachments/set-attachment-limits.md)

## Maximum attachment image dimensions {#attachmentMaxDimensions}

The maximum allowed dimensions for attached images (width x height). Use 0 or blank to not restrict dimensions.

- **Option ID:** `attachmentMaxDimensions`
- **Type:** Several settings
- **Default:** Empty
- **Read more:** [Image and upload settings in config.php](../../installing/config/images-and-uploads.md), [Set attachment limits](../../running/forums-and-content/attachments/set-attachment-limits.md)

## Attachment thumbnail dimensions {#attachmentThumbnailDimensions}

Controls the length of the shortest edge of attachment thumbnail images. The longer edge of the image may be longer than the length entered here. A value of at least 150px is recommended. Note that if this value is changed, you should rebuild attachment thumbnails via the "Rebuild caches" system.

- **Option ID:** `attachmentThumbnailDimensions`
- **Type:** A whole number, 25 or more, in pixels
- **Default:** 150 pixels
- **Read more:** [Set attachment limits](../../running/forums-and-content/attachments/set-attachment-limits.md)

## Create retina thumbnails {#attachmentThumbnailRetina}

When enabled, creates high-resolution (2×) thumbnail images for high-DPI displays.

- **Option ID:** `attachmentThumbnailRetina`
- **Type:** On or off
- **Default:** On

## Lightbox displays all attached thumbnails on page {#lightBoxUniversal}

If enabled, the lightbox overlay will show images from all messages on the current page, rather than only the current message. Note that the lightbox will only include images that do not appear in full size in the message body.

- **Option ID:** `lightBoxUniversal`
- **Type:** On or off
- **Default:** Off
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Also in:** **Setup > Options > Messages**
- **Read more:** [Read a thread](../../using/forums/read-a-thread.md)

## Default image processor {#imageLibrary}

XenForo can make use of various different image processing libraries to produce image thumbnails etc. Select your preferred library from the list.

- **Option ID:** `imageLibrary`
- **Type:** One of: PHP built-in GD image library; ImageMagick (via PIE)
- **Default:** PHP built-in GD image library
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Server requirements](../../installing/install/server-requirements.md), [Choose GD or ImageMagick for images](../../installing/server/choose-image-library.md), [Images can't be processed](../../troubleshooting/features/images-not-processed.md)

## Image optimization {#imageOptimization}

XenForo is able to optimize images (including, but not limited to, attachments and avatars) by converting them to WebP format on upload. You can choose to store either the original file, or the optimized (WebP) file.

If you wish to optimize existing images, you can do this from within the Rebuild caches (**Tools > Data maintenance > Rebuild caches**) page after you have enabled this option.

**Note:** Optimized images will not load on certain [older browsers](https://caniuse.com/webp) such as some Apple systems released prior to September 2020.

- **Option ID:** `imageOptimization`
- **Type:** One of: Do not optimize images; Optimize images
- **Default:** Do not optimize images
- **Also in:** **Setup > Options > User options**
- **Read more:** [Choose GD or ImageMagick for images](../../installing/server/choose-image-library.md), [Attachments and file storage](../../concepts/system/attachments-and-file-storage.md), [Optimize uploaded images](../../running/forums-and-content/attachments/optimize-images.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Set attachment limits](../../running/forums-and-content/attachments/set-attachment-limits.md)
- [Attach files and images](../../using/editor/attach-files.md)
- [Choose GD or ImageMagick for images](../../installing/server/choose-image-library.md)
- [Attachments and file storage](../../concepts/system/attachments-and-file-storage.md)
- [Server requirements](../../installing/install/server-requirements.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
