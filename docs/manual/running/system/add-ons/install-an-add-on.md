---
title: Install an add-on
description: Install an add-on by uploading its files to the server, or by uploading its ZIP file in the admin control panel.
type: how-to
covers:
  - acp-task:XF:install-an-add-on
  - acp-task:XF:install-an-add-on-from-an-archive
  - acp-navigation:XF:listAddOns
  - route:XF:admin:add-ons
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

Install an [add-on](../../../concepts/board/add-ons.md) to add features to your board. You get a ZIP file from its developer, then either upload it in the [admin control panel](../admin-control-panel/index.md) or copy its files to your server yourself. You need to be an administrator with the **Manage add-ons** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

:::note[XenForo Cloud]
On XenForo Cloud, you can only upload the ZIP file, and it's checked first. Follow [Install an add-on on XenForo Cloud](./install-on-xenforo-cloud.md) instead.
:::

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md), both the database and the files.
- Download the add-on's ZIP file, and [check that it supports your version of XenForo](../../../concepts/board/add-ons.md#which-versions-of-xenforo-an-add-on-supports). Your version is at the bottom of every page in the admin control panel.
- Read any instructions that come with the add-on.
- Choose a way to install it. Uploading the ZIP file takes fewer steps, but it's off until someone [allows add-on installs from archives](./allow-add-on-archive-installs.md) on the server. Copying the files works on any server, and needs an FTP client or your host's file manager.

For an add-on made by XenForo, see [Install official add-ons](./install-official-add-ons.md): you may not need a ZIP file.

## Steps

### Upload the ZIP file

1. Go to **Add-ons > Add-ons** and select **Install/upgrade from archive**. If you see a message instead of an upload form, it says what the server still needs.
2. Under **Add-on archive(s)**, choose the ZIP file. You can choose several to install them together.
3. Select **Upload**. XenForo lists each add-on with its version and what it will do: **Install**, or **Upgrade** or **Rebuild** if you already have it. If it says **Upgrade**, read [Upgrade an add-on](./upgrade-an-add-on.md) before you go on.
4. Select **Confirm actions**.
5. Keep the page open until **Add-on batch result** appears. If an add-on shows **Error**, point to it or select it to see why.

### Copy the files yourself

1. Unzip the file on your computer and open the `upload` folder inside it.

2. On the server, open the folder XenForo is installed in. It contains `admin.php` and a folder named `src`.

   :::danger
   If your upload tool asks, choose to merge folders. Never delete or replace whole folders: `src` holds XenForo's own code, your other add-ons and your board's settings.
   :::

3. Upload everything inside `upload` to that folder, but not the `upload` folder itself. Wait until every file has finished.

4. In the admin control panel, go to **Add-ons > Add-ons**. Under **Installable add-ons**, find the add-on and select **Install**.

5. Read the **Confirm action** window:
   - **Errors** must be fixed before you can go on. For example, files may be missing, or the add-on may need a newer version of PHP.
   - **Warnings** don't stop you. To go on anyway, select **I have reviewed the warnings and I still wish to proceed**.

6. Select **Install**, and keep the page open until the list of add-ons returns.

## Check that it worked

Go to **Add-ons > Add-ons**. The add-on is under **Installed add-ons**, with its version beside its name. It's already turned on. To set it up, [find its options](./find-an-add-ons-options.md).

If it says **Action pending**, the installation didn't finish. See [An add-on is stuck part-way](../../../troubleshooting/add-ons/add-on-stuck.md).

## Undo the change

[Uninstall the add-on](./uninstall-an-add-on.md). This normally deletes any data it has stored since you installed it. To turn it off and keep its data, [disable it](./enable-or-disable-an-add-on.md).

## Related

- [An add-on archive won't install](../../../troubleshooting/add-ons/archive-install-fails.md)
- [An add-on has broken the board](../../../troubleshooting/add-ons/add-on-broke-the-board.md)
- [Upgrade an add-on](./upgrade-an-add-on.md)
- [Manage add-ons from the command line](../../../installing/command-line/manage-add-ons.md)
