---
title: The installer can't find config.php
description: Put the configuration file where XenForo looks for it, or restore it on a board that has stopped working.
type: troubleshooting
covers:
  - troubleshooting:XF:config-not-found
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo reads its database details from [`config.php`](../../installing/config/index.md), a file in the `src` folder of your [board](../../concepts/board/index.md). If the file is missing, you see one of these:

- "The configuration file `<path>` could not be found." in the [browser installer](../../installing/install/install-in-browser.md), or from the `xf:install` command.
- "Cannot start upgrade without a src/config.php file." from the `xf:upgrade` command.
- "Couldn't load src/config.php file." in place of every page, on a board that was working.

## Before you start

You need access to the board's files on the server.

## Upload the file to the src folder

This is the likely cause in the browser installer. When XenForo can't save the file itself, it shows **Download config** and asks you to upload the file. The error appears if you select **Continue** before the file is in place.

1. In the error message, find the full path XenForo expects, such as `/var/www/example.com/src/config.php`.
2. On the server, open that `src` folder. It's inside the folder that contains `admin.php`.
3. Upload the file you downloaded, if it isn't there.
4. Check the name. It must be exactly `config.php`, not `config.php.txt` or `config (1).php`. XenForo doesn't read `config.php.default`, which is an example.
5. Reload the page with the error.

The **Verify configuration** page should open. If you no longer have the downloaded file, open `<board-url>/install/`, where `<board-url>` is your board's address, and enter the database details again.

## Create the file for the command line

This is the cause if the message came from the `xf:install` command, which doesn't create `config.php` for you.

1. Copy `src/config.php.default` to `src/config.php`, and fill in your database details. [Install XenForo from the command line](../../installing/install/install-from-command-line.md) shows how.
2. Run the command again.

It should run without the message.

If the message came from `xf:upgrade`, restore your own file instead, as in the next section. If it adds "Please use the web interface to create the correct src/config.php file.", you're upgrading from XenForo 1: start the [upgrade in your browser](../../installing/upgrade/upgrade-in-browser.md), which converts the old file.

## Restore the file on a board that was working

If your board used to work, `config.php` was deleted, renamed or moved, for example by an upload that replaced the whole `src` folder. You may be sent to the installer instead of seeing an error. Don't use it to set up the board again.

1. Copy `src/config.php` from your [backup](../../installing/back-up-and-move/back-up.md) to the `src` folder.
2. If you have no copy, create the file as in the previous section, using the database your board already has. Then add back any [other settings](../../installing/config/index.md) you had, such as moved folders.

Open the board. It should load as before. If [add-ons](../../concepts/board/add-ons.md) are missing too, see [The installer doesn't find the upgrade](./installer-offers-fresh-install.md), which covers replaced folders.

## If none of these fixed it

Note the exact message, the path in it, and your XenForo and PHP versions, then see [Get help with XenForo](../../get-started/get-help.md). Don't share the contents of `config.php`, because it contains your database password.

## Related

- [Edit config.php](../../installing/config/edit-config-php.md)
- [Database settings in config.php](../../installing/config/database.md)
- [You see a database error](../errors/database-error.md): when the file is found but its details are wrong
