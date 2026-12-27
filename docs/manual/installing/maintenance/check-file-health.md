---
title: Run a file health check
description: Compare the files of XenForo and its add-ons with the originals to find any that are missing or changed.
type: how-to
covers:
  - acp-task:XF:check-file-health
  - acp-navigation:XF:fileCheck
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A file health check compares the files of XenForo and its [add-ons](../../concepts/board/add-ons.md) with a list of what each file should contain. Run one after you upload files for an install or upgrade, or when part of the board stops working. You need to be an [administrator](../../concepts/groups-and-permissions/administrators.md) with the **Perform checks and tests** admin permission.

XenForo also runs this check once a day. If the latest check found a problem, the admin control panel's dashboard shows a message. XenForo can email you as well: see **Send file health check warning emails** in the [admin control panel options](../../reference/options/admin-control-panel.md).

## Steps

### In the admin control panel

1. Go to **Tools > Checks and tests > File health check**.
2. Select **Proceed...**, and keep the page open until the check finishes. The results then open.

### From the command line

On a self-hosted board, you can run the check in a terminal on the server instead. See [Use the command line tools](../command-line/use-the-command-line.md).

1. In your board's folder, run:

   ```bash
   php cmd.php xf:file-check
   ```

To check one add-on, add its ID, such as `--addon=XFMG` for XenForo Media Gallery. Use `--addon=XF` for XenForo itself.

The results appear only in the terminal. To save them in the admin control panel instead, run the command with `--log-results` and without `--addon`.

## Check that it worked

If nothing is wrong, you see how many files were checked and that they "are present and correct".

Otherwise, the results list each file with a problem:

| Admin control panel | Command line | Meaning |
| --- | --- | --- |
| **Missing** | `Missing` | The file should be there, but isn't. |
| **Unexpected contents** | `Inconsistent` | The file is different from the original. |

Next, follow [The file health check reports problems](../../troubleshooting/installing-and-upgrading/file-health-check-problems.md). The check doesn't change or replace any files.

It also has limits. It doesn't report extra files that aren't part of XenForo or an add-on. It can't check an add-on that has no `hashes.json` file, the list of what its files should contain. The admin control panel skips that add-on without telling you. The command line names it and stops without showing any results, so use `--addon` to check the others.

To see earlier results, go to **Tools > Checks and tests > File health check** and select **Results** beside a check.

## Related

- [Server maintenance](./index.md)
- [Clean up unused files](../upgrade/clean-up-unused-files.md): remove files that XenForo no longer needs
- [xf commands](../../reference/commands/xf.md): every option of `xf:file-check`
