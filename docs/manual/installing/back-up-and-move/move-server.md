---
title: Move your board to a new server
description: Copy the database and files to a new server, test the board there, then point your domain at it.
type: how-to
covers:
  - acp-task:XF:move-server
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

Moving to a new server, or a new web host, means copying your [board](../../concepts/board/index.md)'s database and files, then pointing your domain at the new server. The board keeps its address, members and content. You need access to both servers and to your domain's DNS settings, and you need to be an administrator who can close the board.

If the address is changing too, finish this move first, then [change your board's domain or folder](./change-url.md).

## Before you start

- [Back up your board](./back-up.md).
- Check that the new server meets the [server requirements](../install/server-requirements.md). See [Check your server environment](../install/check-server-environment.md).
- On the new server, create a folder for the board, and a new, empty database with a user who has full access to it.
- Set up HTTPS on the new server for your domain. Your host can tell you how to do this before the domain points there.
- Tell your members when the board will be closed.

## Steps

### Copy the board

1. [Close the board](../../running/system/logs-and-maintenance/close-the-board.md) on the old server. Anything posted there after you copy the database would be lost.

2. If the old server has a [server cron job](../server/set-up-cron-job.md) for XenForo, turn it off.

3. Make a new copy of the database and all the files, as described in [Back up your board](./back-up.md), and transfer both to the new server.

4. Put the files in the board's folder on the new server. To unpack an archive made with the command on [Back up your board](./back-up.md), run `tar -xzf board-files.tar.gz -C <board-folder>`.

   :::danger
   An import replaces every table that has the same name as one in the SQL file. Check that you're importing into the new, empty database.
   :::

5. Import the SQL file with the new host's database tool, or with this command on the new server:

   ```bash
   mysql -h <database-host> -u <database-user> -p <new-database-name> < board.sql
   ```

### Connect the parts

1. On the new server, [edit `src/config.php`](../config/edit-config-php.md). Set `host`, `username`, `password` and `dbname` to the new database's values. Correct anything else that names the old server, such as a full folder path or the address of a [cache](../../concepts/system/caching.md).
2. Check that PHP can write to the `data` and `internal_data` folders and everything inside them. If it can't, ask your host to set the owner and permissions.
3. If the new server runs different web server software, [set up friendly URLs](../server/set-up-friendly-urls.md) again.
4. If you turned off a server cron job on the old server, [create it](../server/set-up-cron-job.md) on the new one.

### Switch over

1. Test the new server before visitors reach it. Your host may give you a preview method, or you can add your domain and the new server's IP address to the hosts file on your own computer. Log in as an administrator and look around. The board is still closed to everyone else.
2. If you use XenForo Enhanced Search, check that the new server can reach Elasticsearch while you're logged in there, and correct its address in **Setup > Enhanced search** if it changed. If the search server is new too, rebuild the search index. See [Elasticsearch connection and indexing errors](../../official-add-ons/enhanced-search/setup/connection-and-indexing-errors.md).
3. Remove any hosts file entry, then change your domain's DNS records to the new server.
4. When your domain opens the new server, [open the board again](../../running/system/logs-and-maintenance/close-the-board.md) there. Leave the old copy closed. Some visitors may reach it for a while, until the DNS change has spread.

## Check that it worked

- Log out and open the board. If you don't see the message that it's closed, you're on the new server.
- Open a [thread](../../concepts/content/threads-and-posts.md) with an attachment, then upload an image in a new post.
- [Send a test email](../email/test-outbound-email.md). If your board sends email from the server itself, your domain's email records may still name the old one. See [Email setup](../email/index.md).
- [Review the server error log](../../running/system/logs-and-maintenance/review-server-error-log.md) after a day.

## Undo the change

Until you open the board on the new server, you can go back: restore the old DNS records, turn the old server cron job back on and open the old board. After that, new posts exist only on the new server.

Keep the old server until the new one has run without problems for a while.

## Related

- [Server setup](../server/index.md)
- [You see a database error](../../troubleshooting/errors/database-error.md): if the board can't connect to its database
- [Friendly URLs return "not found"](../../troubleshooting/access/friendly-urls-not-found.md)
- [Move the data and internal_data folders](../server/move-data-directories.md)
