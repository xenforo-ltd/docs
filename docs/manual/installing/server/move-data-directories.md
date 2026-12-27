---
title: Move the data and internal_data folders
description: Put your board's uploaded files on another disk, or keep private files out of reach of any web address.
type: how-to
covers:
  - acp-task:XF:move-data-directories
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo keeps uploaded files in two folders inside your board's folder. `data` holds public files that browsers load directly, such as avatars and thumbnails. `internal_data` holds private files, such as the originals of [attachments](../../concepts/system/attachments-and-file-storage.md), which XenForo sends only to people allowed to see them. You can move either one, for example to a bigger disk, or to put `internal_data` where no web address reaches it. You need access to your server's files and a command line on the server.

## Before you start

- [Back up your board](../back-up-and-move/back-up.md), including both folders.
- Choose the new locations, and create the folders that will contain the moved ones, such as `/var/www/private` for `/var/www/private/internal_data`. The system user PHP runs as must be able to read and write to the moved folders and everything inside them.
- `internal_data` should go outside the folder your web server publishes.
- `data` must have a web address of its own, or visitors can't load its files. Set that up in your web server first. If your board uses `https://`, this address must too.
- [Close the board](../../running/system/logs-and-maintenance/close-the-board.md) while you work, so that nobody uploads files. If you [run jobs from a server cron job](./set-up-cron-job.md), pause it.

## Steps

The examples use a board in `/var/www/example.com`. Run the commands on your server, with your own paths. [Edit config.php](../config/edit-config-php.md) explains how to change that file.

### Move internal_data

1. Move the folder:

   ```bash
   sudo mv /var/www/example.com/internal_data /var/www/private/internal_data
   ```

2. Straight away, add this line to the end of `src/config.php`. Your board shows errors until you do.

   ```php
   $config['internalDataPath'] = '/var/www/private/internal_data';
   ```

### Move data

1. Copy the folder. The `-a` option keeps each file's owner and permissions.

   ```bash
   sudo cp -a /var/www/example.com/data /var/www/static/data
   ```

2. Add these lines to the end of `src/config.php`: the new location, then the web address that leads to it.

   ```php
   $config['externalDataPath'] = '/var/www/static/data';
   $config['externalDataUrl'] = 'https://static.example.com/data';
   ```

3. Leave the old `data` folder in place. XenForo still keeps its icon files in `data/local`, and images you've already chosen in your settings, such as a logo, can still point to `data/assets`.

## Check that it worked

1. Reload a page with avatars. If you moved `data`, open one uploaded avatar in a new tab: its address should start with the new web address.
2. Open an attachment that was uploaded before the move, then upload a new one.
3. In the admin control panel, go to **Logs > Errors > Server error log**, which needs the **View logs** admin permission. There should be no new errors about files or folders.

Then open the board again, restart the server cron job, and add the new locations to your backups. After an upgrade, you may see an `internal_data` folder in the old place again, because XenForo's download includes an almost empty one. XenForo doesn't use it.

If XenForo says a directory must be writable, see [A directory isn't writable](../../troubleshooting/errors/directory-not-writable.md).

## Undo the change

Close the board again and copy the files back to their original folders, including any uploaded since the move. Then remove the lines you added to `src/config.php`.

## Related

- [File settings in config.php](../config/file-storage.md): every setting for file locations
- [Remote file storage with Amazon S3](../../official-add-ons/amazon-s3/index.md): keep these files with a storage service instead
- [A directory isn't writable](../../troubleshooting/errors/directory-not-writable.md)
- [Move your board to a new server](../back-up-and-move/move-server.md)
