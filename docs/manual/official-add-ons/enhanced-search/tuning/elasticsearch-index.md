---
title: The Elasticsearch index
description: What the index holds, why existing content must be indexed and which changes need a rebuild.
type: explanation
covers:
  - concept:XFES:search-index
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

When your board uses [XenForo Enhanced Search](../index.md), searches look in an index held by Elasticsearch, a separate search program. The index is a copy of your board's text, arranged for finding words. A search finds only what's in the index, so an administrator needs to know when it has to be rebuilt.

## What the index holds

The index has one entry, which Elasticsearch calls a document, for each item that can be searched:

- each [thread](../../../concepts/content/threads-and-posts.md), together with its first post
- each reply in a thread
- each [profile post](../../../using/profiles/post-on-profiles.md), and each comment on one
- each [direct message](../../../using/direct-messages/index.md), and each reply to it
- each page node, a [page of your own content](../../../concepts/forums/index.md) in the board's structure

[Add-ons](../../../concepts/board/add-ons.md) can add more, such as media from [Media Gallery](../../media-gallery/index.md) and resources from [Resource Manager](../../resource-manager/index.md).

A document has the item's title and text, its author and date, and details used to narrow a search, such as the [forum](../../../concepts/forums/index.md), [prefix](../../../concepts/content/thread-prefixes.md) and [tags](../../../using/finding-content/browse-tags.md).

The threads and posts themselves stay in your board's database. Deleting the index doesn't delete any content: XenForo can build it again from the database. For the same reason, the index isn't a backup.

## How it stays up to date

While Enhanced Search is on, XenForo updates the index as people post, edit and delete. If Elasticsearch can't be reached or refuses an update, XenForo saves the update and tries again within about 10 minutes, then after 1, 2, 4, 8 and 16 more hours. If the last try fails, XenForo gives up on that update and records it in the [server error log](../../../running/system/logs-and-maintenance/review-server-error-log.md). That item stays missing or out of date in searches until it's next edited, or you rebuild the index.

These tries are made by the **XFES: Reindex** [cron entry](../../../concepts/system/cron-entries.md), one of XenForo's scheduled tasks.

## Why existing content needs indexing

A new index is empty. Connecting to Elasticsearch doesn't copy anything into it, and from then on XenForo adds only what's posted or changed. Older threads can't be found until you [build the index](../setup/build-the-search-index.md), which reads all the board's content and adds it.

Turning Enhanced Search off and on again leaves a gap too. XenForo updates only the index in use, so anything posted while Enhanced Search was off is missing from Elasticsearch.

## Which changes need a rebuild

A rebuild adds all the content again. It fills the index in use, so turn Enhanced Search on first. [Build the Elasticsearch index](../setup/build-the-search-index.md) has the steps.

| Change | Rebuild? |
| --- | --- |
| [Turning Enhanced Search on](../setup/turn-enhanced-search-on-or-off.md) | Yes |
| Connecting to a different server or index | Yes, unless that index is already complete |
| [Optimizing the index](./optimize-the-index.md) | Yes, because this empties it |
| Changing [how text is indexed](./configure-text-indexing.md) | Yes, because existing documents keep the old settings |
| [Turning on search suggestions](./turn-on-search-suggestions.md) | Yes, after optimizing the index |
| [Importing content](../../importers/index.md) from other forum software | Yes, because imported content isn't indexed |
| Changing [how much newer content is favored](./favor-newer-content.md) | No |
| Changing the [similar threads](../similar-threads/index.md) settings | No |

## When the index needs optimizing

The index also has a structure: the list of details it holds, and the kind of value each one is. The structure XenForo needs can change, for example when you turn search suggestions on or off, or add an add-on whose content can be searched. The structure of an existing index doesn't change to match. XenForo compares the two, and when they differ, **Setup > Enhanced search** shows **Optimization required** as **Yes**. [Optimizing the index](./optimize-the-index.md) replaces it with an empty one that has the right structure.

## Related

- [Build the Elasticsearch index](../setup/build-the-search-index.md)
- [Check the Elasticsearch server status](./check-server-status.md): see how many documents the index has
- [Search and the search index](../../../concepts/system/search.md): the index that XenForo uses without Enhanced Search
- [Search returns missing or no results](../../../troubleshooting/features/search-results-missing.md)
- [Enhanced Search cron entries](../reference/cron-entries.md)
