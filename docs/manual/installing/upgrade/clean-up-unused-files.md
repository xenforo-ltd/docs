---
title: Clean up unused files
description: Find and delete files on your server that your version of XenForo or an add-on no longer uses.
type: how-to
covers:
  - acp-task:XF:clean-up-files
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

New versions of XenForo sometimes stop using files that an older version put on your server. When you upgrade XenForo, or the [official add-ons](../../official-add-ons/index.md) Media Gallery, Resource Manager or Enhanced Search, XenForo deletes these files for you. Use the `xf:file-clean-up` command when that didn't work, or for another [add-on](../../concepts/board/add-ons.md) that doesn't clean up after itself. You need command line access to the server, usually over SSH.

It didn't work if the [server error log](../../running/system/logs-and-maintenance/review-server-error-log.md) has an entry starting "File clean up job failed for XF due to write permissions." (or another add-on's ID in place of `XF`).

## Before you start

- [Back up your board's files](../back-up-and-move/back-up.md).
- Finish any upgrade first. The command keeps only the files that belong to the version on the server now.
- Read [Use the command line tools](../command-line/use-the-command-line.md) if you haven't run a XenForo command on this server before. Run the command as a user that's allowed to delete XenForo's files.

## Steps

1. On the server, open a terminal in the folder XenForo is installed in, which contains `cmd.php`.

2. List the files that would be deleted, without deleting them:

   ```bash
   php cmd.php xf:file-clean-up XF --dry-run
   ```

   `XF` means XenForo itself. For an add-on, use its ID instead, such as `XFMG` for Media Gallery. To see the IDs of your add-ons, run `php cmd.php xf:addon-list`. If the command says "Current hashes file cannot be determined.", the add-on came without a list of its files, so you can't clean it up this way.

3. Read the list. It includes every file in these folders that isn't part of the installed version, even one that you or a developer added:
   - for XenForo: `src/XF`, `src/vendor` and `src/vendor-patch`
   - for an add-on: the add-on's own folder in `src/addons`, apart from `hashes.json` and the `_files`, `_output` and `_releases` folders

4. Move any file you want to keep out of those folders.

   :::danger
   The next step permanently deletes every file in the list. Only a backup can bring them back.
   :::

5. Run the command without `--dry-run`, with the same ID:

   ```bash
   php cmd.php xf:file-clean-up XF
   ```

6. When it asks "Are you sure you want to clean up", enter `yes`.

## Check that it worked

Run the command with `--dry-run` again. It should say "Could not find any files to be deleted."

Do this even if the command said "File clean up has been completed.", because it says so even when it stopped at a file it wasn't allowed to delete. If files are still listed, run it as a user that can delete them, or ask your host to correct the files' permissions.

## Undo the change

Copy the files you need back from your backup.

## Related

- [Run a file health check](../maintenance/check-file-health.md): finds missing or changed files instead of extra ones
- [Upgrades](./index.md)
- [xf commands](../../reference/commands/xf.md)
