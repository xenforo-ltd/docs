---
title: Favor newer content in search results
description: Set how strongly recent posts are ranked above older ones when members search by relevance, using a half-life in days.
type: how-to
covers:
  - acp-task:XFES:recency-relevance
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

When members order search results by relevance, [XenForo Enhanced Search](../index.md) ranks each [thread and post](../../../concepts/content/threads-and-posts.md) by how well it matches and by how recent it is. How much the date counts is set by the half-life: the number of days after which content scores half as much as identical content posted now. This is on by default, with a half-life of 365 days. Shorten it if old answers crowd out current ones, or lengthen it or turn it off if your board's older content is as useful as its newer content.

You need to be an [administrator](../../../concepts/groups-and-permissions/administrators.md) with the **Manage options** admin permission.

## Before you start

- [Connect XenForo to Elasticsearch](../setup/connect-to-elasticsearch.md). The settings aren't shown until you do, and they have no effect while Enhanced Search is turned off. On XenForo Cloud, it's already connected.
- Note the current half-life. XenForo doesn't keep the old number when you change it or turn the setting off.

## Steps

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Setup > Enhanced search** and find the **Search options** section.
2. Select **Enable recency-weighted relevance searches**. To rank by how well the words match and ignore the date, clear it instead and skip the next step.
3. In **Half-life**, enter a number of days. A smaller number favors newer content more strongly.
4. Select **Save** at the bottom of that section.

The change applies to the next search. You don't need to rebuild the index.

### Choose a half-life

The score halves again with each half-life that passes. This table shows how much of its score content keeps:

| Age of the content | Half-life of 30 days | Half-life of 365 days | Half-life of 1,095 days |
| --- | --- | --- | --- |
| 30 days | 50% | 94% | 98% |
| 1 year | Almost none | 50% | 79% |
| 3 years | Almost none | 13% | 50% |

An old post can still come first if it matches much better than the newer ones. Age is counted from when the content was posted. A reply posted today to an old thread counts as new, but the thread's first post keeps its original age.

The setting also affects [search suggestions](./use-search-suggestions.md) and [similar threads](../similar-threads/index.md). It doesn't affect searches ordered by date.

## Check that it worked

Before and after the change, [search the board](../../../using/finding-content/search-the-board.md) for a word that's in both old and recent threads, with **Order by** set to **Relevance**. With a shorter half-life, recent content moves up the list.

Search as an administrator or moderator, because other members who repeat a search within an hour get the same list as before.

## Undo the change

Go back to **Setup > Enhanced search**, enter the half-life you noted, and select **Save**. The original settings are **Enable recency-weighted relevance searches** selected and a half-life of 365 days.

## Related

- [Search by relevance](./search-by-relevance.md): what members see
- [Configure how text is indexed](./configure-text-indexing.md): change which words match
- [Enhanced Search options](../reference/options.md)
