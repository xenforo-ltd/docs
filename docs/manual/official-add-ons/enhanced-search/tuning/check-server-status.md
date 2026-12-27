---
title: Check the Elasticsearch server status
description: See the server version, document counts, index size, memory and search times.
type: how-to
covers:
  - acp-task:XFES:monitor-status
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Elasticsearch is the separate program that does the searching when your board uses [XenForo Enhanced Search](../index.md). Check its status when searches fail, are slow or miss content, or to see whether a rebuild of the [index](./elasticsearch-index.md) has added everything. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md). Looking at the status changes nothing.

## Before you start

Enhanced Search must be [connected to an Elasticsearch server](../setup/connect-to-elasticsearch.md). Until it is, the page shows a form for the server's details instead of its status.

:::note[XenForo Cloud]
On XenForo Cloud, Enhanced Search is set up for you when your board is created.
:::

## Steps

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Setup > Enhanced search**.

2. Read any message at the top of the page:
   - "Enhanced search is not currently enabled. Searches are not using it." means that your board is using XenForo's built-in search. You can [turn Enhanced Search on](../setup/turn-enhanced-search-on-or-off.md).
   - "The Elasticsearch server could not be reached. Please check that the server is running." means that XenForo got no usable answer. See [Elasticsearch connection and indexing errors](../setup/connection-and-indexing-errors.md).
   - "Your Elasticsearch version does not meet our requirements." means that the server needs upgrading. See [Your Elasticsearch version is too old](../setup/elasticsearch-version-too-old.md).

3. Read the status rows:

   | Row | What it shows |
   | --- | --- |
   | **Enabled** | Whether searches use Elasticsearch |
   | **Elasticsearch server** | The address XenForo connects to. A password is hidden. |
   | **Version** | The server's version. For OpenSearch, a similar program, the first number is always 7.10.2, the Elasticsearch version that XenForo treats it as. The real version is in the parentheses. |
   | **Stats** | Figures for your board's index, explained below |
   | **Optimization required** | If this is **Yes**, [optimize the index](./optimize-the-index.md) |

4. Read the figures in **Stats**. They come from Elasticsearch itself:

   | Figure | What it shows |
   | --- | --- |
   | **Documents** | How many items are in the index, with its size on disk in parentheses. A thread and its first post count as one item, and each reply is another. |
   | **Index updates** | How many times an item has been added to the index or updated |
   | **Searches** | How many searches Elasticsearch has run on the index, with the average time in milliseconds (thousandths of a second) |
   | **Allocated memory** | The memory that Elasticsearch reports for the index |

If the server responds but there's no **Stats** row, the index probably doesn't exist yet. **Optimization required** then says **Yes**, and [optimizing](./optimize-the-index.md) creates the index.

## Check that it worked

On a healthy board, there's no message at the top, **Enabled** says **Yes**, **Optimization required** says **No**, and **Documents** is roughly the number of posts on your board plus its other searchable content. If **Documents** is far lower, [build the index](../setup/build-the-search-index.md).

## Related

- [The Elasticsearch index](./elasticsearch-index.md): what a document is, and when to rebuild
- [Search returns missing or no results](../../../troubleshooting/features/search-results-missing.md)
- [The board is slow](../../../troubleshooting/errors/board-is-slow.md)
- [Elasticsearch requirements](../setup/elasticsearch-requirements.md)
