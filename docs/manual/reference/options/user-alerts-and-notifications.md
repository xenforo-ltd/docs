---
title: User alerts and notifications options
description: The options under Setup > Options > User alerts and notifications, with what each one controls.
type: reference
covers:
  - option:XF:alertExpiryDays
  - option:XF:alertsPerPage
  - option:XF:alertsPopupExpiryDays
  - option:XF:conversationPopupExpiryHours
  - option:XF:displayVisitorCount
  - option:XF:enablePush
  - option:XF:userMentionKeepAt
replaces: []
verified: ""
sidebar_position: 26
---

These [options](../../concepts/board/options.md) are in the **User alerts and notifications** group. Administrators change them in the admin control panel at **Setup > Options > User alerts and notifications**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Enable push notifications {#enablePush}

If enabled, a user will be able to subscribe to receive their alerts via devices which are compatible with the Push API. Users will only be able to enable push notifications if they are using a compatible device. This is supported by most modern browsers.

**Note:** You can only enable this option if you have the [`gmp`](https://secure.php.net/manual/en/book.gmp.php), [`mbstring`](https://secure.php.net/manual/en/book.mbstring.php) and [`openssl`](https://secure.php.net/manual/en/book.openssl.php) extensions enabled and have HTTPS enabled.

- **Option ID:** `enablePush`
- **Type:** Its own control, saved as on or off
- **Default:** Off
- **Also in:** **Setup > Options > PWA options**
- **Read more:** [Get push notifications on your device](../../using/notifications/push-notifications.md), [Turn on push notifications](../../running/system/board-settings/turn-on-push-notifications.md), [Make the board installable as an app](../../running/system/board-settings/make-the-board-installable.md)

## Days to retain viewed alerts {#alertExpiryDays}

User alerts will disappear from the alerts list this many days after being viewed. Unviewed alerts will automatically expire after 30 days.

- **Option ID:** `alertExpiryDays`
- **Type:** A whole number, 0 or more, in days
- **Default:** 4 days
- **Read more:** [Read your alerts](../../using/notifications/read-your-alerts.md)

## Alerts per-page {#alertsPerPage}

Controls how many alerts are shown on each page of users' full alert list.

- **Option ID:** `alertsPerPage`
- **Type:** A whole number, 1 or more
- **Default:** 30
- **Read more:** [Read your alerts](../../using/notifications/read-your-alerts.md)

## Days to retain viewed alerts in popup {#alertsPopupExpiryDays}

The alert popup will show all unviewed alerts, plus any viewed alerts that were viewed within the time frame (in days) before now. Note that the total amount shown in this popup is limited to no more than 25.

- **Option ID:** `alertsPopupExpiryDays`
- **Type:** A whole number, 1 or more, in days
- **Default:** 7 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Mark alerts read or unread](../../using/notifications/mark-alerts-read.md)

## Hours to retain read direct messages in popup {#conversationPopupExpiryHours}

The direct messages popup will show all messages with unread replies, plus any read messages whose most recent replies fall within the time frame (in hours) before now.

- **Option ID:** `conversationPopupExpiryHours`
- **Type:** A whole number, 1 or more, in hours
- **Default:** 72 hours
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Read and reply to direct messages](../../using/direct-messages/read-and-reply.md)

## Display visitor count {#displayVisitorCount}

When a logged in user has unread direct messages or unviewed alerts, the total count can be displayed in the user's browser tab before the title, or an indicator displayed on the favicon, or both.

- **Option ID:** `displayVisitorCount`
- **Type:** One of: Disable; Count in title; Indicator on icon; Count in title and indicator on icon
- **Default:** Count in title and indicator on icon
- **Read more:** [See who is online](../../using/profiles/whos-online.md)

## Keep @ character with user mentions {#userMentionKeepAt}

The @ character is used to initiate user mentions. If this option is disabled, successful user mentions will remove this character.

- **Option ID:** `userMentionKeepAt`
- **Type:** On or off
- **Default:** On
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Mention a member](../../using/editor/mention-a-member.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Read your alerts](../../using/notifications/read-your-alerts.md)
- [Make the board installable as an app](../../running/system/board-settings/make-the-board-installable.md)
- [Turn on push notifications](../../running/system/board-settings/turn-on-push-notifications.md)
- [See who is online](../../using/profiles/whos-online.md)
- [Mark alerts read or unread](../../using/notifications/mark-alerts-read.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
