---
title: The upgrade check fails
description: Fix a board that can't check for new XenForo versions, or that reports a license or Board URL problem.
type: troubleshooting
covers:
  - troubleshooting:XF:upgrade-check-failed
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo contacts xenforo.com to [check for upgrades](../../installing/upgrade/check-for-upgrades.md) and to check your license. When something is wrong, the [admin control panel](../../running/system/admin-control-panel/index.md) shows a failure message or a list of issues to resolve.

## Before you start

You need the **Upgrade XenForo** and **Perform checks and tests** administrator permissions (see [You don't have permission to upgrade](./no-upgrade-permission.md)). Some fixes also need your server's files or your host's help. [Back up your board](../../installing/back-up-and-move/back-up.md) before you uninstall an add-on.

To run the check again after any fix, go to **Tools > Checks and tests > Check for upgrades** and select **Check now**. A fix has worked when its message no longer appears.

## Let your server reach xenforo.com

This is the likely cause of "The last upgrade check failed. See the server error log for more details."

1. Go to **Logs > Errors > Server error log** and find the entry starting "XenForo upgrade check failed". See [Review the server error log](../../running/system/logs-and-maintenance/review-server-error-log.md).
2. If it reports a connection, timeout or certificate error, send it to your host and ask them to allow HTTPS connections from your server to `xenforo.com`.
3. If your server must use a proxy for outgoing connections, [set it in `config.php`](../../installing/config/outgoing-requests.md).

To undo the fix, remove the proxy setting or ask your host to revert their change.

## Correct the Board URL

This is the cause of "The Board URL option does not match the site URL configured for your license."

If the **Board URL** option is right, [change the site URL on your license](../../account/licenses/set-license-site-details.md). If your board's address in the option is wrong:

1. Go to **Setup > Options > Basic options**.
2. Note the old **Board URL**.
3. Enter the address members use.
4. Save the options.

To undo the fix, enter the previous address.

## Renew an expired license

"Your license has now expired." means you don't get new versions or support until you [renew](../../account/licenses/renew-support-and-updates.md). A renewal can't be undone from your board.

## Resolve what your license doesn't cover

These messages block one-click upgrades.

If XenForo says "You are running a version of" a product "which is newer than your license permits.", [renew support and updates](../../account/licenses/renew-support-and-updates.md).

If it says "You are running" a product "which your license does not permit you to.", [buy that add-on](../../account/licenses/buy-add-ons-and-extras.md). If you'd rather remove it instead:

:::danger
Uninstalling an add-on can permanently delete its content and settings. [Back up your board](../../installing/back-up-and-move/back-up.md) first.
:::

1. [Uninstall the add-on](../../running/system/add-ons/uninstall-an-add-on.md).

If it says "The default copyright notice/branding has been removed and your license does not permit you to do that.", the notice is missing from the file `src/XF.php`. Keep a copy of that file, then replace it with the original from the [release package](../../account/licenses/download.md) for the version you're running.

To undo an uninstall, [restore your backup](../../installing/back-up-and-move/restore.md). A purchase can't be undone from your board.

## Contact XenForo about the license key

Each of these messages means xenforo.com couldn't match your installation to a valid license:

- "This installation does not have an API key so the upgrade check could not be completed."
- "The API key for this installation does not match any existing license. Please contact XenForo support immediately."
- "The license being used for this installation is no longer valid. Please contact XenForo support immediately."

1. [Contact XenForo support](../../account/customer-area/contact-support.md) with the exact message.

Once support has resolved it, run the check again.

## If none of these fixed it

Note your XenForo version, the message and the server error log entry, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Check for upgrades](../../installing/upgrade/check-for-upgrades.md)
- [A one-click upgrade isn't possible](./one-click-upgrade-unavailable.md)
- [The board redirects to the wrong address](../access/wrong-board-url.md)
