---
title: Installing and hosting XenForo
description: Install, upgrade, back up, move and configure a self-hosted XenForo board on your own server.
type: explanation
covers: []
replaces:
  - /manual/installing-and-upgrading
  - /manual/installing-and-upgrading/install-upgrade
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it, and read about [XenForo Cloud](../xenforo-cloud/index.md) instead.
:::

A self-hosted [board](../concepts/board/index.md) runs XenForo on a web server that you run yourself or rent from a hosting company (your host). You buy a [license](../account/licenses/index.md), download the software and look after the server side: installing, upgrades, backups and server settings. These pages are for the administrator who does that work. If you haven't decided whether to run your own server, read [XenForo Cloud and self-hosted XenForo](../get-started/cloud-or-self-hosted.md) first.

## Install or upgrade XenForo

Install XenForo if you don't have a board yet. If you already run XenForo and want a newer version, upgrade it instead.

- [XenForo installation](./install/index.md): check your server, then install XenForo
- [Upgrades](./upgrade/index.md): move an existing board to a newer version
- [Request an install or upgrade service](../account/customer-area/request-a-service.md): have XenForo do the work, if you've bought the service

## Protect and move your board

- [Backups and moving your board](./back-up-and-move/index.md): back up, restore, move to another server or address, and make a test copy
- [Switch from other forum software](./back-up-and-move/switch-from-other-software.md)

## Set up the server

- [Server setup](./server/index.md): friendly URLs, the server cron job, caching and image processing
- [Email setup](./email/index.md): send email from your board, and handle email that bounces
- [The config.php file](./config/index.md): the settings that XenForo reads from a file on the server

## Look after the server

- [Server maintenance](./maintenance/index.md): check XenForo's files and convert older database tables
- [The command line](./command-line/index.md): run XenForo's tools from a terminal

## Related

- [Installation and upgrade problems](../troubleshooting/installing-and-upgrading/index.md)
- [Running your board](../running/index.md): the tasks you do in the admin control panel once XenForo is installed
- [Get help with XenForo](../get-started/get-help.md)
