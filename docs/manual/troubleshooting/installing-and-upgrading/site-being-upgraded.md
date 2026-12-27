---
title: The site says it's being upgraded
description: Reopen a board that stays closed because its files and database are from different XenForo versions.
type: troubleshooting
covers:
  - troubleshooting:XF:stuck-upgrading
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

:::note[XenForo Cloud]
This page is for self-hosted boards. XenForo upgrades XenForo Cloud boards for you, so if your Cloud board keeps showing this message, [contact XenForo support](../../account/customer-area/contact-support.md).
:::

Every page of the [board](../../concepts/board/index.md) says "The site is currently being upgraded. Please check back later." Administrators see it too, including in the [admin control panel](../../running/system/admin-control-panel/index.md).

XenForo shows this when its files on the server are a different version from its database. That's normal while an [upgrade](../../installing/upgrade/index.md) is running, and the board reopens by itself at the end. If you're a visitor, try again later. If you run the board and nobody is upgrading it, work through these causes.

## Before you start

You need an [administrator](../../concepts/groups-and-permissions/administrators.md) account, and access to the server's files for some fixes. [Back up the database and files](../../installing/back-up-and-move/back-up.md) unless you did so before the upgrade.

## Run or finish the upgrade

The usual cause is that someone uploaded a new version's files, and the upgrade hasn't run or didn't finish.

1. Open `<board-url>/install/`, where `<board-url>` is your board's address, and log in if you're asked to.

2. Read the page that opens:
   - **Upgrade system** names the version it will upgrade to. If that's older than the version you had, stop, and follow the next section.
   - **No upgrade available** means the versions match. If you restored a backup, go to [Clear the cache after a restore](#clear-the-cache-after-a-restore). Otherwise, go to [Look for a stuck add-on](#look-for-a-stuck-add-on).
   - If there's a **Migrate config** button, XenForo has found a XenForo 1 configuration file and no `src/config.php`. If you're not upgrading from XenForo 1, see [The installer can't find config.php](./config-not-found.md) instead.

   :::danger
   The next step changes the database. The only way back is to restore a backup.
   :::

3. Select **Begin upgrade**, and keep the page open until it says **Upgrade complete**.

Open the board: it should load. If the upgrade fails, see [The upgrade stopped partway](./upgrade-stopped.md).

## Upload files that match the database

If someone uploaded an older version, or restored old files without the old database, the files are older than the database. An upgrade can't fix this, because XenForo doesn't go back to earlier versions.

1. Find the database's version. If you don't remember the last upgrade, run this in your board's folder on the server, and enter `n` when it asks a question:

   ```bash
   php cmd.php xf:upgrade
   ```

   "Current version" is the database's version, written as a number: `2031570` is 2.3.15. "Upgrade target" is the version of the files.

2. [Download](../../account/licenses/download.md) the upgrade package for the database's version, or a later one.

   :::danger
   Uploading overwrites XenForo's files, including any you've edited. If your upload tool replaces whole folders, you lose your members' uploads, your add-ons and `config.php`.
   :::

3. Upload the files as described in [Upgrade XenForo in your browser](../../installing/upgrade/upgrade-in-browser.md), merging folders rather than replacing them.

4. Open the board. If it still shows the message, run the upgrade as in the previous section.

If you already selected **Begin upgrade** with the older files, open `<board-url>/install/` once the newer files are in place. If it says **No upgrade available**, select **Rebuild master data** to replace what the older version left behind.

To return to the older version instead, [restore a backup](../../installing/back-up-and-move/restore.md) of both the database and the files.

## Clear the cache after a restore

A [cache](../../concepts/system/caching.md) such as Redis or Memcached can hold the version number from before you restored a backup.

1. If `src/config.php` sets up a cache, clear it with that service's own tools.

Open the board: it should load.

## Look for a stuck add-on

XenForo shows the same message, as plain text on an empty page, when a page has an error while an [add-on](../../concepts/board/add-ons.md) is part-way through being installed, upgraded or uninstalled.

1. Follow [An add-on is stuck part-way](../add-ons/add-on-stuck.md).

## If none of these fixed it

Note your XenForo version, what `<board-url>/install/` shows and what changed before the message appeared, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Add-on and upgrade settings in config.php](../../installing/config/add-ons-and-upgrades.md): the version check behind this message, and why to leave it on
- [Visitors see that the board is closed](../access/board-closed.md): a different message, which an administrator turns on
