---
title: Restore your board from a backup
description: Put back your board's database and files from a backup, and keep the current ones until you've checked the result.
type: how-to
covers:
  - acp-task:XF:restore
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it. To get a XenForo Cloud board restored, [contact support](../../account/customer-area/contact-support.md).
:::

Restoring a backup returns your [board](../../concepts/board/index.md) to how it was when the backup was made. Do it when a failed upgrade, a lost server or a serious mistake can't be repaired any other way. You need access to the server's files and databases.

Everything posted, registered or changed since the backup is missing from the restored board. If only a few [threads or posts](../../concepts/content/threads-and-posts.md) were deleted, a moderator may be able to [undelete them](../../concepts/content/soft-and-permanent-deletion.md) instead.

## Before you start

- [Back up the board as it is now](./back-up.md), even if it's broken, in case you need something from it.
- You need a [backup](./back-up.md) of both the database and the files, made at the same time. XenForo's files and database must be from the same version.
- If the board still opens, [close it](../../running/system/logs-and-maintenance/close-the-board.md), so that nobody posts something that will be lost.

## Steps

These steps restore into a new database and a new folder. The current ones stay as they are, so you can go back.

1. In your host's control panel, create a new, empty database, and give a database user full access to it.

   :::danger
   An import replaces every table that has the same name as one in the backup. Check that the name in the next step is the new, empty database, not the current one.
   :::

2. Import the SQL file into the new database, with your host's database tool or with this command on the server. For the command, first copy `board.sql` to the server, and run it from the folder that holds the file.

   ```bash
   mysql -h <database-host> -u <database-user> -p <new-database-name> < board.sql
   ```

   The command asks for the password, and prints nothing else when it succeeds. A large database can take a long time.

3. Rename the board's current folder, for example from `community` to `community-old`. If you can't rename it because it's your site's main folder, move its contents to a folder that visitors can't open.

4. Create the board's folder again and put the files from the backup in it. If you only moved the folder's contents, it's still there. For an archive made with the command on [Back up your board](./back-up.md), copy it to the server and run these commands (skip `mkdir` if the folder exists):

   ```bash
   mkdir <board-folder>
   tar -xzf board-files.tar.gz -C <board-folder>
   ```

5. In the restored folder, [edit `src/config.php`](../config/edit-config-php.md). Set `host`, `username`, `password` and `dbname` to the new database's values.

6. Check that PHP can write to the `data` and `internal_data` folders and everything inside them. If it can't, ask your host to set the owner and permissions.

7. If `src/config.php` sets up a [cache](../../concepts/system/caching.md) such as Redis or Memcached, clear it with that service's own tools. It still holds data from the board you replaced.

8. If you use XenForo Enhanced Search, [rebuild its index](../../official-add-ons/enhanced-search/setup/build-the-search-index.md).

## Check that it worked

1. Open the board. The newest posts should be from shortly before the backup.
2. Open a thread with an attachment, and check that images and avatars appear.
3. Log in to the [admin control panel](../../running/system/admin-control-panel/index.md) and [run a file health check](../maintenance/check-file-health.md).
4. If the board was closed when the backup was made, it's closed now. [Open it again](../../running/system/logs-and-maintenance/close-the-board.md).

## Undo the change

Rename the restored folder, then give the old folder its original name back. If you moved the folder's contents instead, move the restored files out, then move the old ones back. The old `src/config.php` still points to the old database. Clear the cache again if you use one.

Keep the old folder and database until you're sure you don't need them.

## Related

- [Back up your board](./back-up.md)
- [You see a database error](../../troubleshooting/errors/database-error.md)
- [Repair missing database tables](../command-line/repair-database.md): when some tables are missing and you have no backup
