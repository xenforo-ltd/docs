---
title: News feed options
description: The options under Setup > Options > News feed, with what each one controls.
type: reference
covers:
  - option:XF:enableNewsFeed
  - option:XF:newsFeedMaxItems
  - option:XF:newsFeedMessageSnippetLength
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 16
---

These [options](../../concepts/board/options.md) are in the **News feed** group. Administrators change them in the admin control panel at **Setup > Options > News feed**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Enable news feed {#enableNewsFeed}

With this option disabled, viewing the news feed will be completely disabled.

- **Option ID:** `enableNewsFeed`
- **Type:** On or off
- **Default:** On
- **Also in:** **Setup > Options > System and performance**
- **Read more:** [Browse latest activity](../../using/finding-content/latest-activity.md), [Read your news feed](../../using/finding-content/news-feed.md)

## News feed items to fetch with each request {#newsFeedMaxItems}

The maximum number of news feed items to fetch when a user views their news feed. Also controls how many will be cached. Higher numbers require more resources both in terms of storage and processing time.

- **Option ID:** `newsFeedMaxItems`
- **Type:** A whole number from 1 to 50
- **Default:** 15
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Read your news feed](../../using/finding-content/news-feed.md)

## News feed message snippet maximum length {#newsFeedMessageSnippetLength}

When the text of messages is displayed in news feed items, it will be trimmed to the length specified here.

- **Option ID:** `newsFeedMessageSnippetLength`
- **Type:** A whole number from 10 to 250, in characters
- **Default:** 140 characters
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Read your news feed](../../using/finding-content/news-feed.md)
- [Browse latest activity](../../using/finding-content/latest-activity.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
