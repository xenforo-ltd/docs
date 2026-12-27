---
title: An add-on archive won't install
description: Find the message you see when you upload an add-on's ZIP file, and fix the setting, folder or file behind it.
type: troubleshooting
covers:
  - troubleshooting:XF:addon-archive-install-fails
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

You select **Install/upgrade from archive** at **Add-ons > Add-ons** to install an [add-on](../../concepts/board/add-ons.md) from its ZIP file, and XenForo refuses. Find the message you see in the sections below. You need to be an [administrator](../../concepts/groups-and-permissions/administrators.md) with the **Manage add-ons** permission, and some fixes need access to your server.

On a self-hosted board, you don't have to use an archive: you can [upload the add-on's files](../../running/system/add-ons/install-an-add-on.md) to the server instead.

:::note[XenForo Cloud]
On XenForo Cloud, you can skip the first two sections. If the message says that an add-on must be approved, isn't compatible or is managed by XenForo Cloud, see [An add-on upload is refused](../../xenforo-cloud/add-on-upload-refused.md).
:::

## Turn on archive installs

The message starts "Installing from archives must be explicitly enabled by adding the following line to `src/config.php`". The feature is off by default, because it needs your web server to be able to change XenForo's files.

1. Follow [Allow add-on installs from archives](../../running/system/add-ons/allow-add-on-archive-installs.md).
2. Select **Install/upgrade from archive** again. You should see a form with **Add-on archive(s)** on it.

To undo the fix, remove the line you added from `src/config.php`.

If the message is "Installing from archives is only supported if you have `ZipArchive` support.", ask your host to enable PHP's ZIP extension.

## Let XenForo write to its folders

This is the cause if you see one of these:

- "Cannot install from archive as not all required directories are writable." The message lists the folders to check.
- "Not all files are writable", followed by an example, or "Failed write to" and a file name. These appear after you confirm the installation. Point to **Error** beside the add-on to read them.

1. Ask your host to make XenForo's own folder, the `js`, `src/addons` and `styles` folders inside it, and the file `src/XF/Repository/AddOnRepository.php` writable by the user your web server runs PHP as. The files inside them must be writable too. [A directory isn't writable](../errors/directory-not-writable.md) shows how to change a folder's owner, using `internal_data` as the example.
2. Upload the archive again.

To undo the fix, ask your host to restore the earlier permissions. Archive installs then stop working, and so do [one-click upgrades](../../installing/upgrade/upgrade-with-one-click.md) and [official add-on installs](../../running/system/add-ons/install-official-add-ons.md), which also need writable files.

## Get the right ZIP file

This is the cause if the message says one of these:

- "File does not appear to be a valid add-on archive as expected."
- "Files could not be extracted from the add-on archive. Please ensure the archive is not password protected."
- "The uploaded file does not have an allowed extension."
- "File could not be opened as a zip", inside a longer error

1. Open the ZIP file on your computer. An add-on archive has a folder called `upload` at the top level, with `src/addons/<add-on-id>/addon.json` inside it. It holds one add-on only.
2. If you find another ZIP file inside, extract that one and upload it instead.
3. If the file is for something else, such as a [style](../../running/appearance/styles/import-a-style.md), import it in its own part of the control panel.
4. Otherwise, download the add-on again and upload the file as it is. Don't extract it and zip it again. If that fails too, ask the developer for a working archive.

## Get the right version

- **"The version of `<add-on>` provided is older than the currently installed version."** XenForo can't go back to an older version of an add-on. Download the version you have or a later one.
- **"The following requirements for `<add-on>` were not met:"** The rest of the message lists what's missing, such as a later version of XenForo or PHP, or another add-on. Install or upgrade that first. If you can't, ask the developer for a version that works with what you have.

## Upload a smaller file

"The uploaded file is too large for the server to process." means that the ZIP file is over your server's upload limit. [Raise the limit](../features/uploads-fail.md) or install the add-on another way.

## If none of these fixed it

If the installation started and then failed, see [An add-on is stuck part-way](./add-on-stuck.md). Otherwise, copy the exact message and any matching entry in **Logs > Errors > Server error log** (this needs the **View logs** permission), and send them to the add-on's developer with the version numbers of XenForo and the add-on.

## Related

- [Install an add-on](../../running/system/add-ons/install-an-add-on.md)
- [Manage add-ons from the command line](../../installing/command-line/manage-add-ons.md): install from a ZIP file without turning on archive installs
