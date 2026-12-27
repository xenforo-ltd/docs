---
title: Rebuild an add-on
description: Re-import an add-on's data from its files to repair it without upgrading.
type: how-to
covers:
  - acp-task:XF:rebuild-an-add-on
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

Each [add-on](../../../concepts/board/add-ons.md), a package that extends XenForo, comes with its own [templates](../../../concepts/styles-and-languages/templates.md), [phrases](../../../concepts/styles-and-languages/phrases.md), [options](../../../concepts/board/options.md) and other parts. XenForo copies these from the add-on's files into the database when you install it. Rebuilding copies them again. Do this when part of an add-on is missing or broken, when the list of add-ons marks it **Pending changes**, or when its developer asks you to. You need to be an [administrator](../../../concepts/groups-and-permissions/administrators.md) with the **Manage add-ons** admin permission.

A rebuild keeps what members created with the add-on, the values you chose for its options, and the changes you made to its templates and phrases in your own styles and languages.

## Before you start

The add-on's files must be on the server and match the installed version. If you've uploaded newer files, [upgrade the add-on](./upgrade-an-add-on.md) instead.

Where a step tells you to upload the files again on XenForo Cloud, [upload the add-on's ZIP file](./install-on-xenforo-cloud.md). XenForo then offers to rebuild the add-on.

## Steps

1. In the [admin control panel](../admin-control-panel/index.md), go to **Add-ons > Add-ons**.
2. Select the gear icon beside the add-on, then select **Rebuild**. XenForo checks the add-on's requirements and files.
3. Read what it found:
   - **Errors** have to be fixed before you can go on. If files are missing, [upload the add-on's files](./install-an-add-on.md) again, then start from step 1. The message says that the add-on "cannot be installed/upgraded", even though you're rebuilding it.
   - **Warnings** don't stop you. For example, files with "unexpected contents" have been changed or are damaged. If you didn't change them, upload the files again first. To go on anyway, select **I have reviewed the warnings and I still wish to proceed**.
4. Select **Rebuild**. Keep the page open until XenForo returns to the list of add-ons.

If **Rebuild** isn't in the menu, the files on the server are missing or from a different version. The list may also mark the add-on **Missing files** or **Version mismatch**. Upload the files for the installed version, or upgrade the add-on if the files are newer.

## Check that it worked

The add-on has no **Action pending** or **Pending changes** label in the list. Open the part of the board or the admin control panel that was broken, and check that it works.

If **Action pending** stays, see [An add-on is stuck part-way](../../../troubleshooting/add-ons/add-on-stuck.md).

## Related

- [Run a file health check](../../../installing/maintenance/check-file-health.md): find missing or changed files
- [Rebuild master data](../logs-and-maintenance/rebuild-master-data.md): the same repair for XenForo itself
- [Manage add-ons from the command line](../../../installing/command-line/manage-add-ons.md)
