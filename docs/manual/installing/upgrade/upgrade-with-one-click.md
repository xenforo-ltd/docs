---
title: Upgrade XenForo with one click
description: Have XenForo download a new version, replace its files and update your database from the admin control panel.
type: how-to
covers:
  - acp-task:XF:upgrade-one-click
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

A one-click upgrade downloads a new version of XenForo, copies its files over the old ones and updates the database, all from the [admin control panel](../../running/system/admin-control-panel/index.md). You don't need to upload anything. You need to be an administrator with the **Upgrade XenForo** [admin permission](../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Back up your board](../back-up-and-move/back-up.md), both the database and the files. XenForo doesn't do this for you.
- Read [Before you upgrade](./index.md#before-you-upgrade), especially if you're moving to a version such as 2.3 from 2.2.
- Check that PHP can change XenForo's files on your server. Except on Windows, it must also run as the user that owns them. XenForo checks this when you select **Upgrade now**, and [tells you if it can't go on](../../troubleshooting/installing-and-upgrading/one-click-upgrade-unavailable.md#fix-file-ownership-and-permissions). If you don't know, ask your host.
- Choose a quiet time. Visitors can't use the board during the upgrade.

## Steps

1. Go to **Tools > Checks and tests > Check for upgrades** and select **Check now...**. This menu entry also needs the **Perform checks and tests** permission. Without it, use the message on the dashboard, the first page of the admin control panel.

2. Under "XenForo `<version>` is now available.", select **Upgrade now**.

   If XenForo says that one-click upgrades are disabled or that it found an issue, see [A one-click upgrade isn't possible](../../troubleshooting/installing-and-upgrading/one-click-upgrade-unavailable.md).

3. On the **Upgrade XenForo** page that opens, check the version in the page title. Sometimes a later version is offered further down, under **Alternative upgrade: XenForo `<version>`**. To install that one instead, select **Upgrade to `<version>`...**.

4. If there's a checkbox to accept the XenForo license agreement, read the agreement and select it.

   :::danger
   The next step starts the upgrade. It overwrites the XenForo files that differ in the new version, including any of them you've edited, and changes the database. The only way back is to restore a backup.
   :::

5. Select **Download and upgrade...**.

6. Keep the page open. It says "Upgrading..." and moves through the steps by itself.

7. On a large board, the **Upgrade system** page may open and suggest the command line. The new files are already in place, so choose one:
   - [run the upgrade in a terminal](./upgrade-from-command-line.md#run-the-upgrade)
   - select **Begin upgrade** to carry on in the browser

8. If the **Setup options** page opens, choose whether to send XenForo anonymous statistics about your server and board, then select **Setup options**.

If the upgrade stops or you close the page, see [The upgrade stopped partway](../../troubleshooting/installing-and-upgrading/upgrade-stopped.md).

## Check that it worked

The **Upgrade complete** page says "Your upgrade to `<version>` has completed successfully!" Select **Enter your control panel**: the version is at the bottom of every page there. Then open your board to see that it's back.

A note about outdated [templates](../../concepts/styles-and-languages/outdated-templates-and-phrases.md) is normal. [After an upgrade](./index.md#after-an-upgrade) says what to do about it, and about [add-ons](../../concepts/board/add-ons.md).

## Undo the change

You can't go back to the earlier version from the admin control panel. [Restore the backup](../back-up-and-move/restore.md) you made before the upgrade. Anything posted since then is lost.

## Related

- [Upgrade XenForo in your browser](./upgrade-in-browser.md): when a one-click upgrade isn't possible
- [Pages look broken after an upgrade](../../troubleshooting/installing-and-upgrading/pages-broken-after-upgrade.md)
- [Upgrade an add-on](../../running/system/add-ons/upgrade-an-add-on.md)
