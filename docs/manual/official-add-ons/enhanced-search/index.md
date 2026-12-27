---
title: XenForo Enhanced Search
description: What the add-on changes compared with XenForo's built-in search, what it needs to run, and when a board is likely to need it.
type: explanation
covers:
  - concept:XFES:enhanced-search
  - acp-navigation:XFES:xfes
replaces:
  - /manual/official-addons/enhanced-search
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo Enhanced Search is an [official add-on](../index.md) that changes what does the searching on your [board](../../concepts/board/index.md). XenForo's built-in search uses the board's own MySQL database. Enhanced Search uses Elasticsearch, a separate program made for searching. Members search in the same way as before, but on a large board they get results faster, and searches can find words that the built-in search ignores. As an administrator, you decide whether your board needs it.

## What changes

Both kinds of search look words up in a [search index](../../concepts/system/search.md), a copy of the board's text arranged for finding words. Enhanced Search keeps its index in Elasticsearch instead of the database, and that makes these differences possible:

| | Built-in search | Enhanced Search |
| --- | --- | --- |
| Short words | Ignores words under three letters, by default | Finds words of any length, such as "TV" |
| Common words, such as "the" | Ignores a fixed list | Ignores none, unless you [choose some](./tuning/configure-text-indexing.md) |
| Other forms of a word | Finds only the word as typed | Can also find "tests" and "testing" from "test", if you [turn on word stemming](./tuning/configure-text-indexing.md) |
| Results in order of relevance | Best match first. Some older boards must [convert their search table](../../installing/maintenance/convert-search-to-innodb.md) for this. | Best match first, [favoring newer content](./tuning/favor-newer-content.md) |
| Suggestions while typing a search | No | Yes, if you [turn them on](./tuning/turn-on-search-suggestions.md) |
| [Similar threads](./similar-threads/index.md) | No | Shown below a [thread](../../concepts/content/threads-and-posts.md), and to members as they type the title of a new one |

What a member can find still depends on their [permissions](../../concepts/groups-and-permissions/permissions.md). Neither kind of search shows someone content they aren't allowed to view.

## When a board needs it

The built-in search needs no setup, and it's enough for many boards. There's no set number of posts at which you have to change. Consider Enhanced Search when:

- searches have become slow as the board has grown
- members often search for short words, such as two-letter abbreviations
- you want search suggestions or similar threads, which the built-in search can't provide

In return, a self-hosted board has another program to run and keep working. While Enhanced Search is on, every search depends on Elasticsearch. If Elasticsearch stops, XenForo doesn't go back to the built-in search by itself, and members get an error instead of results, such as "The search could not be completed. Please try again later." The rest of the board keeps working.

## What it needs

You need an Elasticsearch server, version 7.2.0 or newer, or OpenSearch, a similar program that also works. It can run on the same server as your board or on a different one. XenForo doesn't include it, and installing it needs full (root) access to a server. If your board is on shared hosting, where many customers use one server, ask your host whether you can use Elasticsearch before you buy the add-on. [Elasticsearch requirements](./setup/elasticsearch-requirements.md) has the details.

For a self-hosted board, [buy Enhanced Search for your license](../../account/licenses/buy-add-ons-and-extras.md), then [install it](../../running/system/add-ons/install-official-add-ons.md). Installing it doesn't change how searches work. That happens when you [connect it to Elasticsearch](./setup/connect-to-elasticsearch.md) and turn it on. Elasticsearch then starts with an empty index, so [build the index](./setup/build-the-search-index.md) to make existing content searchable.

You can [turn Enhanced Search off](./setup/turn-enhanced-search-on-or-off.md) and return to the built-in search, even when the Elasticsearch server can't be reached. XenForo updates only the index in use, so each time you switch, rebuild the index you switch to.

:::note[XenForo Cloud]
On XenForo Cloud, Enhanced Search is included in every plan and set up when your board is created. You don't need your own Elasticsearch server.
:::

## Where to find it

In the [admin control panel](../../running/system/admin-control-panel/index.md), go to **Setup > Enhanced search**. You need the **Manage options** [admin permission](../../concepts/groups-and-permissions/administrators.md).

Until you connect a server, this page shows a short introduction and a form for the server's details. The introduction says that Elasticsearch 2.0 is enough, but the add-on refuses anything older than 7.2.0. Once a server is connected, the page shows:

- whether Enhanced Search is on, and the [state of the server](./tuning/check-server-status.md)
- a **Search options** section: how much to favor newer content, and the similar threads settings
- an **Index configuration** section: common words, word stemming and accents

Search suggestions are set somewhere else: **Enable search suggestions**, in **Setup > Options > Search options**. It's hidden until you [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md).

## Guides for Enhanced Search

- [Enhanced Search setup](./setup/index.md): connect to Elasticsearch, build the index and fix connection problems
- [Search index and result tuning](./tuning/index.md): change what searches find and how results are ordered
- [Similar threads](./similar-threads/index.md): choose where they appear, or turn them off in some forums
- [Enhanced Search reference](./reference/index.md): the add-on's options, [cron entries](../../concepts/system/cron-entries.md) (scheduled tasks) and [widgets](../../concepts/board/widgets.md) (blocks of content)

## Related

- [Search and the search index](../../concepts/system/search.md): how search works with or without this add-on
- [Search the board](../../using/finding-content/search-the-board.md): how members search
- [Search returns missing or no results](../../troubleshooting/features/search-results-missing.md)
- [The board is slow](../../troubleshooting/errors/board-is-slow.md): other causes to check first
