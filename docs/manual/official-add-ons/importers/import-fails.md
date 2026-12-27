---
title: An import stops or fails
description: Fix an import that can't connect to the old forum, stops partway or leaves out files.
type: troubleshooting
covers:
  - troubleshooting:XFI:import-fails
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

An [import from other forum software](./index.md) can go wrong in several ways: your software isn't listed, XenForo refuses the settings you enter, the import stops partway, or it finishes with files missing. The error message usually says which. An administrator with the **Import data** [admin permission](../../concepts/groups-and-permissions/administrators.md) can work through these causes.

:::note[XenForo Cloud]
XenForo can do the import for you. See [Move your board to XenForo Cloud](../../xenforo-cloud/subscription/move-a-board-to-cloud.md).
:::

## Before you start

- Some fixes mean starting again from the [backup](../../installing/back-up-and-move/back-up.md) you made before the import.
- You need the old forum's database details, and access to the files on your board's server.
- To read the server error log, you also need the **View logs** admin permission.

## Install the importers

If your forum software isn't under **Import from**, or the page says "No importers are currently available.", the XenForo Importers [add-on](../../concepts/board/add-ons.md) is missing or disabled. An administrator with the **Manage add-ons** permission can go to **Add-ons > Add-ons** and enable it, or install it as described in [Prepare for an import](./prepare-for-an-import.md). If only your version is missing, check [which versions are supported](./sources/index.md).

Once the add-on works, **Import from** lists your old software under **Import target: XenForo**.

## Correct the settings

These messages appear after you select **Continue...** on the settings pages. Correct the field and select **Continue...** again. When the setting is right, XenForo moves on to the next page. Nothing has been imported yet.

| Message | What to check |
| --- | --- |
| "The source database connection details are not correct: …" | The server name, port, username and password. The end of the message is the database's own error. If the old database is on another server, that server must accept connections from this one. |
| "The table prefix or database name is not correct." | The database name, and the table prefix in the old forum's configuration file. You may also have chosen the wrong software. |
| "The specified table prefix is not correct, but the following prefixes were found in the database…" | Enter one of the prefixes it lists. |
| "You may only import from XenForo …" | The old board's version isn't one the importer you chose accepts. Choose the importer for its version. |
| "The directory '…' could not be found or is not readable." | Enter the full path of a folder on your board's server, not a web address. The system user that runs PHP must be able to read it. |
| "The directory … does not contain the expected contents." | The folder exists, but it's the wrong one. Often it's one level too high or too low. |
| "The required PHP extension … could not be found." | Ask your host to install the extension. The Discourse importer needs three. |
| "Please complete all required fields." | A field is empty, or another message on the same page explains it. |
| "The log table is valid but it must not contain content." or "The specified table already exists." | Enter a different **Import log table name**. The name is already used, for example by an earlier import. See [The import log table](./import-log-table.md). |

## Continue an import that was interrupted

In the browser, an import runs only while its page is open. If the page was closed, your computer went to sleep or the connection dropped, nothing is lost.

1. Go to **Tools > Data maintenance > Import data**.
2. Select **Restart import**. Despite its name, this carries on from where the import stopped.

The step number or percentage should start to rise. If the import keeps stopping, [run the next attempt from the command line](./run-an-import-from-the-command-line.md), which doesn't depend on a browser.

## Continue it the way you started it

"This import has been started through another method." means that you started the import in the browser and tried to continue it from the command line, or the other way round. Go back to the first method. To switch, you have to [cancel and start again](./resume-or-restart-an-import.md).

The command line has two similar messages:

- "No valid import session could be found." You haven't set up an import yet, or it was canceled or completed. [Configure one](./run-an-import.md) in the admin control panel first.
- "The import session has already been completed." All the data is in. [Finalize the import](./finalize-an-import.md).

## Find the error that stopped it

If an error page appears, or the import stops at the same place every time, one item or the server is the cause.

1. Go to **Logs > Errors > Server error log** and open the latest entry. [Review the server error log](../../running/system/logs-and-maintenance/review-server-error-log.md) explains what it shows. On the command line, the error is also printed in the terminal.
2. Fix the cause:
   - If XenForo can't connect to the old database, make it available again with the same details. You can't edit the details of an import that has started.
   - If the message contains "Allowed memory size", see [PHP runs out of memory](../../troubleshooting/errors/out-of-memory.md).
   - If it's about an item in the old forum, correct that item there, or in the copy of the database you're importing from.
3. Continue the import with the method you were using.

The step number or percentage should rise past the point where it stopped.

If you can't fix it, restore your backup before you try again with other settings, so that the first attempt's content isn't mixed with the second.

:::danger
Restoring the backup loses everything added to the board since you made it.
:::

To start over, [restore your backup](../../installing/back-up-and-move/restore.md), then [configure and run the import](./run-an-import.md) again.

## Look for files that were skipped

An importer leaves out an attachment or avatar it can't find or read, without an error message. If **Import totals** shows far fewer attachments than the old forum had:

1. Check that the folder you entered holds all the files, including its subfolders, and that the system user that runs PHP can read them.

   :::danger
   Restoring the backup loses everything added to the board since you made it.
   :::

2. [Restore your backup](../../installing/back-up-and-move/restore.md).

3. Run the import again with the corrected folder, and compare the totals.

## If none of these fixed it

Note the software and version you're importing from, the step it stops at, the exact message, and the server error log entry. Remove any passwords. Then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Import requirements](./import-requirements.md)
- [Resume, cancel or restart an import](./resume-or-restart-an-import.md)
- [Imported users, merging and passwords](./imported-users-and-passwords.md): when members can't log in after an import
