---
title: Back up your board
description: Save your board's database and files, so that you can restore the board or move it to another server.
type: how-to
covers:
  - acp-task:XF:back-up
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it. See [XenForo Cloud backups](../../xenforo-cloud/backups/index.md) instead.
:::

A backup is a copy of your [board](../../concepts/board/index.md)'s database and files. Make one every day if you can, because restoring a backup loses everything posted since it was made. Also make one before you upgrade XenForo, install an [add-on](../../concepts/board/add-ons.md) or change files on the server. You need access to the server or to your web host's control panel. XenForo's own [admin control panel](../../running/system/admin-control-panel/index.md) has no backup tool.

## Before you start

- Ask your web host whether it already backs up both your database and your files, how often, and how you'd get a copy back. If it does, use its tool for your daily backups.
- Find the database host, name and username in `src/config.php`, in the folder where XenForo is installed. They're the `host`, `dbname` and `username` values. The password is there too.
- Check that `src/config.php` doesn't [store files elsewhere](../config/file-storage.md). If it sets `externalDataPath`, `internalDataPath` or `fsAdapters`, some of your board's files are outside its folder, and you need to back up that place as well.
- Have enough free disk space for a second copy of the board.

## Steps

Back up the database first, then the files. A file uploaded in between is then an unused extra in the backup, not a file that's missing.

### Use your host's control panel

1. In your host's database tool, such as phpMyAdmin, export the whole database as an SQL file.
2. In the file manager, or an app that connects to your server over SFTP, download the whole folder where XenForo is installed. Include hidden files, such as `.htaccess`.
3. Keep the two copies together, labeled with the date and your XenForo version.

### Use the command line

Run these commands on the server that hosts your board, over SSH, from your home folder. Replace each placeholder with your own value.

1. Export the database. The command asks for the database password.

   ```bash
   mysqldump --single-transaction --no-tablespaces --default-character-set=utf8mb4 -h <database-host> -u <database-user> -p <database-name> > board.sql
   ```

   It prints nothing else when it succeeds, apart from a possible warning such as "Deprecated program name". On some MariaDB servers the command is named `mariadb-dump`.

2. Pack the board's files into one archive. `<board-folder>` is the full path of the folder that contains XenForo's `index.php`.

   ```bash
   tar -czf board-files.tar.gz -C <board-folder> .
   ```

3. Copy `board.sql` and `board-files.tar.gz` to another computer or storage service. [Check the copies](#check-that-it-worked), then delete the two files from the server.

### Back up automatically

If your host has no tool that makes backups on a schedule, and you have command line access, have the server run the commands above every day:

1. Store the database password in a file that only you can read, as [MySQL's manual](https://dev.mysql.com/doc/refman/8.4/en/password-security-user.html) describes, because nobody is there to enter it. Leave `-p` out of the command.
2. Put the two commands in a script. Use full paths, and save to a folder that visitors can't open.
3. Add a step to the script that copies both files to another computer or storage service. A backup kept only on the server is lost with it.
4. Run the script once a day with a cron job, a command your server runs on a schedule.

Keep several days' copies, in case you don't notice a problem at once.

:::warning
A backup contains your members' email addresses and private messages, and your database password. Never leave one in a folder that visitors can open in a browser.
:::

## Check that it worked

- Open the SQL file in a text editor, or run `tail -n 1 board.sql`. A complete `mysqldump` file ends with a line that starts `-- Dump completed`.
- Check that the copy of the files contains `src/config.php`, `data` and `internal_data`, and that its size is close to what you expect.

The only full test is to use the backup. [Create a test copy of your board](./create-a-test-copy.md) from it now and then.

## Related

- [Restore your board from a backup](./restore.md)
- [Move your board to a new server](./move-server.md)
- [Attachments and file storage](../../concepts/system/attachments-and-file-storage.md): what's in `data` and `internal_data`
- [Build the Elasticsearch index](../../official-add-ons/enhanced-search/setup/build-the-search-index.md): Enhanced Search keeps its index outside the database, and you rebuild it rather than back it up
