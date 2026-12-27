---
title: Repair missing database tables
description: Find database tables that are missing from your board, and recreate them empty with xf:repair-db.
type: how-to
covers:
  - acp-task:XF:repair-database
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo keeps your [board's](../../concepts/board/index.md) content and settings in database tables. If one is missing, for example after a restore that didn't finish, pages that need it show an error. The `xf:repair-db` command finds missing tables and creates them again. This is a job for an administrator with command line access to the server.

The new tables don't contain what the old ones held. If you have a backup that includes the missing table, [restore from it](../back-up-and-move/restore.md) instead.

## Before you start

- [Back up your board](../back-up-and-move/back-up.md) as it is now.
- Know how to [use the command line tools](./use-the-command-line.md).

## Steps

1. In a terminal on the server, go to your board's folder and list the missing tables. This doesn't change anything:

   ```bash
   php cmd.php xf:repair-db
   ```

   Each part of XenForo is checked in turn. In this example, one table is missing:

   ```text
   XF...
           Missing table: xf_thread_view
   Use --fix option to restore these 1 tables.
   ```

   If you see "No tables missing.", there's nothing to repair.

2. Create the missing tables:

   ```bash
   php cmd.php xf:repair-db --fix
   ```

   You should see "Created table" under each one. For some tables, "Inserted content" follows: the command has added the rows that a new board starts with.

## Check that it worked

Run `php cmd.php xf:repair-db` again. It should say "No tables missing." Then open the page that showed the error.

If the missing table held part of XenForo itself, such as templates or phrases, those are still missing. [Rebuild master data](../../running/system/logs-and-maintenance/rebuild-master-data.md) to bring back the originals. Changes you made to them aren't recovered.

## What the command can't repair

- **Damaged tables, or missing columns.** It checks only whether each table exists.
- **Some add-ons' tables.** It checks an [add-on](../../concepts/board/add-ons.md) only if the add-on is enabled and supports this command. XenForo Media Gallery, XenForo Resource Manager and XenForo Enhanced Search do. For others, ask the author.
- **A board that can't start.** If a table that every command needs is missing, this one fails too. Restore a backup.

## Related

- [Restore your board from a backup](../back-up-and-move/restore.md)
- ["Server errors have been logged" appears](../../troubleshooting/errors/server-errors-logged.md): how to find out which table an error is about
- [xf commands](../../reference/commands/xf.md)
