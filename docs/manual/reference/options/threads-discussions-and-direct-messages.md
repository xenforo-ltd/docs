---
title: Threads, discussions and direct messages options
description: The options under Setup > Options > Threads, discussions and direct messages, with what each one controls.
type: reference
covers:
  - option:XF:discussionPreview
  - option:XF:discussionRssContentLength
  - option:XF:discussionsPerPage
  - option:XF:emailConversationIncludeMessage
  - option:XF:emailWatchedThreadIncludeMessage
  - option:XF:lastPageLinks
  - option:XF:pollMaximumResponses
  - option:XF:readMarkingDataLifetime
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 25
---

These [options](../../concepts/board/options.md) are in the **Threads, discussions and direct messages** group. Administrators change them in the admin control panel at **Setup > Options > Threads, discussions and direct messages**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Discussions per page {#discussionsPerPage}

This controls the maximum number of discussions (such as threads) that will be shown on one page.

- **Option ID:** `discussionsPerPage`
- **Type:** A whole number from 5 to 100
- **Default:** 20
- **Read more:** [Read a thread list](../../using/forums/read-a-thread-list.md), [Threads and posts](../../concepts/content/threads-and-posts.md)

## Maximum last page links {#lastPageLinks}

If a discussion spans multiple pages, the last few pages are displayed on the discussion list. Set the maximum number of pages to show here. Set the number to 0 to disable this feature.

- **Option ID:** `lastPageLinks`
- **Type:** A whole number, 0 or more
- **Default:** 3
- **Read more:** [Read a thread list](../../using/forums/read-a-thread-list.md)

## Enable discussion preview {#discussionPreview}

If enabled, a discussion/thread preview will appear when hovering over the title.

- **Option ID:** `discussionPreview`
- **Type:** On or off
- **Default:** On
- **Read more:** [Read a thread list](../../using/forums/read-a-thread-list.md)

## Discussion content RSS snippet length {#discussionRssContentLength}

The maximum number of characters of content to include in RSS feeds. Note that this includes any BB code mark up used in the message. 0 will disable content from being included in RSS feeds.

- **Option ID:** `discussionRssContentLength`
- **Type:** A whole number, 0 or more, in characters
- **Default:** 500 characters
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Subscribe with RSS](../../using/getting-around/subscribe-with-rss.md)

## Maximum number of poll choices {#pollMaximumResponses}

This will limit the number of choices that can be given as responses to a poll.

- **Option ID:** `pollMaximumResponses`
- **Type:** A whole number, 0 or more
- **Default:** 10
- **Read more:** [Add a poll](../../using/posting/add-a-poll.md)

## Read marking data lifetime {#readMarkingDataLifetime}

This is the number of days to maintain read marking data (such as for threads and forums). Data older than this will always be seen as read.

- **Option ID:** `readMarkingDataLifetime`
- **Type:** A whole number from 1 to 365, in days
- **Default:** 30 days
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Mark forums as read](../../using/forums/mark-forums-read.md)

## Include full message text in watched thread/forum notification emails. {#emailWatchedThreadIncludeMessage}

With this option enabled, notification emails sent to users watching threads/forums will contain the full text of the message about which they are being notified. With this option disabled, they will need to visit the forum to read the message.

- **Option ID:** `emailWatchedThreadIncludeMessage`
- **Type:** On or off
- **Default:** On
- **Also in:** **Setup > Options > Email options**
- **Read more:** [Watch a thread](../../using/notifications/watch-a-thread.md)

## Include full message text in direct message notification emails. {#emailConversationIncludeMessage}

With this option enabled, notification emails sent to direct message recipients will contain the full text of the message about which they are being notified. With this option disabled, they will need to visit the forum to read the message.

- **Option ID:** `emailConversationIncludeMessage`
- **Type:** On or off
- **Default:** On
- **Also in:** **Setup > Options > Email options**
- **Read more:** [Choose which emails you receive](../../using/notifications/email-preferences.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Read a thread list](../../using/forums/read-a-thread-list.md)
- [Subscribe with RSS](../../using/getting-around/subscribe-with-rss.md)
- [Choose which emails you receive](../../using/notifications/email-preferences.md)
- [Watch a thread](../../using/notifications/watch-a-thread.md)
- [Mark forums as read](../../using/forums/mark-forums-read.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
