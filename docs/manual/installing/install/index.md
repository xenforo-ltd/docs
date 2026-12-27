---
title: XenForo installation
description: Check that your server can run XenForo 2.3, then install it in your browser or from the command line.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

Installing XenForo puts its files on your web server and creates the database tables that hold your [board](../../concepts/board/index.md). It also creates your administrator account. These pages are for whoever sets up a self-hosted board for the first time. If you already run XenForo and want a newer version, see [Upgrades](../upgrade/index.md) instead.

## Before you install

- [Buy a self-hosted license](../../account/licenses/buy-a-license.md), then [download XenForo](../../account/licenses/download.md). A new board needs the full package, not the upgrade package.
- [Server requirements](./server-requirements.md): what your server needs, and how to test it before you install

## Ways to install

Both ways need the same files and an empty database, and they create the same board. If you aren't sure which to use, install in your browser.

- [Install XenForo in your browser](./install-in-browser.md): you upload the files, then fill in a series of forms.
- [Install XenForo from the command line](./install-from-command-line.md): you run one command in a terminal on the server. It suits people who already use a terminal, or who install boards with a script.

XenForo also sells an installation service. See [Request an install or upgrade service](../../account/customer-area/request-a-service.md).

## After you install

- [Set up your first board](../../get-started/set-up-your-first-board.md): create forums and get ready for members
- [Set up outgoing email](../email/set-up-outgoing-email.md): members need email to confirm new accounts and reset passwords
- [Set up friendly URLs](../server/set-up-friendly-urls.md): shorter page addresses, without `index.php?`
- [Set up a server cron job to run jobs](../server/set-up-cron-job.md): run scheduled work on time, even when nobody visits the board
- [Check your server environment](./check-server-environment.md): see the server details XenForo reports
- [Back up your board](../back-up-and-move/back-up.md)

## Related

- [Installation and upgrade problems](../../troubleshooting/installing-and-upgrading/index.md): fixes for errors the installer shows
- [Installing and hosting XenForo](../index.md)
