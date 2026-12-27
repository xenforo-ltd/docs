---
title: Add-on problems
description: Fixes for an add-on that breaks the board, gets stuck, or won't install from an archive.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

[Add-ons](../../concepts/board/add-ons.md) are packages that add features to XenForo or change how it works. A faulty one can cause errors anywhere on your [board](../../concepts/board/index.md), and an installation can fail or stop before it finishes. These pages are for [administrators](../../concepts/groups-and-permissions/administrators.md) with the **Manage add-ons** permission.

## Find your problem

- [An add-on has broken the board](./add-on-broke-the-board.md): pages show errors, or you can't open the admin control panel, since you installed, upgraded or enabled an add-on, or upgraded XenForo
- [An add-on is stuck part-way](./add-on-stuck.md): the add-ons list says **Action pending**, or the add-on's pages say they're temporarily unavailable
- [An add-on archive won't install](./archive-install-fails.md): XenForo refuses the ZIP file you upload
- [An add-on upload is refused](../../xenforo-cloud/add-on-upload-refused.md): XenForo Cloud, XenForo's hosted service, says that an add-on isn't compatible or needs approval

## Avoid the next one

[Back up your board](../../installing/back-up-and-move/back-up.md) before you install, upgrade or uninstall an add-on. On XenForo Cloud, [start a backup](../../xenforo-cloud/backups/back-up-now.md) instead. On a self-hosted board, you can also try it first on [a test copy](../../installing/back-up-and-move/create-a-test-copy.md).

If an add-on causes trouble, disable it rather than uninstalling it. Disabling keeps its data, and uninstalling deletes it.

## Related

- [Install and manage add-ons](../../running/system/add-ons/index.md)
- [Review the server error log](../../running/system/logs-and-maintenance/review-server-error-log.md): find out which add-on caused an error
- [Error messages and server problems](../errors/index.md): when add-ons aren't the cause
