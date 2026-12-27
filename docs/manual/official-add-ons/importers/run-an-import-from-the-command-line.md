---
title: Run an import from the command line
description: Run large imports with the xf:import command, optionally with parallel processes.
type: how-to
covers:
  - acp-task:XFI:run-from-command-line
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

When you [import a large forum](./index.md) into your XenForo [board](../../concepts/board/index.md), run the import with a command on the server. It doesn't depend on a browser window staying open, and it can copy with several processes at once. You set the import up in the admin control panel first, so you need the **Import data** [admin permission](../../concepts/groups-and-permissions/administrators.md) as well as access to the server's command line.

## Before you start

- [Back up your board](../../installing/back-up-and-move/back-up.md), both the database and the files.
- Know how to [use the command line tools](../../installing/command-line/use-the-command-line.md), and which system user to run them as. That user must be able to read the old forum's folders.
- Follow [Configure and run an import](./run-an-import.md) until the page with the **Browser importer** and **CLI importer** tabs opens. Don't select **Start import**: an import started in the browser can't continue on the command line.

## Steps

1. Log in to the server and go to your board's folder:

   ```bash
   cd <board-folder>
   ```

   A large import can take a long time. If the server has `tmux` or `screen`, start a session in it first, so that the command keeps running if your connection drops.

   :::danger
   You can't remove an import from your board afterward, or separate members it has merged. The only way back is to restore your backup, which also loses everything added to the board since you made it.
   :::

2. Start the import:

   ```bash
   php cmd.php xf:import
   ```

   The first line names the software you're importing from, such as "Starting import from MyBB 1.8...". After that, you see each step with its progress, the time it took and the number of items copied. Don't run the command a second time while it's working, or the same content may be imported twice.

3. Wait for "The data has been imported successfully."

4. When the command asks "Would you like to view any import notes? (y/n)", enter `y` for a list of what was copied, and any members whose name or email address had to change.

5. [Finalize the import](./finalize-an-import.md). Refresh the page you left open in the admin control panel to do it there, or run:

   ```bash
   php cmd.php xf:import-finalize
   ```

### Use several processes

To copy in parallel, say how many processes to use:

```bash
php cmd.php xf:import --processes=4
```

XenForo divides the steps that allow it, such as posts, between the processes. The rest run as normal. More processes put more load on the server and both databases, so start with a low number. The percentage shown is approximate.

### Finalize automatically

Add `--finalize` to finalize the import as soon as everything is copied:

```bash
php cmd.php xf:import --finalize
```

At the end, the command asks "Would you like to view any import notes and complete the import? (y/n)". Enter `y`. You can use `--finalize` and `--processes` together.

## Check that it worked

After you finalize and complete the import, go to **Tools > Data maintenance > Import data** in the admin control panel. It shows the list under **Import from** again, which means that no import is waiting. Then open the board and look at some of the imported forums, threads and members.

If the command stops with an error, see [An import stops or fails](./import-fails.md). To continue after an interruption, [run the same command again](./resume-or-restart-an-import.md).

## Undo the change

[Restore the backup](../../installing/back-up-and-move/restore.md) you made before the import.

## Related

- [xf commands](../../reference/commands/xf.md): all options of `xf:import` and `xf:import-finalize`
- [The import log table](./import-log-table.md)
