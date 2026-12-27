---
title: A directory isn't writable
description: Let XenForo save files again when it says its data or internal_data folder must be writable.
type: troubleshooting
covers:
  - troubleshooting:XF:directory-not-writable
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo saves uploads and other files in two folders on your server, `data` and `internal_data`. If PHP, the software that runs XenForo, can't write to one of them, you see a message that starts with one of these, with the folder's path in it:

- "The directory `<folder>` must be writable."
- "All directories under `<folder>` must be writable."

The message appears when you install or upgrade XenForo. It also appears on the dashboard of the [admin control panel](../../running/system/admin-control-panel/index.md), for [administrators](../../concepts/groups-and-permissions/administrators.md) with the **View server information** permission. Someone with access to the server's files can fix it.

If the message is about installing an [add-on](../../concepts/board/add-ons.md) from an archive, see [An add-on archive won't install](../add-ons/archive-install-fails.md). If it's about a one-click upgrade, see [A one-click upgrade isn't possible](../installing-and-upgrading/one-click-upgrade-unavailable.md).

## Before you start

- Copy the folder's path from the message.
- Ask your host which system user PHP runs as for your website. It's often `www-data` or your hosting account's own user.
- You need to be able to change who owns the folder, or its permissions. If you can't, send the message to your host and ask them to make the folder writable by PHP.

After each fix, reload the page that showed the message. It should be gone.

## Check that the folder exists

1. On the server, look for the folder at the exact path in the message.
2. If your files are somewhere else, such as after a move to another server, correct `externalDataPath` (for `data`) or `internalDataPath` (for `internal_data`) in `config.php`. See [File settings in config.php](../../installing/config/file-storage.md).
3. If the folder is missing, [restore it from a backup](../../installing/back-up-and-move/restore.md). On a new installation, upload it again from the XenForo download.

Don't replace a missing folder with an empty one on a board that's in use. The message goes away, but your members' uploads are still missing.

## Let PHP's user write to the folder

This is the usual cause after you copy files, restore a backup or run commands as `root`: the files belong to a different system user. "All directories under" means that the folder itself is fine but one directly inside it isn't.

These commands use a board in `/var/www/example.com` and the user `www-data`. Replace both with your own, and run them for the folder in the message.

1. See who owns the folder and the folders inside it, and note the result. The owner is the third column.

   ```bash
   ls -la /var/www/example.com/internal_data
   ```

2. Make PHP's user the owner of everything in the folder:

   ```bash
   sudo chown -R www-data /var/www/example.com/internal_data
   ```

3. Make sure that the owner can read and write there:

   ```bash
   sudo chmod -R u+rwX /var/www/example.com/internal_data
   ```

To undo the fix, run the `chown` command again with the owner you noted.

## Change the permissions if you can't change the owner

XenForo's message suggests this: "Please change the permissions on this directory to be world writable (chmod 0777)."

:::warning
`0777` lets every user account on the server change the folder. On a server you share with other customers, ask your host for a narrower setting first.
:::

1. In your host's file manager or your FTP program, note the permissions of the folder and the folders inside it.
2. Set the permissions of the folder, and of every folder inside it, to `0777`.

To undo the fix, set the permissions you noted.

## If none of these fixed it

If the owner and permissions are right, ask your host whether the disk is read-only, or whether a security rule on the server stops PHP from writing there. For other help, note the exact message and your XenForo version, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Attachments and file storage](../../concepts/system/attachments-and-file-storage.md): what XenForo keeps in each folder
- [Move the data and internal_data folders](../../installing/server/move-data-directories.md)
- [Command line tools refuse to run](./command-line-wrong-user.md): stop commands from creating files that PHP can't change
- [The server no longer meets requirements](../installing-and-upgrading/requirements-no-longer-met.md)
