---
title: Files and the file manager
description: What the XenForo Cloud file manager is for, which files it accepts, and where to change your board's robots.txt and ads.txt.
type: explanation
covers:
  - feature:XF:cloud-file-manager
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

The file manager is a page in the admin control panel of a [board](../../concepts/board/index.md) on XenForo Cloud, XenForo's hosted service, where administrators keep images to use around the board, such as a banner, a sponsor's logo or a picture for a help page. You upload a file in your browser, and XenForo gives it a URL to use in your HTML or share with other people.

It's at **Setup > XenForo Cloud > File manager**. To use it, an administrator needs the **Cloud: Access file manager** [admin permission](../cloud-administrator-permissions.md).

## What you can keep there

The file manager accepts images only: GIF, JPEG, PNG, WebP and SVG files. You can sort them into folders, all inside one top folder called `files`.

Each file's URL matches its folder. An image called `logo.png` in a folder called `sponsors` is at `/data/files/sponsors/logo.png` on your board. Anyone who has that URL can open the file, even without an account, so don't keep anything private there.

You can upload, view and delete files, and create and delete folders. You can't rename, move or edit anything:

- **To rename or move a file**, upload it under the new name or to the new folder, update every place that uses its URL, then delete the old one.
- **To change an image and keep its URL**, delete the old file, then upload the new one to the same folder with the same name. If [image optimization](../../concepts/system/attachments-and-file-storage.md) is on, XenForo can save the new file with the ending `.webp`, which changes the URL.

## When to upload somewhere else

Some images have a better place, because XenForo then puts them on the page for you:

- **An image that belongs to a style**, such as the board's logo: upload it from the [style property](../../concepts/styles-and-languages/style-properties.md) that uses it. See [Upload an image for a style](../../running/appearance/styles/upload-a-style-image.md).
- **An image in a post**: attach it to the post. See [Attach files and images](../../using/editor/attach-files.md).

Use the file manager when you're writing the HTML yourself, for example in a [template](../../concepts/styles-and-languages/templates.md), a [page](../../running/forums-and-content/nodes/create-a-page.md) or an [advertisement](../../running/appearance/navigation-and-widgets/create-an-advertisement.md).

## Work with files

- [Upload files with the file manager](./upload-files.md)
- [Get the URL of an uploaded file](./get-a-file-url.md): what to put in your HTML or share with other people
- [Organize files into folders](./organize-file-folders.md)
- [Delete files and folders](./delete-files.md)

## Change robots.txt and ads.txt

Two small text files sit at the top of a website's address and are read by other companies' software, not by visitors. You can't upload them with the file manager. Each has an [option](../../concepts/board/options.md) instead.

- [Customize robots.txt](./customize-robots-txt.md): tell search engines and other crawlers which parts of the board to leave alone
- [Customize ads.txt](./customize-ads-txt.md): list the companies allowed to sell advertising on your board

## Related

- [XenForo Cloud without server file access](../no-server-file-access.md): the other jobs that need a file on the server, and how to do them on XenForo Cloud
- [XenForo Cloud administrator permissions](../cloud-administrator-permissions.md)
- [Attachments and file storage](../../concepts/system/attachments-and-file-storage.md): how XenForo keeps the files that members upload
