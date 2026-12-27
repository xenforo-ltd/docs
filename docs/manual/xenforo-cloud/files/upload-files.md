---
title: Upload files with the file manager
description: Add images to your XenForo Cloud board, and see which files are accepted and how XenForo changes their names.
type: how-to
covers:
  - acp-task:XF:cloud-upload-files
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Upload images to your XenForo Cloud board with the [file manager](./index.md) when you want to use them in a [template](../../concepts/styles-and-languages/templates.md), a [page](../../running/forums-and-content/nodes/create-a-page.md) or other HTML you write yourself. You need to be an administrator with the **Cloud: Access file manager** [admin permission](../cloud-administrator-permissions.md).

## Before you start

- Check the file types. The file manager accepts files ending in `.gif`, `.jpg`, `.jpeg`, `.jpe`, `.png`, `.svg` and `.webp`.

- Give each file a short name that uses only the letters a to z (capitals are fine), numbers, hyphens (`-`), underscores (`_`) and periods. XenForo removes any other character, including spaces, and shortens the part before the ending to 25 characters:

  | Name on your computer | Name after upload |
  | --- | --- |
  | `summer meet-up.jpg` | `summermeet-up.jpg` |
  | `annual-general-meeting-2026-photo.png` | `annual-general-meeting-20.png` |

- Compare those names with the files already in the folder, and with each other. Two files can't have the same name in one folder. If you have [image optimization](../../concepts/system/attachments-and-file-storage.md) on, XenForo can save an image with the ending `.webp`, so look for that name too. To keep a file that's already there in case it's replaced, [open its full URL](./get-a-file-url.md) and save the image from your browser first.

## Steps

1. In the admin control panel, go to **Setup > XenForo Cloud > File manager**.

2. Select the folder to upload to from the list on the left. On a narrow screen, select the folder name at the top of the page to open the list. To make a new folder first, see [Organize files into folders](./organize-file-folders.md).

3. Select **Upload files**.

4. In **Files to upload**, choose one or more files.

   :::danger
   XenForo doesn't notice every repeated name. When you upload several files at once, or have image optimization on, a new file can replace one with the same name without a message. XenForo doesn't keep the old file.
   :::

5. Select **Submit**.

If XenForo shows an error, it hasn't uploaded any of the files. Fix or leave out the file that caused it, then upload them all again. A message about a repeated name, such as "A file with the name 'logo.png' already exists and cannot be overwritten.", says which file it is. Other messages don't, so upload the files one at a time to find it. If the message includes "Cannot get file wrapper for invalid upload (no temp file)", a file may be too large for the server: try a smaller version.

## Check that it worked

XenForo shows "All files uploaded successfully." and lists the files in the folder. Select the three dots beside a file, in the **Actions** column, then select **View file** to see the image and its URL.

Two things can look different from what you uploaded:

- **The file ends in `.webp`.** The **Image optimization** option, at **Setup > Options > Attachments**, is set to **Optimize images**, so XenForo converted the image to the WebP format.
- **Part of an SVG image is missing.** XenForo removes content it considers unsafe from SVG files, including references to files on other websites.

## Undo the change

[Delete the file](./delete-files.md). This doesn't bring back a file that the upload replaced. For that, upload the copy you saved, with the same name, after deleting the new one.

## Related

- [Get the URL of an uploaded file](./get-a-file-url.md): the next step, to use the image
- [Upload an image for a style](../../running/appearance/styles/upload-a-style-image.md): for a logo or another image that a style property sets
