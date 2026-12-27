---
title: Turn on push notifications
description: Let members get their alerts on a phone or computer when the board isn't open, and give them the permission they need.
type: how-to
covers:
  - acp-task:XF:turn-on-push-notifications
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Push notifications show a member's [alerts](../../../using/notifications/read-your-alerts.md) on their phone or computer, even when your [board](../../../concepts/board/index.md) isn't open. They're off on a self-hosted board until an administrator turns them on. Each member then chooses whether to get them on each device. To turn them on, you need two [admin permissions](../../../concepts/groups-and-permissions/administrators.md): **Manage options** and **Manage user groups**.

## Before you start

- The board's address must start with `https://`.
- Your server needs the PHP extensions `gmp`, `mbstring` and `openssl`. If one is missing, XenForo names it on the options page, and your host can add it.

:::note[XenForo Cloud]
On XenForo Cloud, the option is already on when your board is created. You only need to check the permission.
:::

## Steps

### Turn on the option

1. In the [admin control panel](../admin-control-panel/index.md), go to **Setup > Options > User alerts and notifications**.
2. Select **Enable push notifications**. If you can't select it, a message above it says what's missing: see [Push notifications can't be enabled](../../../troubleshooting/features/push-notifications-cannot-enable.md).
3. Select **Save**.

### Give members the permission

Members also need a [permission](../../../concepts/groups-and-permissions/permissions.md), and on a new board they don't have it. Give it to **Registered**, the [user group](../../../concepts/groups-and-permissions/built-in-user-groups.md) every member belongs to:

1. Go to **Groups & permissions > Permissions > User group permissions**, then select **Registered**.
2. Under **General permissions**, set **Use push notifications** to **Yes**.
3. Select **Save**.

## Check that it worked

1. Log in to the board in a browser that you haven't set up for its notifications before. A message at the bottom of the page asks you to enable push notifications.
2. Select **enable push notifications** in the message, then allow notifications when the browser asks.

You should get a notification titled "Push notifications enabled successfully at" and your board's title. If the message at the bottom doesn't appear, go to **Preferences** in the [account menu](../../../using/getting-around/account-menu.md) and look for **Push notifications** near the end. If that isn't there either, check the permission.

Members see the same message, and can answer it or close it. [Get push notifications on your device](../../../using/notifications/push-notifications.md) has the steps for them.

## Undo the change

Clear **Enable push notifications** and save. Members still get their alerts on the board. To stop push notifications for one user group only, set its permission to **Never** instead.

## Related

- [Push notifications can't be enabled](../../../troubleshooting/features/push-notifications-cannot-enable.md)
- [Make the board installable as an app](./make-the-board-installable.md)
- [User alerts and notifications options](../../../reference/options/user-alerts-and-notifications.md): the other options on the same page
