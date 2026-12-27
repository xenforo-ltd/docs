---
title: The file health check reports problems
description: Work out why files are missing or have unexpected contents, and replace them safely.
type: troubleshooting
covers:
  - troubleshooting:XF:file-health-failed
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 15
---

A [file health check](../../installing/maintenance/check-file-health.md) compares the files of XenForo and its [add-ons](../../concepts/board/add-ons.md) with what each file should contain. When it finds a difference, the dashboard says there are a number of "missing files or files with unexpected contents". The results mark each file **Missing** or **Unexpected contents**, grouped by add-on. To see them, go to **Tools > Checks and tests > File health check** and select **Results** beside the latest check.

:::note[XenForo Cloud]
On XenForo Cloud, if the results list files that you can't change yourself, [contact XenForo support](../../account/customer-area/contact-support.md).
:::

## Before you start

You need the **Perform checks and tests** administrator permission and access to your board's files. [Back up your board](../../installing/back-up-and-move/back-up.md), including its files.

After any fix, select **Re-run check** on the results page.

## Upload missing or incomplete files

An interrupted or partial upload is the likely cause if files are **Missing**, or many changed after an install or upgrade.

1. Get the release package for the same version of XenForo or the add-on that you're running. See [Download XenForo and add-ons](../../account/licenses/download.md).

   :::danger
   Uploading overwrites files on your server, including any you edited. Files from a different XenForo version can close your board.
   :::

2. Upload the contents of the package's `upload` folder over your board's folder, and let every file finish.

3. Select **Re-run check**.

The check should report that all checked files are present and correct. To undo the fix, restore the files from your backup.

## Review files you edited

If you or a developer changed a listed file, XenForo reports it as **Unexpected contents**. You may ignore the warning for edits you know about. An upgrade can overwrite such edits.

1. Compare each listed file with the copy in the [release package](../../account/licenses/download.md) for the version you're running.

2. To remove an edit, copy the original file over it.

   :::danger
   Copying the original overwrites the edited file. Keep your backup.
   :::

To undo the fix, restore the edited file from your backup.

## Investigate changes nobody made

A change you can't explain could be file corruption or someone tampering with your server.

1. Save a copy of each changed file.

2. Ask your host to review access to the server.

   :::danger
   Uploading overwrites files on your server, including any you edited.
   :::

3. Replace the files from a fresh release package, as in [Upload missing or incomplete files](#upload-missing-or-incomplete-files).

4. Change the passwords for your server and administrator accounts.

Select **Re-run check**. The changed files should no longer be listed. To undo a replacement, copy your saved file back.

## If none of these fixed it

Note your XenForo version and the list of files, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Run a file health check](../../installing/maintenance/check-file-health.md)
- [Download XenForo and add-ons](../../account/licenses/download.md)
- [Upgrade XenForo in your browser](../../installing/upgrade/upgrade-in-browser.md)
