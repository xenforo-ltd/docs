---
title: Search and the search index
description: How XenForo search works with its built-in MySQL search index, what's indexed, when to rebuild it, and how Enhanced Search replaces it.
type: explanation
covers:
  - concept:XF:search
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Members search the board to find [threads and posts](../content/threads-and-posts.md) by the words in them. XenForo doesn't read through every post for each search. It looks the words up in the search index, a separate copy of the board's text that's arranged for finding words. Administrators need to know about the index because a search finds only what's in it, and because the index sometimes has to be rebuilt.

## What the index holds

The index covers:

- threads and posts, including the [tags](../../using/finding-content/browse-tags.md) on a thread
- [profile posts](../../using/profiles/post-on-profiles.md) and the comments on them
- [direct messages](../../using/direct-messages/index.md), which only the people in the conversation can find
- [page nodes](../forums/index.md), which are single pages of an administrator's own content in the board's structure

[Media Gallery](../../official-add-ons/media-gallery/index.md) adds albums, media and comments, and [Resource Manager](../../official-add-ons/resource-manager/index.md) adds resources and their updates. Other [add-ons](../board/add-ons.md) can add their own content. The text inside attached files, such as PDFs, isn't indexed.

XenForo keeps the index up to date as people post, edit and delete. When many posts change at once, such as when a moderator merges two large threads, a [background job](./background-jobs.md) updates the index, so results can be out of date for a short time.

## What a search finds

By default, the index is part of the board's MySQL database, and MySQL does the searching. XenForo takes up to 200 matches and leaves out anything the member doesn't have [permission](../groups-and-permissions/permissions.md) to view, so two members can get different results from the same search. The **Maximum number of search/find new results** option, in **Setup > Options > Search options**, sets the limit.

Three things can make a result list different from what you expect:

- **Short words are ignored.** With the default settings, a word needs at least three letters.
- **Common words are ignored**, such as "the" and "about". If a search has other words in it, XenForo continues without the ignored ones and says which they were: "The following words were not included in your search because they are too short, too long, or too common". If it has no other words, XenForo doesn't search, and says "The search could not be completed because the search keywords were too short, too long, or too common."
- **Results are reused for an hour.** Someone who repeats the same search within an hour gets the same list, without anything posted since. Administrators and moderators always get fresh results.

Members can order results by **Relevance** (best match first) or **Date** when the index uses InnoDB, the kind of MySQL table that XenForo sets up on new boards. If your board offers only date order, its index uses an older kind, MyISAM. [Convert the search tables to InnoDB](../../installing/maintenance/convert-search-to-innodb.md) adds relevance.

## When to rebuild the index

Because XenForo updates the index itself, you only need to rebuild it when content exists but isn't in the index, or when the way it's indexed has changed:

- after [importing content](../../official-add-ons/importers/index.md) from other forum software, because imported content isn't added to the index
- after turning [Enhanced Search](../../official-add-ons/enhanced-search/index.md) on or off
- after changing the minimum word length in MySQL and in XenForo's **Search minimum word length** option (also in **Search options**), which should match each other
- when searches miss threads or posts that you know exist

A rebuild reads all the content again, so it can take a long time on a large board. Members can keep searching while it runs. If you choose to empty the index first, searches find only what has been indexed again so far. [Rebuild the search index](../../running/system/logs-and-maintenance/rebuild-the-search-index.md) has the steps.

## Enhanced Search

XenForo Enhanced Search is an official add-on that replaces the MySQL index with one held in Elasticsearch, a separate program made for searching. Members search in the same way, but XenForo then:

- can find shorter words, and lets you choose which common words to ignore
- can match different forms of a word, so that "test" also finds "tests" and "testing" (called stemming)
- can suggest results while a member types

Only one index is in use at a time. While Enhanced Search is on, the MySQL index isn't updated, so it needs a rebuild if you go back to it. A self-hosted board needs its own Elasticsearch server.

:::note[XenForo Cloud]
On XenForo Cloud, Enhanced Search is set up for you when your board is created.
:::

## Who can search

Members need the **Search** permission, which is one of the [general permissions](../../reference/permissions/general.md). To turn search off for everyone, go to **Setup > Options > Search options** and turn off **Enable search engine**.

This page is about the search that members use on the board. The admin control panel has its own search: see [Search the admin control panel](../../running/system/admin-control-panel/search-the-admin-control-panel.md).

## Related

- [Search the board](../../using/finding-content/search-the-board.md): how members search
- [Rebuild the search index](../../running/system/logs-and-maintenance/rebuild-the-search-index.md)
- [Search returns missing or no results](../../troubleshooting/features/search-results-missing.md)
- [Search options](../../reference/options/search.md): every search setting
- [XenForo Enhanced Search](../../official-add-ons/enhanced-search/index.md)
