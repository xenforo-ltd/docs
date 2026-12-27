---
title: Allow add-on installs from archives
description: Turn on archive uploads and make the needed directories writable.
type: how-to
covers:
  - acp-task:XF:enable-archive-installs
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo can install an [add-on](../../../concepts/board/add-ons.md) from a ZIP file, also called an archive, that you upload in the [admin control panel](../admin-control-panel/index.md). This is off by default. To turn it on, you add a line to a file on your server and make sure XenForo can write to its own folders, so you need access to the server's files.

:::warning
With this on, any administrator with the **Manage add-ons** [admin permission](../../../concepts/groups-and-permissions/administrators.md) can put code on your server. So can anyone who gets into such an administrator's account. If you'd rather not leave it on, turn it on only when you need it, or [copy add-on files to the server yourself](./install-an-add-on.md).
:::

## Before you start

- Ask your host whether PHP has `ZipArchive` support, and which user PHP runs as on your web server.
- Read [Edit config.php](../../../installing/config/edit-config-php.md) if you haven't changed that file before.

## Steps

1. Open `src/config.php` in the folder XenForo is installed in, and add this line at the end:

   ```php
   $config['enableAddOnArchiveInstaller'] = true;
   ```

2. Note the current owner and permissions of XenForo's files and folders, so that you can go back to them.

3. Make XenForo's files and folders writable by the user PHP runs as, or ask your host to do it. XenForo checks these before it lets you upload:
   - the folder XenForo is installed in
   - `js`
   - `src/addons`
   - `styles`
   - `src/XF/Repository/AddOnRepository.php`, which it uses to test whether its own files can be changed

   When you upgrade an add-on, the files that the upgrade replaces must be writable too.

## Check that it worked

Go to **Add-ons > Add-ons** and select **Install/upgrade from archive**. You should see an upload form with **Add-on archive(s)**. If not, the message says what's still missing:

| The message starts | What to do |
| --- | --- |
| "Installing from archives must be explicitly enabled" | Check the line in `src/config.php`, including its capital letters. |
| "Installing from archives is only supported if you have `ZipArchive` support." | Ask your host to turn on PHP's ZIP extension. |
| "Cannot install from archive as not all required directories are writable." | Check the owner and permissions of the paths in step 3. |

## Undo the change

Remove the line from `src/config.php`. Add-ons you've installed stay installed. If you changed the owner or permissions of any files, put back the ones you noted. [One-click upgrades](../../../installing/upgrade/upgrade-with-one-click.md) (upgrades run from the admin control panel) and [official add-on installs](./install-official-add-ons.md) also need writable files, so putting the old permissions back stops them working too.

## Related

- [Install an add-on](./install-an-add-on.md)
- [An add-on archive won't install](../../../troubleshooting/add-ons/archive-install-fails.md)
- [Add-on and upgrade settings in config.php](../../../installing/config/add-ons-and-upgrades.md)
- [Manage add-ons from the command line](../../../installing/command-line/manage-add-ons.md): installs from a ZIP file without this setting
