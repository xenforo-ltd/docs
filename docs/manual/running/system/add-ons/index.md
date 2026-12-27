---
title: Install and manage add-ons
description: Install, upgrade, disable and uninstall add-ons on a self-hosted board or on XenForo Cloud.
type: explanation
covers: []
replaces:
  - /manual/configuration/add-ons
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

An [add-on](../../../concepts/board/add-ons.md) is a package of code that adds features to XenForo or changes how it works. You install, upgrade and remove add-ons at **Add-ons > Add-ons** in the [admin control panel](../admin-control-panel/index.md). You need to be an administrator with the **Manage add-ons** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

An add-on runs with the same access to your board as XenForo itself, so install only those from developers you trust. Back up your board before you install, upgrade or uninstall one: [on your own server](../../../installing/back-up-and-move/back-up.md), or [on XenForo Cloud](../../../xenforo-cloud/backups/back-up-now.md).

## What the Add-ons page shows

The page lists add-ons under up to four headings. A heading appears only when there's something under it.

| Heading | What's listed |
| --- | --- |
| **Upgradeable add-ons** | Installed add-ons with files for a newer version on the server, waiting for you to run the upgrade |
| **Installable add-ons** | Add-ons with files on the server that aren't installed yet |
| **Installed add-ons** | The rest of the add-ons you've installed, including any that are disabled |
| **Legacy add-ons** | Add-ons made for an older version of XenForo. They stay off until you upgrade them. |

XenForo doesn't check whether developers other than XenForo have released new versions. For those add-ons, look at the developer's own site.

## Install an add-on

Where your board is hosted, and who made the add-on, decide which guide you need:

- [Install an add-on](./install-an-add-on.md): on your own server, from the ZIP file its developer gives you
- [Install official add-ons](./install-official-add-ons.md): on your own server, for add-ons made by XenForo that your license includes. XenForo downloads them for you.
- [Install an add-on on XenForo Cloud](./install-on-xenforo-cloud.md): on XenForo's hosted service, where each add-on is checked first
- [Allow add-on installs from archives](./allow-add-on-archive-installs.md): a one-time change to your server, so that you can upload ZIP files in the admin control panel

## Look after installed add-ons

- [Upgrade an add-on](./upgrade-an-add-on.md)
- [Find an add-on's options](./find-an-add-ons-options.md)
- [Rebuild an add-on](./rebuild-an-add-on.md): copy its templates, phrases and other parts from its files again, to repair it

## Turn off or remove an add-on

Disabling an add-on keeps its data. Uninstalling it normally deletes that data for good, so disable it first if you're not sure.

- [Enable or disable an add-on](./enable-or-disable-an-add-on.md)
- [Disable all add-ons at once](./disable-all-add-ons.md): find out whether an add-on is causing a problem
- [Uninstall an add-on](./uninstall-an-add-on.md)

## Related

- [Add-on problems](../../../troubleshooting/add-ons/index.md)
- [Official add-ons](../../../official-add-ons/index.md): what each one does
- [Manage add-ons from the command line](../../../installing/command-line/manage-add-ons.md)
