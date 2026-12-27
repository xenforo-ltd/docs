---
title: The installer says XenForo is already installed
description: Find out whether you need the installer at all, and how to start again safely if you do want to reinstall.
type: troubleshooting
covers:
  - troubleshooting:XF:already-installed
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

The [installer](../../installing/install/install-in-browser.md) or the `xf:install` command says "You have already completed installation. If you wish to reinstall, please delete the file internal_data/install-lock.php."

XenForo creates that file, the install lock, when an installation finishes. It stops anyone from running the installer again and deleting your [board](../../concepts/board/index.md). Usually nothing is wrong, and you should leave the file alone.

## Before you start

The first two fixes need no preparation. To [start again with a new database](#start-again-with-a-new-database), you need access to the server's files and to your host's control panel. [Back up the board](../../installing/back-up-and-move/back-up.md) first, if you've used it.

## Use the board you already have

You see this message if you reload or go back to an installer page after the installation finished.

1. Open your board's address without `/install/` to see the board.
2. Add `/admin.php` to the address to log in to the [admin control panel](../../running/system/admin-control-panel/log-in.md), where you change the board's settings.

## Open the upgrader instead

If you wanted a newer version of XenForo, you need an [upgrade](../../installing/upgrade/index.md), which keeps your content.

1. Follow [Upgrade XenForo in your browser](../../installing/upgrade/upgrade-in-browser.md). It uses the address `<board-url>/install/`, where `<board-url>` is your board's address, with nothing after it.

From the command line, use `xf:upgrade`, not `xf:install`.

## Start again with a new database

Do this only if you want a new, empty board in the same folder, or if you copied the files from another board and the lock came with them. Using a new database keeps the old board's data.

1. In your host's control panel, create a new, empty database, and a database user with full permissions on it.

2. [Edit `src/config.php`](../../installing/config/edit-config-php.md). Set `dbname`, `username` and `password` to the new database's values.

   :::danger
   Without the lock file, anyone who opens the installer can delete everything in the database that `config.php` names. Check that it names the new, empty database before you go on.
   :::

3. Delete `install-lock.php` from the `internal_data` folder. If `config.php` sets `internalDataPath`, use that folder instead.

4. Open `<board-url>/install/`, select **Begin installation**, then **Use these values**, and [finish the installation](../../installing/install/install-in-browser.md) straight away.

The **Installation complete** page should open, and the lock file is back. Files that members uploaded to the old board stay in the `data` and `internal_data` folders.

To undo the fix, put the old database's details back in `config.php`. If the lock file is missing, log in to the admin control panel: XenForo creates it again.

## If none of these fixed it

Note whether you were installing or upgrading, the address that showed the message and your XenForo version, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [The installer says database tables already exist](./tables-already-exist.md): if you reinstall into the same database
- [The installer doesn't find the upgrade](./installer-offers-fresh-install.md)
- [Set up your first board](../../get-started/set-up-your-first-board.md)
