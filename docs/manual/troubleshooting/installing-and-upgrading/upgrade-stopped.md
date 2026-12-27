---
title: The upgrade stopped partway
description: Carry on with an upgrade that timed out, failed or was closed, and find out what each failure message means.
type: troubleshooting
covers:
  - troubleshooting:XF:upgrade-incomplete
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

A XenForo [upgrade](../../installing/upgrade/index.md) ended before **Upgrade complete** appeared: the page timed out, showed an error or was closed, or the `xf:upgrade` command stopped. Visitors can't use your [board](../../concepts/board/index.md) until the upgrade finishes. You can usually carry on, because XenForo records each step it completes.

## Before you start

- You need an [administrator](../../concepts/groups-and-permissions/administrators.md) account. Some fixes also need access to the server.
- Keep the [backup](../../installing/back-up-and-move/back-up.md) you made before the upgrade. Don't replace it with a copy of the unfinished board.
- If you see an error, copy all of it. XenForo doesn't record errors in its server error log while an upgrade is unfinished.

## Carry on from the last step

Try this first.

1. Open `<board-url>/install/`, where `<board-url>` is your board's address.
2. Log in with your administrator account, if you're asked to.
3. Select **Begin upgrade**, and keep the page open.

The upgrade continues after the last step it finished. When it's done, you see "Your upgrade to `<version>` has completed successfully!"

## Run the upgrade from the command line

If the page keeps timing out, as it can on a large board, use the [command line](../../installing/command-line/use-the-command-line.md). It has no browser timeout, and carries on from the same place.

1. In your board's folder on the server, run:

   ```bash
   php cmd.php xf:upgrade
   ```

2. When the command asks whether you want to continue with the upgrade, enter `y`. If only the last stage is left, the question is "You are already running the latest version. Rebuild the master data?" Enter `y` to that too.

When it works, the command says "Upgrade completed successfully." or "Rebuild completed successfully."

## Retry the rebuild

After changing the database, the upgrade rebuilds [templates](../../concepts/styles-and-languages/templates.md), [phrases](../../concepts/styles-and-languages/phrases.md) and other stored data. This is the stage that failed if you see "The upgrade rebuild processes did not complete successfully."

1. Select **Retry now**.

When it works, the **Upgrade complete** page appears.
If the message returns, run the upgrade from the command line.

## Check the version of the files

If you see "Uh oh! The upgrade did not complete successfully." or "Upgrade failed to complete!" each time you try, the files on the server may be older than the database.

1. Follow [Upload files that match the database](./site-being-upgraded.md#upload-files-that-match-the-database).

## Replace files after a one-click upgrade

A [one-click upgrade](../../installing/upgrade/upgrade-with-one-click.md) copies the new files first. If it says "One or more files failed to copy.", or you closed the page while it said "Verifying and copying files", you may have a mixture of old and new files. "Not all files are writable." appears before anything is copied, but the fix is the same.

1. [Upgrade in your browser](../../installing/upgrade/upgrade-in-browser.md), starting with uploading all the new version's files.

## Remove a conflicting add-on

"The following elements of the database are incorrect:", or "Upgrade completed but errors were found:" from the command, comes with a list such as "Column xf_user.example missing." XenForo says that an [add-on](../../concepts/board/add-ons.md) conflict is the likely cause. The board opens again, but anything that needs the missing data shows an error.

1. Copy the list.

2. [Close the board](../../running/system/logs-and-maintenance/close-the-board.md), so that nobody posts something you'd lose.

3. Work out which add-on is involved. If you don't know, [ask for help](../../get-started/get-help.md) before you go on.

   :::danger
   Restoring a backup replaces the board's database. Anything posted since the backup was made is lost.
   :::

4. [Restore the backup](../../installing/back-up-and-move/restore.md) from before the upgrade.

   :::danger
   Uninstalling an add-on can permanently delete its content and settings. Keep the backup, which still has them.
   :::

5. On the restored board, [uninstall the add-on](../../running/system/add-ons/uninstall-an-add-on.md).

6. [Upgrade again](../../installing/upgrade/upgrade-in-browser.md), starting with uploading the new version's files.

The upgrade should finish without the list.

## If none of these fixed it

Collect the full error from the page or terminal, the version you upgraded from and to, and how you ran the upgrade. Then see [Get help with XenForo](../../get-started/get-help.md). If you need the board back at once, [restore the backup](../../installing/back-up-and-move/restore.md).

## Related

- [The upgrader says files are incomplete](./uploaded-files-incomplete.md)
- [The site says it's being upgraded](./site-being-upgraded.md)
- [PHP runs out of memory](../errors/out-of-memory.md)
- [Pages look broken after an upgrade](./pages-broken-after-upgrade.md)
