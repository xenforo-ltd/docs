---
title: Uninstall an add-on
description: Uninstall an add-on, remove its data, and delete its files.
type: how-to
covers:
  - acp-task:XF:uninstall-an-add-on
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

Uninstalling an [add-on](../../../concepts/board/add-ons.md), a package that extends XenForo, removes it from your board together with the data it created. Uninstalling XenForo Media Gallery, for example, deletes every album and media item in it. Do this only when you're sure you don't need the add-on or its data. Otherwise, [disable it](./enable-or-disable-an-add-on.md), which keeps everything. You need to be an [administrator](../../../concepts/groups-and-permissions/administrators.md) with the **Manage add-ons** admin permission.

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md). On XenForo Cloud, [start a backup](../../../xenforo-cloud/backups/back-up-now.md) and wait until it's complete.
- Leave the add-on's files on the server until you've uninstalled it. The add-on's own code removes its data. If the files are already gone, XenForo can still uninstall it, but that data stays in your database.
- Uninstalling an add-on listed under **Legacy add-ons** leaves its changes to the database in place.
- Check whether any of your other add-ons need this one: their documentation should say. XenForo doesn't warn you.

## Steps

### Uninstall the add-on

1. In the [admin control panel](../admin-control-panel/index.md), go to **Add-ons > Add-ons**.

2. Select the gear icon beside the add-on, then select **Uninstall**. XenForo asks you to confirm.

   :::danger
   Uninstalling an add-on permanently deletes its data, including what members created with it, and its settings. This can't be undone.
   :::

3. Select **Uninstall**. Keep the page open until XenForo returns to the list of add-ons.

If you can't uninstall the add-on:

- **There's no Uninstall entry in the menu.** You've uploaded files for a newer version. [Upgrade the add-on](./upgrade-an-add-on.md), then uninstall it.
- **You see "This add-on cannot be uninstalled. This is likely because required files are missing."** The files on the server don't match the installed version. Upload the files for that version, then try again.

### Delete its files

Uninstalling leaves the add-on's files on the server. They do nothing while the add-on isn't installed, and you can leave them there if you might install it again.

1. Under **Installable add-ons**, find the add-on, then select **Delete files** beside it.
2. To see what will be deleted, select **View files to be deleted**. XenForo keeps any file that another add-on may use, and lists it separately.
3. Select **Delete files**.

On a self-hosted board, there's no **Delete files** button if XenForo can't write to the `src/addons` folder, or if the add-on has no `hashes.json` file, which lists its files. If the button isn't there, or XenForo says that it's unable to delete the files, delete them on the server yourself. Most are in the add-on's own folder inside `src/addons`.

On XenForo Cloud, you can't delete the files of XenForo Media Gallery, XenForo Resource Manager or XenForo Enhanced Search. They stay under **Installable add-ons**.

## Check that it worked

The add-on is no longer under **Installed add-ons**. If you deleted its files, it isn't in the list at all.

If an **Action pending** label stays beside it, see [An add-on is stuck part-way](../../../troubleshooting/add-ons/add-on-stuck.md).

## Undo the change

You can [install the add-on again](./install-an-add-on.md), but it starts empty. The only way to get its data back is to [restore your backup](../../../installing/back-up-and-move/restore.md), which also loses everything posted on the board since. On XenForo Cloud, [contact support](../../../account/customer-area/contact-support.md) to ask for a restore.

## Related

- [Install and manage add-ons](./index.md)
- [Manage add-ons from the command line](../../../installing/command-line/manage-add-ons.md)
- [Clean up unused files](../../../installing/upgrade/clean-up-unused-files.md): find files left behind by old versions
