---
title: Get the URL of an uploaded file
description: Copy a file's full URL to share it, or its relative URL to use it in your board's own HTML.
type: how-to
covers:
  - acp-task:XF:cloud-get-file-url
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

After you [upload an image](./upload-files.md) to the [file manager](./index.md) of your XenForo Cloud board, get its URL to show the image on a page or send someone a link to it. You need to be an administrator with the **Cloud: Access file manager** [admin permission](../cloud-administrator-permissions.md).

## Steps

1. In the admin control panel, go to **Setup > XenForo Cloud > File manager**, and open the folder that holds the file.

2. Select the three dots beside the file, in the **Actions** column, then select **View file**. XenForo shows the image, its size and two URLs.

3. Select **Copy** beside the URL you need:

   - **Canonicalized URL** is the full URL, starting with `https://` and your board's address. Use it for anything outside the board, such as an email, another website or a message to a friend.
   - **Relative URL** leaves out your board's address, as in `/data/files/sponsors/logo.png`. Use it in HTML on the board itself, such as a [template](../../concepts/styles-and-languages/templates.md). It stays the same if you change your board's domain.

4. Paste the URL where you need it. To show the image in HTML, use the relative URL in an `img` tag, and describe the image in `alt` for people who can't see it:

   ```html
   <img src="/data/files/sponsors/logo.png" alt="Riverside Cycles" />
   ```

For the relative URL alone, there's a shorter way: select **Copy relative URL to clipboard** in the same menu as **View file**.

## Check that it worked

Paste the full URL into your browser's address bar. The image should open on its own. If you added it to a page, open that page and check that the image appears.

If it doesn't, compare the URL with the one the file manager shows. The name may not match the one on your computer, because XenForo can [change it during the upload](./upload-files.md#before-you-start).

## Related

- [Edit a template](../../running/appearance/styles/templates/edit-a-template.md)
- [Create a page](../../running/forums-and-content/nodes/create-a-page.md)
- [Delete files and folders](./delete-files.md)
