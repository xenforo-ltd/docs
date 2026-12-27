---
title: Friendly URLs return "not found"
description: Fix forum and thread links that lead to "not found" errors after you turn on friendly URLs.
type: troubleshooting
covers:
  - troubleshooting:XF:friendly-urls-404
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

Your [board](../../concepts/board/index.md)'s home page opens, but links to [forums](../../concepts/forums/index.md) and [threads](../../concepts/content/threads-and-posts.md) lead to a "404 Not Found" error. This happens when **Use full friendly URLs** is on and the web server doesn't have working rewrite rules. Friendly URLs are addresses without `index.php?` in them, such as `https://example.com/threads/welcome.1/`. No such file exists on the server, so the rules must tell it to pass these addresses to XenForo.

## Before you start

- Save a copy of any server file before you change it.
- To fix the server, you need access to its files or settings, or your host's help.
- To turn friendly URLs off or on, you need the **Manage options** [admin permission](../../concepts/groups-and-permissions/administrators.md).

## Turn friendly URLs off for now

This makes the board's links work again while you fix the server. Friendly links that people have already shared still fail until the server is fixed.

1. Open the [admin control panel](../../running/system/admin-control-panel/index.md) by adding `/admin.php` to the board's address. It doesn't need the rewrite rules.
2. Go to **Setup > Options > Search engine optimization (SEO)**.
3. Clear **Use full friendly URLs**, then select **Save**.

Reload the board and open a thread. Its address should contain `index.php?`, and the thread should open.

## Check which "not found" error you have

Open `<board-url>/help/`, with your board's address in place of `<board-url>`. This tests the rules whether friendly URLs are on or off.

- **Your board's Help page opens:** the rules work. If you turned **Use full friendly URLs** off, select it again and save.
- **A plain error page appears, without your board's logo and colors:** the error comes from the web server. Work through the sections below, and open this address again after each fix.
- **An error appears inside your board's design**, such as "The requested thread could not be found.": the rules work, and XenForo received the address. That thread or page may have been deleted, or the link may be wrong.

## Put the rewrite rules in place

The rules may be missing, or in the wrong place. [Set up friendly URLs](../../installing/server/set-up-friendly-urls.md) has the full rules for each type of web server. Then check these points:

- **Apache or LiteSpeed:** the rules are in a file named exactly `.htaccess`, in the same folder as the board's `index.php`. File managers often hide it. If it's missing, copy `htaccess.txt` to that name.
- **nginx:** it doesn't read `.htaccess`. The rules go in the `server` block for your board. If the board is in a folder, they must include that folder. Reload nginx after a change.
- **IIS:** it doesn't read `.htaccess` either, and needs its own `web.config` file.

To undo the fix, put back your copy of the file you changed.

## Let Apache use the .htaccess file

If `.htaccess` is in the right place but has no effect, Apache may not be allowed to use it. Ask your host to check both of these, or check them yourself if you manage the server:

- The [`mod_rewrite`](https://httpd.apache.org/docs/2.4/mod/mod_rewrite.html) module is turned on. XenForo's rules are skipped without an error if it isn't.
- The [`AllowOverride`](https://httpd.apache.org/docs/2.4/mod/core.html#allowoverride) setting for the board's folder allows rewrite rules in `.htaccess` files.

Apache needs a restart or reload after either change. To undo the fix, put the old setting back.

## Set the RewriteBase line

On some Apache servers, the rules need to be told which folder the board is in.

1. Save a copy of `.htaccess`.

2. Open `.htaccess` in a plain-text editor and find the line `#RewriteBase /xenforo`.

3. Remove the `#`, and change `/xenforo` to the board's folder as it appears in its address. For `https://example.com/community`, the line is:

   ```apacheconf
   RewriteBase /community
   ```

   If the board isn't in a folder, use `RewriteBase /`.

4. Save the file.

If the line already has no `#`, check that the folder is right, especially if you've moved the board.

To undo the fix, for example if the board stops opening, put your copy back.

## If none of these fixed it

Note the type of web server, an address that fails, the exact error, your XenForo version, and any entry in the web server's own error log. Ask your host first, because the rules run on their server. You can also [get help with XenForo](../../get-started/get-help.md).

## Related

- [Set up friendly URLs](../../installing/server/set-up-friendly-urls.md)
- [Change your board's domain or folder](../../installing/back-up-and-move/change-url.md)
- [The board redirects to the wrong address](./wrong-board-url.md)
