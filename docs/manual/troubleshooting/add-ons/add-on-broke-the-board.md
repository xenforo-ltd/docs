---
title: An add-on has broken the board
description: Disable an add-on that causes errors, even if you can't open the admin control panel.
type: troubleshooting
covers:
  - troubleshooting:XF:addon-blocks-access
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

You installed, upgraded or enabled an [add-on](../../concepts/board/add-ons.md), or upgraded XenForo to a version that an add-on doesn't support, and now pages on your [board](../../concepts/board/index.md) fail. Visitors might see "An unexpected error occurred. Please try again later." or a blank page, and you may not be able to open the [admin control panel](../../running/system/admin-control-panel/index.md). An [administrator](../../concepts/groups-and-permissions/administrators.md) can fix this by disabling the add-on, which turns it off and keeps its data.

Don't uninstall the add-on or delete its files to fix this. Uninstalling deletes its data.

## Before you start

- To disable an add-on in the admin control panel, you need the **Manage add-ons** permission.
- If the control panel doesn't open, you need access to the files or the command line on your server.

:::note[XenForo Cloud]
On XenForo Cloud, [disable the add-on in the admin control panel](#disable-the-add-on-in-the-admin-control-panel). The `config.php` and command line fixes need access to the server, so they aren't open to you. If you can't open the admin control panel, [contact support](../../account/customer-area/contact-support.md).
:::

## Disable the add-on in the admin control panel

Try this first. The control panel often still opens when the board doesn't.

1. If you don't know which add-on is at fault, go to **Logs > Errors > Server error log** (this needs the **View logs** permission) and open the latest entries. If pages are blank and nothing is logged there, see [If the page is blank](../errors/unexpected-error.md#if-the-page-is-blank). Look for a path that starts `src/addons/`. What follows is the add-on's ID: `XFMG` in `src/addons/XFMG/`, or `Demo/Example` in `src/addons/Demo/Example/`.
2. Go to **Add-ons > Add-ons**.
3. Select the gear icon beside the add-on, then **Disable**. If you still don't know which one it is, select **Disable all** at the top of the page and confirm.

Open the page that failed. If it works, the add-on was the cause. If you disabled them all, [enable them again one at a time](../../running/system/add-ons/disable-all-add-ons.md) until the error comes back.

## Turn off add-on code in config.php

If the admin control panel fails too, tell XenForo to ignore add-on code while you disable the add-on.

1. [Edit `src/config.php`](../../installing/config/edit-config-php.md) on your server and add this line:

   ```php
   $config['enableListeners'] = false;
   ```

2. Open the admin control panel. Every page now shows a warning that starts "Code event listeners and extensions have been disabled via config.php."

3. Disable the add-on, as in [the section above](#disable-the-add-on-in-the-admin-control-panel).

4. Remove the line from `src/config.php`. Until you do, none of your add-ons work properly.

The warning disappears, and the board and the control panel both open.

## Disable the add-on from the command line

You can do this instead if you [use the command line tools](../../installing/command-line/use-the-command-line.md). Run these commands in your board's folder on the server.

1. Find the add-on's ID in the first column of this list:

   ```bash
   php cmd.php xf:addon-list
   ```

2. Disable the add-on, and enter `y` to confirm:

   ```bash
   php cmd.php xf:addon-disable <add-on-id>
   ```

If the commands fail with an error from the add-on, add the `config.php` line from the section above, run them again, then remove the line.

Run `xf:addon-list` again. **Active** should say `No` for that add-on, and the board should open.

## Get the add-on working again

Ask the add-on's developer for a version that works with your version of XenForo, and give them the entry from the server error log. [Upgrade the add-on](../../running/system/add-ons/upgrade-an-add-on.md) to that version. To undo the fix without upgrading, select the gear icon, then **Enable**, but the error is likely to return.

## If none of these fixed it

If the error continues with every add-on disabled, an add-on probably isn't the cause. See ["Oops! We ran into some problems" appears](../errors/unexpected-error.md) or [You see a database error](../errors/database-error.md). To ask for help, note your XenForo version, the exact error and the server error log entry, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Enable or disable an add-on](../../running/system/add-ons/enable-or-disable-an-add-on.md)
- [An add-on is stuck part-way](./add-on-stuck.md): when the installation or upgrade itself didn't finish
- [Add-on and upgrade settings in config.php](../../installing/config/add-ons-and-upgrades.md): more about `enableListeners`
