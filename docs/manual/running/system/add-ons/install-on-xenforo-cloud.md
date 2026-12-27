---
title: Install an add-on on XenForo Cloud
description: Upload the add-on's archive in the admin control panel, where it is checked for XenForo Cloud compatibility before it can be installed.
type: how-to
covers:
  - acp-task:XF:cloud-install-add-on
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

On XenForo Cloud, XenForo's hosted service, you install an [add-on](../../../concepts/board/add-ons.md) by uploading its ZIP file in the [admin control panel](../admin-control-panel/index.md). XenForo Cloud checks the file first, and [some add-ons need XenForo's approval](../../../xenforo-cloud/add-on-approval.md) before you can install them. You need to be an administrator with the **Manage add-ons** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

You don't upload XenForo Media Gallery, XenForo Resource Manager or XenForo Enhanced Search. XenForo Cloud [keeps them up to date for you](../../../xenforo-cloud/software-xenforo-cloud-updates.md). If one isn't installed, go to **Add-ons > Add-ons**, find it under **Installable add-ons** and select **Install**.

## Before you start

- [Back up now](../../../xenforo-cloud/backups/back-up-now.md), so that you have a copy of the board from just before the change.
- Download the add-on's ZIP file from its developer. Don't unzip it.
- Ask the developer whether the add-on works on XenForo Cloud and with your version of XenForo, if their site doesn't say.

## Steps

1. Go to **Add-ons > Add-ons** and select **Install/upgrade from archive**.

2. Under **Add-on archive(s)**, choose the ZIP file. You can choose several, but if one is refused, none of them is installed.

3. Select **Upload**. If the add-on passes the check, you see it in a list with its version and **Install** beside it. If you already have the add-on, it says **Upgrade**, or **Rebuild** for the same version. If it says **Upgrade**, read [Upgrade an add-on](./upgrade-an-add-on.md) before you go on.

   If you see "Oops! We ran into some problems." instead, nothing has been installed. Read the message for your file:
   - **It "must be approved":** wait for an email to the xenforo.com customer account that holds the subscription. If the add-on is approved, start again from step 1 with the same file.
   - **Anything else:** see [An add-on upload is refused](../../../xenforo-cloud/add-on-upload-refused.md).

4. Select **Confirm actions**, and keep the page open until **Add-on batch result** appears.

## Check that it worked

**Add-on batch result** says "All add-ons in this batch installed/upgraded successfully." Select **View all add-ons**: the add-on is under **Installed add-ons**, and it's already turned on. To set it up, [find its options](./find-an-add-ons-options.md).

If the page shows **Error** beside the add-on, point to it or select it to see why.

## Undo the change

[Uninstall the add-on](./uninstall-an-add-on.md). This normally deletes any data it has stored since you installed it. To turn it off and keep its data, [disable it](./enable-or-disable-an-add-on.md).

## Related

- [Upgrade an add-on](./upgrade-an-add-on.md): on XenForo Cloud, you upload the new version in the same way
- [An add-on has broken the board](../../../troubleshooting/add-ons/add-on-broke-the-board.md)
