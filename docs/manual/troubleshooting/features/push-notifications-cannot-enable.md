---
title: Push notifications can't be enabled
description: Fix the administrator's option when it's grayed out or won't save, and the member's button when it says blocked or not supported.
type: troubleshooting
covers:
  - troubleshooting:XF:push-cannot-enable
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

[Push notifications](../../using/notifications/push-notifications.md) show a member's alerts on their phone or computer, even when the board isn't open. Two people turn them on: an [administrator](../../concepts/groups-and-permissions/administrators.md) for the whole board, then each member on each of their devices. This page covers both.

## Before you start

The administrator's option is **Enable push notifications**, in **Setup > Options > User alerts and notifications** in the admin control panel. It needs the **Manage options** admin permission. While one of the first two messages in the table shows above the option, you can't select it. Giving members the permission to use push notifications needs the **Manage user groups** admin permission.

:::note[XenForo Cloud]
On XenForo Cloud, push notifications are on when your board is created, so you're likely to need only the sections for members.
:::

Find what you see here:

| What you see | Who sees it | Go to |
| --- | --- | --- |
| "Enabling push notifications requires the site to be accessible over HTTPS." | Administrator | [Use HTTPS](#use-https) |
| "Enabling push notifications requires PHP to have the following extensions available:" | Administrator | [Install the PHP extensions](#install-the-php-extensions) |
| "Push notifications could not be enabled because VAPID key generation failed." | Administrator | [Fix key generation](#fix-key-generation) |
| **Push notifications blocked** | Member | [Allow notifications in the browser](#allow-notifications-in-the-browser) |
| **Push notifications not supported** | Member | [Use a supported browser](#use-a-supported-browser) |
| No push notification settings in the member's preferences | Member | [Turn the feature on for members](#turn-the-feature-on-for-members) |

## Use HTTPS

Browsers allow push notifications only on secure addresses, which start with `https://`.

1. If your board's address starts with `http://`, ask your host to install an SSL certificate. Then change **Board URL** in **Setup > Options > Basic options** to the `https://` address.
2. Open the admin control panel at its `https://` address, and go back to the option.

If the message is still there, a proxy or content delivery network probably handles HTTPS in front of your server, and XenForo sees the connection behind it as `http://`. Ask your host to make it send the header `X-Forwarded-Proto: https`.

Once the message has gone, select **Enable push notifications**, then **Save**.

## Install the PHP extensions

Push notifications need three PHP extensions: `gmp`, `mbstring` and `openssl`. The message lists the ones that are missing.

1. Ask your host to install them. If you manage the server, see PHP's instructions for [GMP](https://www.php.net/manual/en/book.gmp.php), [mbstring](https://www.php.net/manual/en/book.mbstring.php) and [OpenSSL](https://www.php.net/manual/en/book.openssl.php).
2. Restart PHP, then reload the options page. The message should be gone.
3. Select **Enable push notifications**, then **Save**.

## Fix key generation

:::warning[Unconfirmed]
What usually causes this message hasn't been confirmed. Treat the fix here as the first thing to try.
:::

The first time you turn the option on, XenForo creates a pair of keys, called VAPID keys, that identify your board to browsers' notification services. This message means that PHP couldn't create them.

1. Ask your host to check that PHP's `openssl` extension can create keys. On a Windows server, it needs a [valid `openssl.cnf` file](https://www.php.net/manual/en/openssl.installation.php).
2. Select **Enable push notifications**, then **Save** again. It should save without the message.

## Allow notifications in the browser

**Push notifications blocked** means that the member's browser has been told not to show notifications from your board. XenForo can't change that, so the member does it on their device:

1. Open the browser's settings for the board's address, and set notifications to be allowed or to ask.
2. On the board, reload **Preferences**, in the [account menu](../../using/getting-around/account-menu.md).
3. Select **Enable push notifications**.

The button should change to **Disable push notifications**, and a notification confirms it.

## Use a supported browser

**Push notifications not supported** means that the browser doesn't offer them, or refused to set them up.

1. Open the board at its `https://` address.
2. Update the browser, or try another one.
3. On an iPhone or iPad, [install the board as an app](../../using/getting-around/install-as-an-app.md) and open it from the Home Screen. Apple allows [push notifications only for websites added there](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/).

If every browser says this, check that the file `service_worker.js` is in your board's main folder and opens at `<board-url>/service_worker.js`. If it's missing, upload it again from the same version of XenForo.

## Turn the feature on for members

If a member's **Preferences** page has no **Push notifications** section, check that the administrator's option is on and that the member opened the board at its `https://` address. The member's [user group](../../concepts/groups-and-permissions/user-groups.md) also needs the **Use push notifications** [permission](../../concepts/groups-and-permissions/permissions.md), which a new board doesn't give: see [Set user group permissions](../../running/members/groups-and-permissions/set-user-group-permissions.md). The section should appear when they reload the page.

## If none of these fixed it

Note the exact message, the browser and device, and your XenForo version, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Turn on push notifications](../../running/system/board-settings/turn-on-push-notifications.md): the administrator's steps
- [Get push notifications on your device](../../using/notifications/push-notifications.md): the member's steps
- [View PHP information](../../running/system/logs-and-maintenance/view-php-information.md): which extensions PHP has
