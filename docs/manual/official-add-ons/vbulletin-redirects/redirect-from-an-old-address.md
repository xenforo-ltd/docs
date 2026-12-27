---
title: Redirect from an old vBulletin address
description: Copy the supplied index.php and htaccess file to the old vBulletin folder and point them at XenForo.
type: how-to
covers:
  - acp-task:XF301VB:redirect-from-old-location
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

If your vBulletin forum was in a different folder or on a different domain from your XenForo [board](../../concepts/board/index.md), old links don't reach the board by themselves. For example, vBulletin was at `https://example.com/old-forums` and XenForo is at `https://example.com/community`. The XenForo Redirects for vBulletin [add-on](../../concepts/board/add-ons.md) comes with two files that you put in the old folder to catch those links. You need access to the server's files, and the **Manage options** [admin permission](../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Set up vBulletin redirects](./set-up-redirects.md) first, and check that old links work at your board's own address.
- Finish with the old forum. These steps take it offline. If you still need to import anything from its folder, such as [albums](../media-gallery/importing/import-vbulletin-albums.md), do that first.
- The old folder and the board must be on the same server, because the files load XenForo directly. If they aren't, ask the old server's host to redirect each address to the same one on your board instead. For example, `https://old.example.com/showthread.php?t=12` should go to `https://example.com/community/showthread.php?t=12`.
- If another website uses the old folder, don't replace its `index.php`. Instead of following the steps below, ask your host to redirect only the old vBulletin addresses to the same ones on your board.

## Steps

1. Move everything in the old vBulletin folder to a folder that visitors can't open, and keep it as a backup. Any vBulletin file you leave behind is opened instead of being redirected.

2. In your board's folder, open `src/addons/XF301VB/SourceLocation`. Copy `index.php` and `htaccess.txt` from there to the old vBulletin folder.

3. In the old folder, set up the server rules:
   - **Apache or LiteSpeed:** rename `htaccess.txt` to `.htaccess`.
   - **Any other web server:** delete `htaccess.txt`, which only Apache and LiteSpeed use. Ask your host to send every address in the old folder, including those that end in `.php`, to the `index.php` in that folder.

4. Open the old folder's `index.php` in a plain-text editor and find this line:

   ```php
   $dir = '/home/username/public_html/xenforo2';
   ```

5. Replace the path between the quotation marks with the full path to your board's folder on the server, without a `/` at the end. This isn't a web address. It's the folder that contains the board's `src` folder, and your host can tell you its path. Save the file.

6. In the [admin control panel](../../running/system/admin-control-panel/index.md), go to **Setup > Options > Basic options**, and check that **Board URL** is exactly your board's address. A wrong address here stops the board from opening after the next step.

7. On the same page, select **Enable board URL canonicalization**, then **Save**. If you can't see it, [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md). Without this option, the old forum's home page, [tag](../../using/finding-content/browse-tags.md) links and general pages such as `faq.php` stay at the old address and look broken.

## Check that it worked

- Open an old link to a thread, at its old address. The same thread opens, at your board's address.
- Open the old forum's home page. Your board's home page opens.

If not, see [Old vBulletin links don't redirect](./redirects-not-working.md).

## Undo the change

Delete `index.php` and `.htaccess` from the old folder, and move the vBulletin files back. If you turned on **Enable board URL canonicalization** in step 7, clear it and save.

## Related

- [vBulletin link redirects](./index.md): which old addresses are recognized
- [The board redirects to the wrong address](../../troubleshooting/access/wrong-board-url.md): if the board stops opening after step 7
- [Change your board's domain or folder](../../installing/back-up-and-move/change-url.md)
