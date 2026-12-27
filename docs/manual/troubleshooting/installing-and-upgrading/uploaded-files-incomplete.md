---
title: The upgrader says files are incomplete
description: Upload XenForo's files again when some are missing, changed or from a different version, so the upgrade can run safely.
type: troubleshooting
covers:
  - troubleshooting:XF:upgrade-newer-files
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

You opened `<board-url>/install/`, where `<board-url>` is your [board's](../../concepts/board/index.md) address, to [upgrade XenForo](../../installing/upgrade/upgrade-in-browser.md). The upgrader compares the files on the server with the list that comes with that version, and shows one of these:

- "There are at least `<number>` file(s) that do not appear to have the expected contents."
- "One or more files appears to be missing."
- "An upgrade was found for a version of XenForo that is newer than the uploaded files. Please reupload all of the files for the new version and reload this page."

With the first two, **Begin upgrade** still works, but XenForo warns: "Only continue if you are sure all files have been uploaded properly."

## Before you start

You need access to the board's files on the server. Keep the [backup](../../installing/back-up-and-move/back-up.md) you made before the upgrade.

## Upload all the files again

The usual cause is an upload that was interrupted, or that skipped some files.

1. [Download the upgrade package](../../account/licenses/download.md) again for the version you're upgrading to, and unzip it.

   :::danger
   Uploading overwrites XenForo's files, including any you've edited. Choose to merge folders and overwrite files. If your upload tool replaces whole folders, you lose your members' uploads, your [add-ons](../../concepts/board/add-ons.md) and `config.php`.
   :::

2. Upload everything inside its `upload` folder to your board's folder, the one that contains `admin.php`.

3. Wait until every file has finished. If your upload tool lists failed transfers, retry them.

4. Reload `<board-url>/install/`.

The message should be gone, and **Begin upgrade** should name the version you expect.

## Use the newest version you uploaded

If you see "newer than the uploaded files" again, the folder holds files from two versions. This happens when you upload an older version over a newer one, or when an upload of a newer version stops partway.

1. Upload the files of the newer version, as in the previous section.

The message should be gone when you reload the page.

You can't return to an older version by uploading its files. To go back, [restore a backup](../../installing/back-up-and-move/restore.md) of both the database and the files.

## Check for files you changed

If you or a developer edited XenForo's own files, those files don't have the expected contents. The upgrader gives only the number of files. To see their names, use the [command line](../../installing/command-line/use-the-command-line.md):

1. In your board's folder on the server, run:

   ```bash
   php cmd.php xf:file-check --addon=XF
   ```

2. Compare the list with the edits you know about.

3. If there are others, upload the files again.

If you edited every file on the list on purpose, you can select **Begin upgrade**. Uploading the originals instead removes your edits.

## If none of these fixed it

Note the message, the number of files, and the version you're upgrading from and to, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [The installer doesn't find the upgrade](./installer-offers-fresh-install.md)
- [The file health check reports problems](./file-health-check-problems.md): the same check on a board that's running
