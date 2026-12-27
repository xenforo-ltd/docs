---
title: Upgrades
description: Upgrade XenForo and official add-ons to a new version, with one click, in your browser or from the command line.
type: explanation
covers: []
replaces:
  - /manual/installing-and-upgrading/upgrade
  - /manual/upgrade
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

:::note[XenForo Cloud]
This section is for self-hosted boards. If your board is on XenForo Cloud, XenForo installs new versions for you: see [Schedule Cloud upgrades](../../xenforo-cloud/subscription/schedule-upgrades.md).
:::

An upgrade replaces the XenForo software on your server with a newer version, then updates your database to match. Your members, posts and settings stay. These pages are for the [administrator](../../concepts/groups-and-permissions/administrators.md) who looks after the [board](../../concepts/board/index.md) and its server.

You can go straight to the version you want from any earlier one. The upgrade makes the changes for each version in between, in order.

## Before you upgrade

An upgrade can't be reversed. The only way back to the earlier version is to [restore a backup](../back-up-and-move/restore.md), so [back up the database and the files](../back-up-and-move/back-up.md) every time. XenForo doesn't do this for you.

A change in the first or second number of the version, such as 2.2 to 2.3, is a significant upgrade: [add-ons](../../concepts/board/add-ons.md) and [styles](../../concepts/styles-and-languages/styles.md) made for the earlier version may stop working. Before one of these:

- compare your server with the [server requirements](../install/server-requirements.md)
- ask the authors of your add-ons and styles whether they support the version you're upgrading to
- rehearse the upgrade on a [test copy of your board](../back-up-and-move/create-a-test-copy.md)

Add-ons, styles and template changes made for XenForo 1 don't work in XenForo 2. After an upgrade from XenForo 1, you need new versions of the add-ons and have to redo your style changes.

## Ways to upgrade

First, [check for upgrades](./check-for-upgrades.md) to find out whether your license can download a newer version. Then choose one of these:

- [Upgrade XenForo with one click](./upgrade-with-one-click.md): XenForo downloads the new version and installs it from the admin control panel. Start here if you're not sure which way to choose.
- [Upgrade XenForo in your browser](./upgrade-in-browser.md): you upload the new files yourself. Use this when one-click upgrades don't work on your server, or to upgrade from XenForo 1.
- [Upgrade XenForo from the command line](./upgrade-from-command-line.md): you upload the files, then run the upgrade in a terminal. This suits large boards, where a browser can time out.

All three ways take the board offline while they run. Visitors see "The site is currently being upgraded. Please check back later." The board opens again when the upgrade is complete.

If you'd rather not do it yourself, XenForo also sells an upgrade service. See [Request an install or upgrade service](../../account/customer-area/request-a-service.md).

## After an upgrade

Upgrade XenForo first, then its add-ons. Once XenForo is up to date, the admin control panel dashboard lists newer versions of the official add-ons. See [Upgrade an add-on](../../running/system/add-ons/upgrade-an-add-on.md).

If you've changed any [templates or phrases](../../concepts/styles-and-languages/outdated-templates-and-phrases.md), the upgrade keeps your versions, so they don't include what changed in the originals. [Merge outdated templates](../../running/appearance/styles/templates/merge-outdated-templates.md) soon after the upgrade, because features can be missing or broken until you do. Then [review outdated phrases](../../running/appearance/languages/review-outdated-phrases.md).

XenForo also deletes files that the new version no longer uses. If it can't, [clean up unused files](./clean-up-unused-files.md) yourself.

## Related

- [Installation and upgrade problems](../../troubleshooting/installing-and-upgrading/index.md)
- [The upgrade stopped partway](../../troubleshooting/installing-and-upgrading/upgrade-stopped.md)
- [Pages look broken after an upgrade](../../troubleshooting/installing-and-upgrading/pages-broken-after-upgrade.md)
