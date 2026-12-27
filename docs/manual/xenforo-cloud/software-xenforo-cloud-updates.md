---
title: Automatic updates on XenForo Cloud
description: XenForo and official add-ons such as Media Gallery, Resource Manager and Enhanced Search are updated automatically and can't be uploaded by you.
type: explanation
covers:
  - concept:XF:cloud-managed-software
  - acp-navigation:XF:listAddOns
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

On XenForo Cloud, XenForo's hosted service, you don't upgrade XenForo yourself, or three of its official [add-ons](../concepts/board/add-ons.md): Media Gallery, Resource Manager and Enhanced Search. New versions are installed for you. Administrators still look after everything else they add to the [board](../concepts/board/index.md), such as add-ons and [styles](../concepts/styles-and-languages/styles.md) (designs for the board) from other developers.

## What is updated for you

XenForo Cloud updates:

- XenForo itself
- [XenForo Media Gallery](../official-add-ons/media-gallery/index.md)
- [XenForo Resource Manager](../official-add-ons/resource-manager/index.md)
- [XenForo Enhanced Search](../official-add-ons/enhanced-search/index.md)

All three add-ons are included in every XenForo Cloud plan. You can't upload them yourself, even to get a new version sooner. If you try, the upload stops with a message that ends "This add-on is managed by XenForo cloud and will be updated automatically."

You do have some control over timing. In the [customer area](../account/customer-area/index.md) on xenforo.com, with the customer account that holds the subscription, you can choose the hour for upgrades, delay one, or start one straight away. You can't refuse an upgrade: each release has a cut-off date, after which every board is upgraded. Security patches are installed automatically and can't be rescheduled. A software update can make your board unavailable for a time, but XenForo keeps this to the minimum possible. See [Schedule Cloud upgrades](./subscription/schedule-upgrades.md).

## The Add-ons page

**Add-ons > Add-ons** in the [admin control panel](../running/system/admin-control-panel/index.md) lists the add-ons on your board, with the version of each. It needs the **Manage add-ons** [admin permission](../concepts/groups-and-permissions/administrators.md). Installed add-ons are under **Installed add-ons**, and any that are ready but not installed are under **Installable add-ons**.

XenForo's own add-ons are listed there with the rest. You can change their options, and you can disable or uninstall them. Uninstalling one deletes everything it stored, such as every item in the Media Gallery. The add-on itself then moves to **Installable add-ons**, so you can install it again, but its old content doesn't come back. To hide an add-on's features for a while, [disable it](../running/system/add-ons/enable-or-disable-an-add-on.md) instead.

## What you update yourself

- **Other add-ons.** When a developer releases a new version, download it from them and upload it with **Install/upgrade from archive** on the Add-ons page. Each upload is [checked for XenForo Cloud](./add-on-approval.md) first. See [Install an add-on on XenForo Cloud](../running/system/add-ons/install-on-xenforo-cloud.md).
- **Styles and [languages](../concepts/styles-and-languages/languages.md)** from other developers. [Import the new version](../running/appearance/styles/import-a-style.md) when its developer releases one.
- **Your own changes to [templates](../concepts/styles-and-languages/templates.md)**, the code that makes up the board's pages. After an upgrade, a template you've edited may be out of date. See [Outdated templates and phrases](../concepts/styles-and-languages/outdated-templates-and-phrases.md).

An add-on written for an older version of XenForo can stop working when XenForo is upgraded. Before a major upgrade, ask each add-on's developer whether it supports the new version, and delay the upgrade if you need to wait for one.

## Related

- [Schedule Cloud upgrades](./subscription/schedule-upgrades.md)
- [An add-on upload is refused](./add-on-upload-refused.md): what each message means
- [Install and manage add-ons](../running/system/add-ons/index.md)
- [Back up now](./backups/back-up-now.md): before you change an add-on
