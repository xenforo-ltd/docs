---
title: Upgrade XenForo from the command line
description: Upload the new files and run xf:upgrade.
type: how-to
covers:
  - acp-task:XF:upgrade-cli
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

After you put the files of a new XenForo version on your server, the `xf:upgrade` command updates the database from a terminal. It does the same work as the [upgrader in the browser](./upgrade-in-browser.md), but can't be cut short by a browser timeout. XenForo suggests it for a [significant upgrade](./index.md#before-you-upgrade), such as 2.2 to 2.3, of a board with at least 500,000 messages or 50,000 members. You need command line access to the server, usually over SSH.

## Before you start

- [Back up your board](../back-up-and-move/back-up.md), both the database and the files.
- Read [Before you upgrade](./index.md#before-you-upgrade).
- Read [Use the command line tools](../command-line/use-the-command-line.md) if you haven't run a XenForo command on this server before.
- If you're upgrading from XenForo 1 and there's no `src/config.php` file, start the [upgrade in your browser](./upgrade-in-browser.md#run-the-upgrade) to create it. You can switch to the command line once the **Begin upgrade** button appears.

## Steps

### Upload the new files

1. Follow [Upload the new files](./upgrade-in-browser.md#upload-the-new-files) in the browser guide. Skip this if a one-click upgrade already copied the files and suggested the command line.

Your board is offline until you finish the next part.

### Run the upgrade

1. On the server, open a terminal in the folder XenForo is installed in, which contains `cmd.php`.

2. Run the command:

   ```bash
   php cmd.php xf:upgrade
   ```

   It shows the version you have, as a number, and the version you're upgrading to, then asks a question. For example, from 2.3.14 to 2.3.15:

   ```text
   Current version: 2031470
   Upgrade target: 2031570 (2.3.15)
   Are you sure you want to continue with the upgrade? [y/n]
   ```

   If it asks "You are already running the latest version. Rebuild the master data?" the first time you run it, enter `n`: the new files aren't in place.

   :::danger
   The next step changes the database. The only way back is to restore a backup.
   :::

3. Enter `y`, and leave the terminal open while the command lists each step.

4. If the command asks whether to send anonymous usage statistics, enter `y` or `n`.

## Check that it worked

The command says "Upgrade completed successfully." Open your board to see that it's back, then follow [After an upgrade](./index.md#after-an-upgrade) for [add-ons](../../concepts/board/add-ons.md) and outdated [templates](../../concepts/styles-and-languages/outdated-templates-and-phrases.md).

If the command stops or reports that the upgrade failed, run it again and enter `y`: it carries on from the last step it finished. If it says "Upgrade completed but errors were found:", or fails again, see [The upgrade stopped partway](../../troubleshooting/installing-and-upgrading/upgrade-stopped.md).

## Undo the change

There's no command to go back to the earlier version. [Restore the backup](../back-up-and-move/restore.md) you made, both database and files. Anything posted since then is lost.

## Related

- [xf commands](../../reference/commands/xf.md): the options of `xf:upgrade`
- [Command line tools refuse to run](../../troubleshooting/errors/command-line-wrong-user.md)
- [Manage add-ons from the command line](../command-line/manage-add-ons.md)
