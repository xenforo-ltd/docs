---
title: The command line
description: What XenForo's command line tool is for, when to use it instead of the admin control panel, and guides to its main tasks.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo comes with a command line tool, `cmd.php`. You run it by typing commands in a terminal on your server, rather than selecting buttons in a browser. It's for administrators who run their [board](../../concepts/board/index.md) on their own server and can log in to that server, usually over SSH.

You can run a board without it. Most of what it does is also in the admin control panel. It's useful when:

- A task takes a long time. A command isn't cut short by a browser timeout, so upgrades and rebuilds suit it on large boards.
- The admin control panel won't open. For example, you can turn off an [add-on](../../concepts/board/add-ons.md) that broke it.
- You want a script to do the work, such as running XenForo's [background jobs](../../concepts/system/background-jobs.md) every minute.
- There's no other way. Repairing missing tables and converting older ones can only be done here.

Commands don't ask for a XenForo login. Anyone who can run them on the server has full control of the board.

## Start here

- [Use the command line tools](./use-the-command-line.md): run your first command, and find the others

## Install and upgrade

- [Install XenForo from the command line](../install/install-from-command-line.md)
- [Upgrade XenForo from the command line](../upgrade/upgrade-from-command-line.md)
- [Manage add-ons from the command line](./manage-add-ons.md)

## Look after the board

- [Set up a server cron job to run jobs](../server/set-up-cron-job.md)
- [Run a file health check](../maintenance/check-file-health.md)
- [Repair missing database tables](./repair-database.md)
- [Convert the database to utf8mb4](../maintenance/convert-to-utf8mb4.md)
- [Convert the search tables to InnoDB](../maintenance/convert-search-to-innodb.md)
- [Run an import from the command line](../../official-add-ons/importers/run-an-import-from-the-command-line.md)

## Related

- [Command line commands](../../reference/commands/index.md): every command for administrators, with its options
- [Command line tools refuse to run](../../troubleshooting/errors/command-line-wrong-user.md)
