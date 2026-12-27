---
title: Configure and run an import
description: Choose the importer, connect to the source database, pick and configure steps and start.
type: how-to
covers:
  - acp-task:XFI:run
  - acp-navigation:XF:importData
replaces:
  - /manual/importing/import-configuration
  - /manual/importing/import-run
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Run an import to copy another forum into your XenForo [board](../../concepts/board/index.md): you choose the importer for the old software, tell it where the old forum's data is, choose what to copy, and start. You need to be an administrator with the **Import data** [admin permission](../../concepts/groups-and-permissions/administrators.md). [Imports from other forum software](./index.md) explains what an import does.

:::note[XenForo Cloud]
XenForo can do the import for you. See [Move your board to XenForo Cloud](../../xenforo-cloud/subscription/move-a-board-to-cloud.md).
:::

## Before you start

- [Back up your board](../../installing/back-up-and-move/back-up.md), both the database and the files.
- Do the rest of [Prepare for an import](./prepare-for-an-import.md). You need the old database's details and the full paths of its folders.
- Open [the guide for your software](./sources/index.md). It explains the settings that only that importer has.

## Steps

### Connect to the old forum

1. In the [admin control panel](../../running/system/admin-control-panel/index.md), go to **Tools > Data maintenance > Import data**. If the page offers **Restart import**, an earlier import isn't finished: [resume or cancel it](./resume-or-restart-an-import.md) first.
2. In **Import from**, select your old software and its version, then select **Continue...**. Check the version, because XenForo doesn't notice every wrong choice.
3. Enter the old database's details, and the paths of its folders if the form asks for them. For most software, gray text in an empty box shows what the setting is called in the old forum's configuration file.
4. Select **Continue...**. XenForo tests the connection. If something is wrong, a message says what, and you can correct it.

### Choose what to import

1. Under **Data to import**, everything is selected. Clear anything you don't want. You can't add it once the import has started. If something you keep depends on something you cleared, XenForo includes both.
2. Decide on **Retain content IDs**, which keeps the old forum's ID numbers. It's available only on an empty board, where it's selected by default. With it selected, the old forum's user with ID 1 is merged into your board's user with ID 1, which keeps its email address and password but takes the old username. Also with it selected, XenForo deletes **Main category** and **Main forum**, which it was installed with, when you finish setting up the import. [Keeping content IDs during an import](./content-ids.md) helps you decide.
3. Leave **Import log table name** as it is, unless you want another name for the [import log table](./import-log-table.md). The table must not exist yet, or must be an empty import log.
4. Select **Continue...**.
5. Set the options for each kind of data. Most importers ask whether to merge an imported member with a member of your board who has the same email address or username. See [Imported users, merging and passwords](./imported-users-and-passwords.md) before you choose. If the page says "No step configuration necessary.", there's nothing to set.
6. Select **Continue...**. The **Import data** page for your old software opens, with **Browser importer** and **CLI importer** (command line) tabs.

### Start the import

For a large forum, [run the import from the command line](./run-an-import-from-the-command-line.md) instead of following the steps below. An import that you start in the browser can't be moved to the command line later.

:::danger
You can't remove an import from your board afterward, or separate members it has merged. The only way back is to restore your backup, which also loses everything added to the board since you made it.
:::

1. On the **Browser importer** tab, select **Start import**.
2. Keep the browser window open, and stop the computer from going to sleep. The page moves through the steps by itself, and shows the current one and how far it has got, such as `Step 3 of 10: Users - [1,250] 42.10%`. The number in brackets is how many items have been copied.
3. When the **Finalize import** page opens, everything has been copied. [Finalize the import](./finalize-an-import.md) now. Until you do, some of the imported content may not show properly.

If the page stops or you close it by mistake, [resume the import](./resume-or-restart-an-import.md).

## Check that it worked

On the **Finalize import** page, **Import totals** lists how many of each kind of item were copied. Compare the numbers with the old forum. Check the forums and threads themselves after you finalize.

## Undo the change

[Restore the backup](../../installing/back-up-and-move/restore.md) you made before the import. The old forum isn't changed, so you can import it again.

## Related

- [An import stops or fails](./import-fails.md)
- [Import requirements](./import-requirements.md): the folders each importer asks for
