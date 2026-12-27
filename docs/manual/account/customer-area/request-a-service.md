---
title: Request an install or upgrade service
description: Send XenForo the server details it needs to carry out an installation or upgrade service you have bought.
type: how-to
covers:
  - customer-area:XF:services
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

XenForo sells two services for a self-hosted [board](../../concepts/board/index.md), which is one on your own server: a XenForo representative [installs XenForo](../../installing/install/index.md) for you, or [upgrades it](../../installing/upgrade/index.md) to the latest version. Buying one doesn't start the work. You then send XenForo the details of your server from the [customer area](./index.md) on xenforo.com. Only the customer who holds the [license](../licenses/index.md) can do this.

:::note[XenForo Cloud]
On XenForo Cloud, you don't need either service. XenForo sets up your board when you sign up, and you [schedule its upgrades](../../xenforo-cloud/subscription/schedule-upgrades.md) in the customer area.
:::

## Before you start

- For an upgrade, [back up your board](../../installing/back-up-and-move/back-up.md).
- Buy the service: see [Buy add-ons and extras for a license](../licenses/buy-add-ons-and-extras.md).
- Your license's period of support and updates must not have ended. If it has, [renew it](../licenses/renew-support-and-updates.md) first.
- Check that your server meets the [server requirements](../../installing/install/server-requirements.md). The installation service doesn't include setting up server software such as PHP or MySQL.
- Collect the login details for your server. Your hosting company can give you many of them.

## Steps

1. Log in to the [customer area](https://xenforo.com/customers/).
2. In the **Licenses** section, find the license you bought the service for. If you have 15 or more licenses, select the arrow beside the license to see its details.
3. Select **Submit installation request** or **Submit upgrade request**. If you bought both for the same license, only the installation is shown until it's complete.
4. Fill in the form with the details of your board and how to log in to it. If you don't know what to enter in a box, leave it blank unless it's marked **Required**, and XenForo will help you find it.
5. Select **Save**. XenForo opens a support ticket for the work and takes you to it.

:::warning
Send the form only once. Until XenForo marks the work as complete, the license keeps saying you have a pending service, and the ticket has a link for updating the details. Don't use either one: both open an empty form, and saving it creates a second ticket.
:::

## Check that it worked

The ticket's title starts with "XenForo service request", and its message gives your board's title and address. The logins you entered aren't shown in it. XenForo emails you a copy, and again whenever a staff member replies.

## Undo the change

You can't withdraw or edit a request after you send it. To change a detail or stop the work, [reply to the ticket](./view-support-tickets.md). Put passwords in the **Sensitive data** box, so they don't appear in the ticket history.

When the work is finished, change any passwords you gave XenForo.

## Related

- [View and reply to support tickets](./view-support-tickets.md)
- [Install XenForo in your browser](../../installing/install/install-in-browser.md): do it yourself
- [Upgrade XenForo in your browser](../../installing/upgrade/upgrade-in-browser.md): do it yourself
