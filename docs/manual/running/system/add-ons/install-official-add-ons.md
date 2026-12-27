---
title: Install official add-ons
description: Download official XenForo add-ons licensed to you without uploading files.
type: how-to
covers:
  - acp-task:XF:install-official-addons-one-click
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

XenForo can download and install its own [add-ons](../../../official-add-ons/index.md), such as Media Gallery, so you don't have to upload any files. Use this after you [buy an add-on](../../../account/licenses/buy-add-ons-and-extras.md) for your [license](../../../account/licenses/index.md). You need to be an administrator with both the **Manage add-ons** and **Upgrade XenForo** [admin permissions](../../../concepts/groups-and-permissions/administrators.md).

:::note[XenForo Cloud]
On XenForo Cloud, you don't need to download Media Gallery, Resource Manager or Enhanced Search. If one isn't installed, look for it under **Installable add-ons** at **Add-ons > Add-ons** and select **Install**. To install any other add-on, [upload its ZIP file](./install-on-xenforo-cloud.md).
:::

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md), both the database and the files.
- Check that XenForo's files on your server can be changed by the web server. [Allow add-on installs from archives](./allow-add-on-archive-installs.md#steps) lists what it needs. You can skip the `config.php` line there: official add-ons don't need it.

## Steps

1. If you've only just bought the add-on, [check for upgrades](../../../installing/upgrade/check-for-upgrades.md), so that XenForo finds out about it.
2. In the [admin control panel](../admin-control-panel/index.md), go to **Add-ons > Add-ons**. Look for the message "The following official add-ons are now available to install:" and select **Install now** below it.
3. Under **Installable add-ons**, select the add-ons you want.
4. If there's a checkbox to accept the XenForo license agreement, read the agreement and select it.
5. Select **Download and install...**. XenForo lists each add-on with its version and **Install** beside it.
6. Select **Confirm actions**, and keep the page open until **Add-on batch result** appears.

### If you don't see the message

- **The add-on's files are already on the server.** Look under **Installable add-ons** at **Add-ons > Add-ons**, and select **Install** beside it.
- **There's a problem with your license.** A message in the admin control panel says what it is. See [The upgrade check fails](../../../troubleshooting/installing-and-upgrading/upgrade-check-fails.md).
- **You don't have the Upgrade XenForo permission.** Ask another administrator to install the add-on.

If **Install now** leads to an error about your server or [one-click upgrades](../../../installing/upgrade/upgrade-with-one-click.md) (upgrades run from the admin control panel), you can still [download the add-on](../../../account/licenses/download.md) from xenforo.com and [install it yourself](./install-an-add-on.md).

## Check that it worked

**Add-on batch result** says "All add-ons in this batch installed/upgraded successfully." Select **View all add-ons**: the add-on is under **Installed add-ons**, and it's already turned on.

If an add-on shows **Error**, point to it or select it to see why.

## Undo the change

[Uninstall the add-on](./uninstall-an-add-on.md). This also deletes what it has stored, such as everything in the Media Gallery. To turn it off and keep its content, [disable it](./enable-or-disable-an-add-on.md).

## Related

- [Find an add-on's options](./find-an-add-ons-options.md)
- [Upgrade an add-on](./upgrade-an-add-on.md): including official ones
