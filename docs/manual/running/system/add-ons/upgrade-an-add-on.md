---
title: Upgrade an add-on
description: Move an add-on to its developer's latest version by uploading it, or have XenForo download updates to official add-ons.
type: how-to
covers:
  - acp-task:XF:upgrade-an-add-on
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Upgrade an [add-on](../../../concepts/board/add-ons.md) when its developer releases a new version, for example to fix a problem or to support a newer XenForo. An upgrade replaces the add-on's files, then updates its data. It normally keeps its settings and content. You need to be an administrator with the **Manage add-ons** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

:::note[XenForo Cloud]
On XenForo Cloud, Media Gallery, Resource Manager and Enhanced Search are [upgraded for you](../../../xenforo-cloud/software-xenforo-cloud-updates.md). For any other add-on, [upload the new ZIP file](#upload-the-zip-file). It's [checked first](../../../xenforo-cloud/add-on-approval.md).
:::

## Before you start

- Back up your board: [on your own server](../../../installing/back-up-and-move/back-up.md), both the database and the files, or [on XenForo Cloud](../../../xenforo-cloud/backups/back-up-now.md). You can't go back to the old version without a backup.
- Read the developer's notes for the new version, and [check that it supports your version of XenForo](../../../concepts/board/add-ons.md#which-versions-of-xenforo-an-add-on-supports).
- If the add-on is disabled and you want it to stay off, be ready to [disable it](./enable-or-disable-an-add-on.md) again. Upgrading turns it on.

## Steps

Follow one section:

- [Upgrade official add-ons](#upgrade-official-add-ons): XenForo's own add-ons, on your own server
- [Upload the ZIP file](#upload-the-zip-file): XenForo Cloud, or your own server if it allows archive installs
- [Copy the files yourself](#copy-the-files-yourself): any self-hosted board

### Upgrade official add-ons

XenForo can download new versions of its [own add-ons](../../../official-add-ons/index.md) for you. This also needs the **Upgrade XenForo** admin permission, and [files that XenForo can change](./allow-add-on-archive-installs.md#steps) on the server. You don't need the `config.php` line on that page.

1. Open the dashboard, the first page of the [admin control panel](../admin-control-panel/index.md), and look for "The following updates to official add-ons are now available:". If it isn't there:
   - [Upgrade XenForo](../../../installing/upgrade/index.md) first if a new version is offered. Add-on updates appear only when XenForo is up to date.
   - Enable the add-on if it's disabled. Updates aren't offered for disabled add-ons.
   - [Check for upgrades](../../../installing/upgrade/check-for-upgrades.md) if the version came out very recently.
2. Select **Upgrade now**.
3. Under **Available add-on upgrades**, select the add-ons to upgrade. If there's a checkbox to accept the XenForo license agreement, read the agreement and select it.
4. Select **Download and upgrade...**, then carry on from step 3 of [Upload the ZIP file](#upload-the-zip-file).

### Upload the ZIP file

On your own server, this works only if it [allows add-on installs from archives](./allow-add-on-archive-installs.md).

1. Go to **Add-ons > Add-ons** and select **Install/upgrade from archive**.

2. Under **Add-on archive(s)**, choose the new version's ZIP file, then select **Upload**. XenForo lists the add-on with **Upgrade** beside it, and the old and new versions.

3. XenForo copies only the files that the new version changes. To replace every file, for example because some are damaged, select **Overwrite existing files for add-on rebuilds / upgrades**.

   :::danger
   The next step overwrites the add-on's files, including changes you've made to them, and updates its data. The only way back is to restore a backup.
   :::

4. Select **Confirm actions**.

5. Keep the page open until **Add-on batch result** appears. If the add-on shows **Error**, point to it or select it to see why.

### Copy the files yourself

1. Unzip the new version on your computer.

   :::danger
   Uploading overwrites the add-on's files, including changes you've made to them. If your upload tool asks, choose to merge folders and overwrite files. Never delete or replace whole folders such as `src`, which holds XenForo's own code and your board's settings.
   :::

2. Upload everything inside its `upload` folder to the folder XenForo is installed in, as you did to [install the add-on](./install-an-add-on.md#copy-the-files-yourself).

3. Go to **Add-ons > Add-ons** straight away. Until you finish the upgrade, the add-on's new code is running with its old data.

4. Under **Upgradeable add-ons**, find the add-on and select **Upgrade**.

5. Read any errors or warnings. You must fix errors before you can go on. If there are only warnings, select **I have reviewed the warnings and I still wish to proceed** to continue.

6. Select **Upgrade**, and keep the page open until the list of add-ons returns.

## Check that it worked

Go to **Add-ons > Add-ons**. The add-on is under **Installed add-ons** with the new version beside its name. Then open a page on your board that uses it.

If it says **Action pending**, the upgrade didn't finish. See [An add-on is stuck part-way](../../../troubleshooting/add-ons/add-on-stuck.md).

## Undo the change

XenForo doesn't let you install an older version over a newer one. To go back, [restore your backup](../../../installing/back-up-and-move/restore.md), both database and files. On XenForo Cloud, [ask support to restore it](../../../account/customer-area/contact-support.md). Anything posted since the backup is lost.

If you only need the add-on to stop causing problems, [disable it](./enable-or-disable-an-add-on.md) and ask its developer for a fix.

## Related

- [An add-on archive won't install](../../../troubleshooting/add-ons/archive-install-fails.md)
- [Outdated templates and phrases](../../../concepts/styles-and-languages/outdated-templates-and-phrases.md): what to do if you've edited the add-on's templates
- [Manage add-ons from the command line](../../../installing/command-line/manage-add-ons.md)
