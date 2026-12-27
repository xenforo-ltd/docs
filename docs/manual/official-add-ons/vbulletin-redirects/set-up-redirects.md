---
title: Set up vBulletin redirects
description: Install the vBulletin redirects add-on and choose your import log table, so that old links still work.
type: how-to
covers:
  - acp-task:XF301VB:set-up-redirects
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo Redirects for vBulletin is an official [add-on](../../concepts/board/add-ons.md) that sends old vBulletin links to the same content on your XenForo [board](../../concepts/board/index.md). Set it up as soon as you've imported your vBulletin forum. You need access to the server's files, and the **Manage add-ons** and **Manage options** [admin permissions](../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Back up your board](../../installing/back-up-and-move/back-up.md), both the database and the files.
- Save a copy of any web server configuration file before you change it.
- [Finalize the vBulletin import](../importers/finalize-an-import.md), and have the name of its **Import log table**, which XenForo shows when the import finishes. This is [the table that matches old content to new](../importers/import-log-table.md).
- Have the add-on's ZIP file. Its official thread is [XenForo Redirects for vBulletin](https://xenforo.com/community/threads/xenforo-redirects-for-vbulletin.142137) in the XenForo community.

## Steps

### Let old addresses reach XenForo

1. Put the server rules for [friendly URLs](../../installing/server/set-up-friendly-urls.md) in place, if they aren't already. You don't have to turn on **Use full friendly URLs**.

2. If the board is in the folder that vBulletin was in, move any vBulletin files that are left to a folder visitors can't open. While a file such as `showthread.php` is there, the server runs it instead of passing the address to XenForo.

3. On nginx only, pass missing PHP files to XenForo as well, because most old links end in `.php`. In your site's configuration, find the `location` block that handles PHP files. It usually starts `location ~ \.php$`. Add this line inside it, or replace the `try_files` line that's there:

   ```nginx
   try_files $uri /index.php?$args;
   ```

   If your board is in a folder, include it, such as `/community/index.php?$args`. Then, on the server, test the configuration and reload nginx:

   ```bash
   sudo nginx -t && sudo systemctl reload nginx
   ```

### Install the add-on and choose the table

Choose the table as soon as you've installed the add-on. Until you do, every old link to a thread, forum or member shows an error, and adds an entry to the [server error log](../../running/system/logs-and-maintenance/review-server-error-log.md).

1. [Install the add-on](../../running/system/add-ons/install-an-add-on.md) from its ZIP file.
2. In the [admin control panel](../../running/system/admin-control-panel/index.md), go to **Setup > Options > vBulletin import**.
3. In **vBulletin import log table**, choose the table from your import. The list also shows tables from other add-ons, so check the name.
4. Select **Save**. The redirects start working straight away.

If the old forum had a different address from your board, go on to [Redirect from an old vBulletin address](./redirect-from-an-old-address.md).

## Check that it worked

1. Open `<board-url>/faq.php`, with your board's address in place of `<board-url>`. You should arrive at your board's **Help** page. This shows that old addresses reach the add-on.
2. Open a few old links to threads, forums and members, such as ones from a search engine or a bookmark. If the old forum had a different address, replace it with your board's address at the start of each link for this test. Each link should open the same content on your board.

If either test fails, see [Old vBulletin links don't redirect](./redirects-not-working.md).

Keep the import log table for as long as you want old links to work. If it's deleted, XenForo can't rebuild it.

## Undo the change

[Disable the add-on](../../running/system/add-ons/enable-or-disable-an-add-on.md) or [uninstall it](../../running/system/add-ons/uninstall-an-add-on.md). Old links then show "The requested page could not be found." Neither deletes the import log table, so you can set up the redirects again later.

## Related

- [vBulletin link redirects](./index.md): which old addresses the add-on recognizes
- [Redirect from an old vBulletin address](./redirect-from-an-old-address.md): if the old forum was in another folder or on another domain
- [Old vBulletin links don't redirect](./redirects-not-working.md)
- [vBulletin redirect options](./options.md)
