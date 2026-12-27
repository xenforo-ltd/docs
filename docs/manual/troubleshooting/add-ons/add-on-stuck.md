---
title: An add-on is stuck part-way
description: Finish an add-on installation, upgrade, rebuild or uninstall that stopped before it was done.
type: troubleshooting
covers:
  - troubleshooting:XF:addon-stuck
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

An [add-on](../../concepts/board/add-ons.md) started to install, upgrade, rebuild or uninstall, and didn't finish. The first page of the [admin control panel](../../running/system/admin-control-panel/index.md) shows a message that starts "One or more add-ons currently have actions pending and may be in an inconsistent state." The add-on has an **Action pending** label at **Add-ons > Add-ons**. Members who open one of its pages see "This area is temporarily unavailable while it is being upgraded. Please try again shortly."

This happens when someone closes the page too early, the server stops the work, or the add-on hits an error. An [administrator](../../concepts/groups-and-permissions/administrators.md) with the **Manage add-ons** permission can finish it.

## Before you start

- Wait a few minutes, and ask any other administrators whether they're installing something. The same message shows while an action is running normally.
- [Back up your board](../../installing/back-up-and-move/back-up.md). On XenForo Cloud, [start a backup](../../xenforo-cloud/backups/back-up-now.md) instead.

A fix has worked when the message and the **Action pending** label are gone, and an add-on you were installing or upgrading no longer has an **Install** or **Upgrade** button. There's no way to cancel a half-finished action. To go back to how things were, [restore a backup](../../installing/back-up-and-move/restore.md) made before it started. On XenForo Cloud, [contact support](../../account/customer-area/contact-support.md) about restoring one.

## Continue a job that was interrupted

XenForo does some of the work as a [background job](../../concepts/system/background-jobs.md), which stops if you close the page.

1. Open the first page of the admin control panel. Look for "There are manual rebuild jobs awaiting completion." You see it only if you have the **View server information** permission.
2. Select **Continue running them.** and keep the page open until it finishes.

If you don't see that message, or the add-on is still pending or still has an **Install** or **Upgrade** button afterward, run the action again.

## Run the action again

An add-on that installs in steps carries on after the last step it finished.

1. Go to **Add-ons > Add-ons** and point to the **Action pending** label. It shows the last action.

2. Do the matching action, and keep the page open until it finishes:

   | Last action | What to select |
   | --- | --- |
   | Starts with `install` | **Install** |
   | Starts with `upgrade` | **Upgrade** |
   | **N/A** | **Upgrade** if the add-on has that button. If not, the gear icon, then **Rebuild**. |
   | Starts with `uninstall` | See [Finish uninstalling](#finish-uninstalling) |

   A pending installation is listed under **Installable add-ons**, and a pending upgrade under **Upgradeable add-ons**.

### Finish uninstalling

Some of the add-on's data may already be gone. If you want to keep the add-on, restore a backup instead of following these steps.

:::danger
Uninstalling deletes the data the add-on created. This can't be undone.
:::

1. Select the gear icon beside the add-on, then **Uninstall**, and confirm.

## Upload the add-on's files again

This is the cause if the add-on has a **Missing files** or **Version mismatch** label, or if XenForo says that it "cannot be installed/upgraded because the following files are missing" or "cannot be uninstalled. This is likely because required files are missing."

1. Get the add-on's ZIP file from its developer. Choose the version you were installing or upgrading to. If you were uninstalling, choose the version that's installed.

   :::danger
   If your upload tool asks, choose to merge folders. Never delete or replace whole folders: `src` holds XenForo's own code, your other add-ons and your board's settings.
   :::

2. [Upload the add-on's files](../../running/system/add-ons/install-an-add-on.md) to your server, replacing the ones there. On XenForo Cloud, [upload the ZIP file](../../running/system/add-ons/install-on-xenforo-cloud.md) in the admin control panel instead, and select **Overwrite existing files for add-on rebuilds / upgrades** if it's there.

3. If the label is still there, [run the action again](#run-the-action-again).

## Use the command line if it keeps stopping

If the action stops at the same point without an error, your web server may be ending it for taking too long. The command line avoids the web server's time limit. It isn't available on XenForo Cloud.

1. [Open a terminal](../../installing/command-line/use-the-command-line.md) in your board's folder on the server.

2. Run the one command that matches the action. The add-on's ID is its folder path inside `src/addons`, such as `XFMG` or `Demo/Example`.

   ```bash
   php cmd.php xf:addon-install <add-on-id>
   php cmd.php xf:addon-upgrade <add-on-id>
   php cmd.php xf:addon-rebuild <add-on-id>
   ```

## If none of these fixed it

The add-on itself probably has a fault. Go to **Logs > Errors > Server error log**, which needs the **View logs** permission, and copy the latest entry about the add-on. Send it to the add-on's developer with your XenForo and PHP versions. If the developer has a **Support** link, it's under the add-on's name at **Add-ons > Add-ons**. For an official add-on, see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [An add-on has broken the board](./add-on-broke-the-board.md): when pages show errors as well
- [Run outstanding jobs](../../running/system/logs-and-maintenance/run-outstanding-jobs.md)
- [Manage add-ons from the command line](../../installing/command-line/manage-add-ons.md)
