---
title: Upgrade XenForo in your browser
description: Upload a new version's files to your server, then update the database with the upgrader in your browser.
type: how-to
covers:
  - acp-task:XF:upgrade-browser
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

You can upgrade XenForo by uploading the files of the new version to your server, then opening the upgrader, a set of pages that updates the database. Use this when a [one-click upgrade](./upgrade-with-one-click.md) isn't possible, or to upgrade from XenForo 1. You need an [administrator](../../concepts/groups-and-permissions/administrators.md) account on the board (no particular permission) and access to the server's files.

## Before you start

- [Back up your board](../back-up-and-move/back-up.md), both the database and the files.
- Read [Before you upgrade](./index.md#before-you-upgrade), especially if you're moving to a version such as 2.3 from 2.2.
- Have a way to upload files: an FTP client, or the file manager in your host's control panel. Your host can give you the login details.
- Choose a quiet time. Visitors can't use the board from the upload until the upgrade is complete.

## Steps

### Upload the new files

1. [Download XenForo](../../account/licenses/download.md) from the [customer area](../../account/customer-area/index.md). Select **Download the upgrade package only**, which leaves out files that would overwrite your own.

2. Unzip the download on your computer and open the `upload` folder inside it.

3. On the server, open the folder XenForo is installed in. It contains `admin.php` and a folder named `src` (`library` in XenForo 1).

   :::danger
   Uploading overwrites XenForo's files, including any you've edited. If your upload tool asks, choose to merge folders and overwrite files. Never delete or replace whole folders: `data` and `internal_data` hold your members' uploads, and `src` holds your [add-ons](../../concepts/board/add-ons.md) and [`config.php`](../config/index.md), the file with your database settings.
   :::

4. Upload everything inside `upload` to that folder. Don't upload the `upload` folder itself. Wait until every file has finished.

Your board now says "The site is currently being upgraded. Please check back later." until you run the upgrade.

### Run the upgrade

1. Open `<board-url>/install/`, where `<board-url>` is your board's address.

2. If you're asked to, log in with your administrator account.

3. Read the **Upgrade system** page:
   - If files are missing or don't have the expected contents, upload the new files again and refresh the page. See [The upgrader says files are incomplete](../../troubleshooting/installing-and-upgrading/uploaded-files-incomplete.md).
   - If your server can't run this version, there's no button to continue. Compare it with the [server requirements](../install/server-requirements.md).
   - If it found a XenForo 1.x configuration file, select **Migrate config** and follow the instructions, then select **Continue**.

   :::danger
   The next step changes the database. The only way back is to restore a backup.
   :::

4. Select **Begin upgrade**.

5. Keep the page open. It moves through the steps by itself.

6. If the **Setup options** page opens, choose whether to send XenForo anonymous statistics about your server and board, then select **Setup options**.

If the upgrade stops, open `<board-url>/install/` again to carry on. See [The upgrade stopped partway](../../troubleshooting/installing-and-upgrading/upgrade-stopped.md).

## Check that it worked

The **Upgrade complete** page says "Your upgrade to `<version>` has completed successfully!" Open your board to see that it's back, then follow [After an upgrade](./index.md#after-an-upgrade) for add-ons and outdated [templates](../../concepts/styles-and-languages/outdated-templates-and-phrases.md).

If you see **No upgrade available** instead, or the installer for a new board, the files probably went to the wrong place. See [The installer doesn't find the upgrade](../../troubleshooting/installing-and-upgrading/installer-offers-fresh-install.md).

## Undo the change

Uploading the old files again doesn't undo an upgrade, because the database has changed. [Restore the backup](../back-up-and-move/restore.md) you made, both database and files. Anything posted since then is lost.

## Related

- [Upgrade XenForo from the command line](./upgrade-from-command-line.md): avoids browser timeouts on a large board
- [The site says it's being upgraded](../../troubleshooting/installing-and-upgrading/site-being-upgraded.md)
- [Clean up unused files](./clean-up-unused-files.md)
