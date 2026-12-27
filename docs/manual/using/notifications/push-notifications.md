---
title: Get push notifications on your device
description: Receive notifications on your device even when the board is not open, and turn them off again.
type: how-to
covers:
  - feature:XF:push-notifications
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Push notifications show your [alerts](./read-your-alerts.md) and new [direct messages](../direct-messages/index.md) on your phone or computer, even when the board isn't open. Any member can turn them on if the board offers them. You do it separately in each browser on each device you use.

## Before you start

- Log in to the board on the device where you want the notifications.
- On an iPhone or iPad, first [install the board as an app](../getting-around/install-as-an-app.md) and open it from the Home Screen. Apple allows [push notifications only for websites added there](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/).

## Steps

1. Select the bell at the top of the page, then **Preferences** at the bottom of the menu.
2. Scroll down to **Push notifications**. If it isn't there, the board doesn't offer them to you, and only its administrators can change that.
3. Select **Enable push notifications**.
4. When your browser asks whether the board can send notifications, allow it.
5. If you don't want a push notification for each new direct message, clear **Receive push notification when a new direct message is received**, then select **Save**. This applies to all your devices.

The board may also offer push notifications in a message at the bottom of the page. Selecting **enable push notifications** there does the same as steps 1 to 3. If you close the message, you can choose **Ask me another time** or **Never ask again**.

To choose which alerts become push notifications, see [Choose your alerts](./alert-preferences.md).

## Check that it worked

The button changes to **Disable push notifications**, and a notification arrives titled "Push notifications enabled successfully at" and the board's name.

If the button says **Push notifications blocked** or **Push notifications not supported**, see [Push notifications can't be enabled](../../troubleshooting/features/push-notifications-cannot-enable.md).

## Undo the change

On the same device and in the same browser, go back to **Preferences** and select **Disable push notifications**. Your other devices aren't affected, and you still get your alerts on the board.

Logging out also stops push notifications on that device. After you log in again, check the button in **Preferences**: if it says **Enable push notifications**, select it to turn them back on.

## Related

- [Choose which emails you receive](./email-preferences.md)
- [Turn on push notifications](../../running/system/board-settings/turn-on-push-notifications.md): for administrators, how to offer them on your board
