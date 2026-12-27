---
title: XenForo Cloud and self-hosted XenForo
description: The differences between a board XenForo hosts for you and one on your own server, to help you choose between them.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

There are two ways to run a XenForo [board](../concepts/board/index.md). With XenForo Cloud, XenForo hosts the board and looks after the server for you. With self-hosted XenForo, you install the software on a web server that you run yourself or rent from a hosting company. This page is for anyone deciding which to buy.

The board itself is the same. Members use it in the same way, and you create [forums](../concepts/forums/index.md), manage members and change its appearance from the same [admin control panel](../running/system/admin-control-panel/index.md). What differs is who does the technical work, what you can reach on the server, and how you pay.

## The differences

| | XenForo Cloud | Self-hosted |
| --- | --- | --- |
| **Payment** | A subscription, paid monthly or yearly, for each board | A one-off price for a [license](../account/licenses/index.md) for each board, plus what you pay for the server |
| **Limits** | Each plan has an allowance of page views and data storage | Whatever your server can handle |
| **Installing** | Done for you when you sign up | [You install it](../installing/install/index.md), or [buy the installation service](../account/customer-area/request-a-service.md) |
| **New versions** | [Installed for you](../xenforo-cloud/software-xenforo-cloud-updates.md). You can choose the hour and delay an upgrade, but not refuse it. | [You upgrade](../installing/upgrade/index.md) when you decide to. The license includes a year of new versions and support, and you pay to extend it. |
| **Backups** | [Made twice a day](../xenforo-cloud/backups/index.md), and you can download them | [You make them](../installing/back-up-and-move/back-up.md) |
| **Media Gallery, Resource Manager and Enhanced Search** (XenForo's main [official add-ons](../official-add-ons/index.md)) | Included | Bought separately. Enhanced Search also needs a separate search program, Elasticsearch. |
| **Other [add-ons](../concepts/board/add-ons.md)** (packages that add features) | [Checked before you can install them](../xenforo-cloud/add-on-approval.md). Some aren't compatible. | You can install any add-on that works with your version of XenForo |
| **Access to the server** | [None](../xenforo-cloud/no-server-file-access.md). You upload images and add-ons in the admin control panel. | Full access to the files, the database and [`config.php`](../installing/config/index.md), XenForo's settings file |
| **Address** | An address on one of XenForo's domains, such as `example.community.forum`, or [your own domain](../xenforo-cloud/subscription/connect-your-own-domain.md) | Your own domain |

The prices, and the allowances of each Cloud plan, are at [xenforo.com/purchase](https://xenforo.com/purchase/). If a Cloud board goes over its allowance, XenForo tells you. If that continues after a second month, it moves you to the next plan that fits.

## When XenForo Cloud suits you

XenForo Cloud suits you if nobody on your team looks after servers, or if you'd rather spend the time on your community. Backups, security updates and the server that sends your email are XenForo's job. You need only a web browser.

In exchange, you have less control. You can't edit files on the server or run commands on it. An add-on that needs either may not work.

## When self-hosting suits you

Self-hosting suits you if you, or someone you can rely on, can manage a web server. You need to be comfortable uploading files, creating a database, and restoring a backup when something goes wrong. Check that your server meets the [server requirements](../installing/install/server-requirements.md) before you buy.

In return, you decide which add-ons run, when to upgrade and how the server is set up. If you stop paying for support and updates, the board keeps working on the version you have. A Cloud board ends when its subscription does.

## Changing your mind later

You can move in either direction. Your content belongs to you in both cases.

- [Move your board to XenForo Cloud](../xenforo-cloud/subscription/move-a-board-to-cloud.md): XenForo does this for a fee.
- [Move off XenForo Cloud](../installing/back-up-and-move/move-off-cloud.md): you download a backup, buy a license and set the board up on your server. Do it before the subscription ends, because the board's data is deleted then.

Neither move is automatic, so choose with care. You can look at XenForo itself in a [demo](./try-a-demo.md) before you decide.

## Related

- [Sign up for XenForo Cloud](../xenforo-cloud/subscription/sign-up.md)
- [Buy a self-hosted license](../account/licenses/buy-a-license.md)
- [The control panel on XenForo Cloud](../xenforo-cloud/how-cloud-changes-the-admin-control-panel.md): the settings that differ on a Cloud board
- [Set up your first board](./set-up-your-first-board.md): what to do once you have a board
