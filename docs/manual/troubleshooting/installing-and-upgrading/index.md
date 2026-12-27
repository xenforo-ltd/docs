---
title: Installation and upgrade problems
description: Fixes for errors and warnings you see while installing or upgrading XenForo.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

These pages fix problems with [installing XenForo](../../installing/install/index.md) and [upgrading it](../../installing/upgrade/index.md). They're for the [administrator](../../concepts/groups-and-permissions/administrators.md) who looks after the [board](../../concepts/board/index.md), and most fixes need access to its files on the server. Find the message or symptom you see in the lists below.

:::note[XenForo Cloud]
On XenForo Cloud, XenForo installs new versions for you. Only [Pages look broken after an upgrade](./pages-broken-after-upgrade.md) and [The file health check reports problems](./file-health-check-problems.md) apply to your board. If it keeps saying that it's being upgraded, [contact XenForo support](../../account/customer-area/contact-support.md).
:::

## Installing a new board

- [The installer can't find config.php](./config-not-found.md): the installer, a command or your board stops because the settings file is missing
- [The installer says XenForo is already installed](./already-installed.md): "You have already completed installation."
- [The installer says database tables already exist](./tables-already-exist.md): the database you chose holds XenForo data. Read this before you go on, because the installer can delete that data.

## Starting an upgrade

- [A one-click upgrade isn't possible](./one-click-upgrade-unavailable.md): the admin control panel asks you to upgrade manually
- [You don't have permission to upgrade](./no-upgrade-permission.md)
- [The upgrade check fails](./upgrade-check-fails.md): XenForo can't look for new versions, or reports a license problem
- [The installer doesn't find the upgrade](./installer-offers-fresh-install.md): after you upload the files, you see **No upgrade available** or the installer for a new board
- [The upgrader says files are incomplete](./uploaded-files-incomplete.md): it asks you to upload the files again

## Finishing an upgrade

- [The upgrade stopped partway](./upgrade-stopped.md): an error, a timeout or a closed browser interrupted it
- [The site says it's being upgraded](./site-being-upgraded.md): visitors can't get past "The site is currently being upgraded. Please check back later."
- [Pages look broken after an upgrade](./pages-broken-after-upgrade.md)

## Warnings on the dashboard

The dashboard is the first page of the [admin control panel](../../running/system/admin-control-panel/index.md).

- [The dashboard warns about an old config file](./old-config-file.md): a leftover from XenForo 1
- [The server no longer meets requirements](./requirements-no-longer-met.md)
- [The file health check reports problems](./file-health-check-problems.md): some of XenForo's files are missing or changed

## Related

- [Back up your board](../../installing/back-up-and-move/back-up.md): do this before you try a fix that changes files or the database
- [You see a database error](../errors/database-error.md)
- [Troubleshooting](../index.md): problems with email, logging in, add-ons and other features
