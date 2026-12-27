---
title: Server maintenance
description: Check that XenForo's files are intact, and convert older database tables so members can use emoji and sort searches by relevance.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

These pages are for administrators who look after the server behind a [board](../../concepts/board/index.md). You don't need to do any of this on a schedule. Check XenForo's files after you upload them, or when something seems broken. The two database conversions are one-time jobs for older boards.

:::note[XenForo Cloud]
On XenForo Cloud, you can run the file health check from your admin control panel. The database conversions are for self-hosted boards only.
:::

## Check XenForo's files

XenForo compares its files with the originals once a day and warns you about any differences. You can also [run a file health check](./check-file-health.md) yourself, for example after an upload that was interrupted.

## Convert older database tables

A board installed with XenForo 2.3 normally has both of these set up already. A board that has been upgraded over the years might not. To find out, open `src/config.php`, XenForo's [settings file](../config/index.md) on the server, and look for these lines:

- `$config['fullUnicode'] = true;` lets members use the full range of emoji. If it's missing, [convert the database to utf8mb4](./convert-to-utf8mb4.md).
- `$config['searchInnoDb'] = true;` lets members sort search results by relevance. If it's missing, [convert the search tables to InnoDB](./convert-search-to-innodb.md).

Don't add either line before you've done the conversion. Both conversions run from [the command line](../command-line/index.md).

## Related

- [Back up your board](../back-up-and-move/back-up.md)
- [Repair missing database tables](../command-line/repair-database.md)
- [The file health check reports problems](../../troubleshooting/installing-and-upgrading/file-health-check-problems.md)
