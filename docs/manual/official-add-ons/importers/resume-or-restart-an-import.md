---
title: Resume, cancel or restart an import
description: Continue an interrupted import or abandon it and start again.
type: how-to
covers:
  - acp-task:XFI:resume-or-restart
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

If an [import](./index.md) of another forum stops before it's finished, because you closed the browser or lost the connection to the server, you can continue it. XenForo remembers the settings and how far it got. If the settings were wrong, you can cancel the import and start again. You need to be an administrator with the **Import data** [admin permission](../../concepts/groups-and-permissions/administrators.md).

While an import is pending, XenForo doesn't send [activity summary emails](../../running/communication-and-seo/communication/set-up-the-activity-summary-email.md). They start again when you complete or cancel it.

## Before you start

- To start again after some data was copied, you need the [backup](../../installing/back-up-and-move/back-up.md) you made before the import.
- If an error stopped the import, fix the cause first, or it stops at the same place again. See [An import stops or fails](./import-fails.md).
- Keep the old forum's database and folders where they were. The import still uses the details you entered.
- Continue the way you started. An import that began in the browser can't continue on the command line, or the other way around. If you try, you see "This import has been started through another method."

## Steps

### Resume in the browser

1. In the [admin control panel](../../running/system/admin-control-panel/index.md), go to **Tools > Data maintenance > Import data**. The page says that a pending import has been found.
2. Select **Restart import**. Despite its name, the button continues from where the import stopped. Members, threads and posts that were already copied aren't copied again.
3. Keep the window open until the **Finalize import** page appears.

If **Finalize import** or **Import complete!** opens instead of the pending import, all the data has been copied. [Finalize the import](./finalize-an-import.md).

### Resume on the command line

1. Check that the earlier command isn't still running on the server, for example after a lost connection. Two at once may import the same content twice.

2. In your board's folder on the server, run the command again:

   ```bash
   php cmd.php xf:import
   ```

   If you used options such as `--processes`, you can add them again or change them.

### Cancel and start again

Canceling makes XenForo forget the import, so you can't resume it afterward. Everything it has already copied stays on your board. If you then import the same forum again without restoring the backup, you get its forums and threads twice.

1. If the import is still running, stop it: close its browser window, or press Ctrl+C on the command line.

2. Go to **Tools > Data maintenance > Import data**.

   :::danger
   You can't bring back a canceled import, and canceling doesn't remove what it has already copied.
   :::

3. Under "Alternatively, you may cancel this import to start a new one.", select **Confirm action**, then select **Cancel import**. The list of importers returns.

   :::danger
   Restoring the backup loses everything added to the board since you made it.
   :::

4. If any data had been copied, [restore your backup](../../installing/back-up-and-move/restore.md). If you hadn't started the import yet, you don't need to, but if you had chosen **Retain content IDs**, **Main category** and **Main forum** are already deleted.

5. [Configure and run the import](./run-an-import.md) again.

## Check that it worked

- **After you resume**, the step number and the percentage continue from about where they stopped.
- **After you cancel**, **Import data** shows the **Import from** list instead of the pending import.

## Undo the change

A canceled import can't be resumed. To import the forum after all, [configure and run it](./run-an-import.md) again. To remove what a resumed import copied, [restore the backup](../../installing/back-up-and-move/restore.md) you made before it.

## Related

- [Run an import from the command line](./run-an-import-from-the-command-line.md)
- [The import log table](./import-log-table.md): canceling leaves the table in your database
