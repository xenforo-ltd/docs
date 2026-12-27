---
title: The installer doesn't find the upgrade
description: Fix files uploaded to the wrong folder, and put back files that the upload replaced, so that the upgrade can start.
type: troubleshooting
covers:
  - troubleshooting:XF:upgrade-shows-install
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

You uploaded the files for an [upgrade](../../installing/upgrade/upgrade-in-browser.md) and opened `<board-url>/install/`, where `<board-url>` is your [board's](../../concepts/board/index.md) address. Instead of **Upgrade system**, you see one of these:

- **No upgrade available**, with "You are already running the current version". From the command line, `xf:upgrade` asks "You are already running the latest version. Rebuild the master data?" Usually, the new files aren't in your board's folder.
- **Welcome**, with a **Begin installation** button. XenForo thinks this is a new board, because the upload removed files that identify it.

:::warning
Don't select **Begin installation**. The installer is for new boards, and can delete all the data of the one you have.
:::

## Before you start

You need access to the board's files on the server, and the [backup](../../installing/back-up-and-move/back-up.md) you made before the upgrade.

## Upload the files to the right folder

This is the cause if you see **No upgrade available**. The version on that page is the version of the files on the server. If it's the one you wanted, the upgrade is already done. Otherwise:

1. On the server, open the folder your board runs from. It contains `admin.php` and `src`.

2. Look for a folder named `upload` in it. If it's there, you uploaded the folder itself rather than what's inside it.

3. On your computer, check that the ZIP file you downloaded is for the new version, then open the `upload` folder inside it.

   :::danger
   Uploading overwrites XenForo's files, including any you've edited. If your upload tool replaces whole folders, you lose your members' uploads, your [add-ons](../../concepts/board/add-ons.md) and `config.php`.
   :::

4. Upload everything in that folder to your board's folder. Choose to merge folders and overwrite files.

5. Delete the misplaced `upload` folder from the server, if there was one. It holds a second copy of the installer that anyone could open.

6. Reload `<board-url>/install/`.

The **Upgrade system** page should open and name the new version. If it lists a file problem, see [The upgrader says files are incomplete](./uploaded-files-incomplete.md).

## Put back config.php and the lock file

This is the cause if you see **Begin installation**. XenForo looks for two files to tell that a board is installed: `src/config.php` and `internal_data/install-lock.php`. An upload tool that replaces folders, instead of merging them, deletes both. Do this straight away, because without the lock file anyone can run the installer.

1. Check that you opened the address of your existing board, not of a new folder.
2. On the server, open the `src` folder. If `config.php` is missing, copy it from your backup.
3. Open the `internal_data` folder. If `config.php` sets `internalDataPath`, open that folder instead.
4. If `install-lock.php` is missing, copy it from your backup, or create an empty file with that name.
5. Open `<board-url>/install/` again.

You should see the **Upgrade system** page, or a page asking you to log in first.

## Restore other replaced files

If either file was missing, others probably are too. Check these before you upgrade:

1. Copy the contents of `data` and `internal_data` from your backup. They hold avatars, attachments and other uploads.
2. In `src/addons`, copy back the folder of each add-on that's missing. Leave the `XF` folder as it is: it belongs to XenForo, and the new version has just replaced it.
3. Copy back any files of your own from other folders, such as a logo in `styles`.

Then [run the upgrade](../../installing/upgrade/upgrade-in-browser.md). Afterward, open a few [threads](../../concepts/content/threads-and-posts.md) with attachments: the files and the members' avatars should appear.

## If none of these fixed it

Note which page you see, the version on it, and which of the two files exist, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [The installer can't find config.php](./config-not-found.md): if you have no backup of the file
- [Download XenForo and add-ons](../../account/licenses/download.md): the upgrade package leaves out `data` and `internal_data`
- [Restore your board from a backup](../../installing/back-up-and-move/restore.md)
