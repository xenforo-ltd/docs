---
title: You see a database error
description: Find the exact database error, then fix the connection, the login details in config.php, or the table that causes it.
type: troubleshooting
covers:
  - troubleshooting:XF:database-error
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Your [board](../../concepts/board/index.md) shows "An unexpected database error occurred. Please try again later." on a plain page, or its server error log has entries that start with "MySQL". XenForo keeps the board's content and settings in a MySQL or MariaDB database, so when it can't reach the database, every page fails, including the [admin control panel](../../running/system/admin-control-panel/index.md). If only some pages fail, the database works but refused one request. Whoever looks after the board's server can fix the first kind. An [administrator](../../concepts/groups-and-permissions/administrators.md) can trace the second.

:::note[XenForo Cloud]
On XenForo Cloud, XenForo looks after the database. If every page shows this error, look for a [Cloud status alert](../../xenforo-cloud/subscription/read-status-alerts.md), then [contact support](../../account/customer-area/contact-support.md). If only some pages fail, use [Fix an error on some pages](#fix-an-error-on-some-pages).
:::

## Before you start

You need access to the files on your server, and to your host's control panel or support. To read the server error log, you need the **View logs** admin permission. Keep a copy of `src/config.php` before you change it. [Back up your board](../../installing/back-up-and-move/back-up.md) before you repair a table.

## Find the exact error

If every page fails:

1. Open the page that shows the message.
2. View the page's source: in most desktop browsers, right-click the page and choose the option to view the source.
3. Read the line under the message, between `<!--` and `-->`. It's the reason the database gave.

If only some pages fail, the reason is in the [server error log](../../running/system/logs-and-maintenance/review-server-error-log.md): in the admin control panel, go to **Logs > Errors > Server error log**. When XenForo can't reach the database, the error isn't in that log, because the log is kept in the database.

## Get the database server running again

This is the likely cause if the board worked until now and nobody changed anything. The reason is about the connection, such as "Connection refused" or "No such file or directory".

1. Check your host's status page or control panel for a database problem, or ask your host whether the database server is running.
2. If the database has moved to another server, [correct the connection details](#correct-the-connection-details).

Reload the board. It should open as normal.

If the reason is "Too many connections", the database is running but has no room for another visitor. Ask your host what is using the connections, and see [The board is slow](./board-is-slow.md).

## Correct the connection details

This is the likely cause after you move the board, change the database password or restore a backup. The reason says "Access denied" or "Unknown database".

1. Get the database's host, name, user name and password from your host's control panel.
2. Open `src/config.php`, as described in [Edit config.php](../../installing/config/edit-config-php.md).
3. Compare the lines that start with `$config['db']` with those details, and correct any that differ. [Database settings in config.php](../../installing/config/database.md) explains each one.
4. Save the file.

If the details match and you still see "Access denied", ask your host to check that the database user has access to that database.

Reload the board. It should open as normal. To undo the fix, put back your copy of `config.php`.

## Fix an error on some pages

Open the entry in the server error log, and compare its message with these:

- **"doesn't exist", with the name of a table:** a table is missing. [Repair missing database tables](../../installing/command-line/repair-database.md) shows how to restore it.
- **"Unknown column":** the database doesn't match XenForo's files or an [add-on's](../../concepts/board/add-ons.md). If you upgraded recently, check that [the upgrade finished](../installing-and-upgrading/upgrade-stopped.md).
- **"is marked as crashed":** a table is damaged. Ask your host to repair it.
- **"Deadlock found":** two requests needed the same data at the same moment, and the database canceled one. Ignore a single entry. If it happens often, ask your host to look into it.

If the file name or the stack trace (the steps in the code that led to the error) in the entry includes `src/addons/` followed by an add-on's name, that add-on may be the cause. [Disable it](../../running/system/add-ons/enable-or-disable-an-add-on.md), and try the page again. If the error has gone, look for a newer version, or ask its developer. To undo the fix, enable the add-on again.

After any of these fixes, open the page that failed. It should load without the error.

## If none of these fixed it

Collect your XenForo version, the version of MySQL or MariaDB, the exact error and when it started. Leave out the database password. Then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- ["Server errors have been logged" appears](./server-errors-logged.md)
- [Move your board to a new server](../../installing/back-up-and-move/move-server.md)
- [Restore your board from a backup](../../installing/back-up-and-move/restore.md)
- [Emoji can't be saved](./emoji-not-saving.md)
