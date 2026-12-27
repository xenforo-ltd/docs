---
title: Convert the database to utf8mb4
description: Convert an older board's database with xf:convert-utf8mb4, so members can use emoji and other four-byte characters.
type: how-to
covers:
  - acp-task:XF:convert-utf8mb4
replaces:
  - /manual/config/unicode
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

Your database stores text in a character set, which decides which characters it can hold. The older one, `utf8`, can't hold most emoji or some rare characters, so XenForo removes them from what members write. The `utf8mb4` character set holds them all. If your [board](../../concepts/board/index.md) was installed years ago and upgraded since, you might need to convert it. This is a job for an administrator with command line access to the server and permission to edit XenForo's files.

## Before you start

- [Back up your board](../back-up-and-move/back-up.md). The conversion can't be reversed.
- Open `src/config.php` and look for `$config['fullUnicode'] = true;`. If it's there, your board is already set up for emoji, unless the admin control panel's dashboard warns "Full Unicode support has been enabled in config.php but your database is not set to support this." If you see that warning, carry on, and skip step 4. If there's no warning but emoji still don't work, see [Emoji can't be saved](../../troubleshooting/errors/emoji-not-saving.md).
- Know how to [use the command line tools](../command-line/use-the-command-line.md).
- Choose a quiet time. The board must stay closed during the conversion, which can take a long time on a large board.

## Steps

1. [Close the board](../../running/system/logs-and-maintenance/close-the-board.md).

2. In a terminal on the server, go to your board's folder and run:

   ```bash
   php cmd.php xf:convert-utf8mb4
   ```

   The command says how many tables it will convert and asks "Are you ready to begin conversion? \[y/n]". If it says "No convertable tables found. No action required.", skip to step 4.

   :::danger
   The next step rewrites the tables that hold your board's content. The only way back is to restore a backup.
   :::

3. Enter `y`, and leave the terminal open until you see "Conversion complete!". If the command is interrupted, run it again: it continues with the tables that are left.

4. Open `src/config.php` in a text editor and add this line at the end. If the file ends with `?>`, add it above that. See [Edit config.php](../config/edit-config-php.md).

   ```php
   $config['fullUnicode'] = true;
   ```

5. Open the board again.

If you see "Conversion complete, but with errors!", the command lists each table that failed, with the reason. Fix those tables before step 4. If a table belongs to an [add-on](../../concepts/board/add-ons.md), ask its author for help.

The command converts only tables whose names start with `xf_` or `xengallery_`. If an add-on uses other names, ask its author whether they need converting.

## Check that it worked

Write a post with an emoji in it, such as 😀, and save it. The emoji should still be there when you reload the page.

Emoji that members posted before the conversion don't come back, because XenForo never saved them.

## Undo the change

XenForo can't convert the tables back. To return to the old character set, [restore the backup](../back-up-and-move/restore.md) you made, including `src/config.php`. Anything posted since the backup is lost.

## Related

- [Database settings in config.php](../config/database.md): what `fullUnicode` does
- [Insert emoji, smilies and GIFs](../../using/editor/emoji-and-smilies.md)
- [Convert the search tables to InnoDB](./convert-search-to-innodb.md)
