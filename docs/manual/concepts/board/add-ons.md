---
title: Add-ons
description: What add-ons are, how they extend XenForo, the risks of installing them, and the official XenForo add-ons.
type: explanation
covers:
  - concept:XF:add-ons
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

An add-on is a package of code that adds features to XenForo or changes how it works. Some are made by XenForo, others by independent developers. Administrators with the **Manage add-ons** admin permission install and manage them in the [admin control panel](./index.md), at **Add-ons > Add-ons**.

You don't need any add-ons to run a board. XenForo works without them.

## What an add-on can change

An add-on can extend almost any part of XenForo. It might add:

- new pages, with their own tabs in the [navigation](./public-navigation.md)
- [options](./options.md), [permissions](../groups-and-permissions/permissions.md) and [widgets](./widgets.md)
- changes to existing pages, made through [template modifications](../styles-and-languages/template-modifications.md)
- scheduled tasks, run by [cron entries](../system/cron-entries.md)

These appear beside XenForo's own, not in a separate area. After you install [XenForo Resource Manager](../../official-add-ons/resource-manager/index.md), for example, the board has a **Resources** tab, and the admin control panel has new options and permissions for it.

## Installed, disabled and uninstalled

An add-on does nothing until you install it, even if its files are already on the server. After that, it's in one of these states:

- **Enabled:** its features work.
- **Disabled:** its features are switched off, but its settings and data stay. Enable it again and it carries on where it left off.
- **Uninstalled:** XenForo removes the add-on and the data it created, such as every resource in the Resource Manager. Installing it again starts from nothing.

To see whether an add-on is causing a problem, disable it. Don't uninstall it.

## The risks

An add-on's code runs as part of XenForo. It can do anything XenForo can do, including reading and changing everything in your database. XenForo doesn't confine it, so installing an add-on means trusting whoever wrote it. In practice:

- **Get add-ons from a developer you trust,** and directly from them.
- **An add-on can break the board.** A mistake in its code can cause errors on any page. You can [disable all add-ons at once](../../running/system/add-ons/disable-all-add-ons.md) to get the board working again.
- **An add-on can fall behind.** One written for an older version of XenForo may stop working after you upgrade: see [Which versions of XenForo an add-on supports](#which-versions-of-xenforo-an-add-on-supports).
- **You depend on its developer** for fixes and help. XenForo's list of installed add-ons shows the developer's name and support link when the add-on provides them.

[Back up your board](../../installing/back-up-and-move/back-up.md) before you install, upgrade or uninstall an add-on. On a busy board, try it on [a test copy](../../installing/back-up-and-move/create-a-test-copy.md) first.

:::note[XenForo Cloud]
On XenForo Cloud, an add-on must be compatible with XenForo Cloud and approved before you can install it. See [Add-on approval on XenForo Cloud](../../xenforo-cloud/add-on-approval.md).
:::

## Which versions of XenForo an add-on supports

An add-on made for one version of XenForo may not work on another. The versions that matter are the first two numbers: an add-on made for 2.2 may fail on 2.3, and one made for XenForo 1 doesn't work on XenForo 2 at all.

To find out whether an add-on works with your version, look at the page where you got it, which often lists the versions it supports. If it doesn't say, ask the developer. Check before you install an add-on, and check every add-on you have before you [upgrade XenForo](../../installing/upgrade/index.md) from one of those versions to the next.

XenForo can't tell you this itself. If an add-on states the lowest version it needs, XenForo won't install it on an older one, but it has no check for an add-on that's too old.

## The official add-ons

XenForo makes these add-ons itself:

- [XenForo Media Gallery](../../official-add-ons/media-gallery/index.md): galleries of images and videos, in categories you define or albums members create
- [XenForo Resource Manager](../../official-add-ons/resource-manager/index.md): files, downloads and article-like content that members can browse
- [XenForo Enhanced Search](../../official-add-ons/enhanced-search/index.md): higher quality results and faster search for larger boards, using an Elasticsearch server
- [XenForo Importers](../../official-add-ons/importers/index.md): brings members and content from other forum software into XenForo
- [Amazon S3 SDK for XenForo](../../official-add-ons/amazon-s3/index.md): stores uploaded files in Amazon S3 or DigitalOcean Spaces
- [XenForo Redirects for vBulletin](../../official-add-ons/vbulletin-redirects/index.md): sends old vBulletin links to the right place after an import

## Related

- [Install an add-on](../../running/system/add-ons/install-an-add-on.md)
- [Install and manage add-ons](../../running/system/add-ons/index.md)
- [An add-on has broken the board](../../troubleshooting/add-ons/add-on-broke-the-board.md)
- [Build your first add-on](../../../devs/get-started/build-your-first-add-on.md): for developers
