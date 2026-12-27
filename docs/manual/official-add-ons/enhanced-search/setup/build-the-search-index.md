---
title: Build the Elasticsearch index
description: Copy your board's existing content into Elasticsearch, so that searches find it after you turn on or change Enhanced Search.
type: how-to
covers:
  - acp-task:XFES:rebuild-index
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

When your board uses [XenForo Enhanced Search](../index.md), searches look in an [index](../tuning/elasticsearch-index.md): a copy of your board's text, held on an Elasticsearch server. XenForo adds new posts to it by itself, but you must build it once for everything that's already there. Do that after you turn Enhanced Search on, whenever the **Enhanced search** page says "you must now rebuild the search index", and after [importing](../../importers/index.md) or restoring a board. You need to be an administrator with the **Rebuild caches** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Connect XenForo to Elasticsearch](./connect-to-elasticsearch.md), and check that **Enabled** says "Yes" at **Setup > Enhanced search**. While it says "No", a rebuild fills the MySQL index instead. On XenForo Cloud, this is set up for you.
- Choose a quiet time. On a large board, a rebuild can take hours. Members can use the board while it runs, but searches find only what's in the index so far.

## Steps

On a self-hosted board, the command line suits a large board better, because nothing depends on a browser page staying open.

### In the admin control panel

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Tools > Data maintenance > Rebuild caches**.

2. Under **Rebuild search index**, leave **Content type** on **(All)**.

3. Leave **Delete the index before rebuilding** clear, unless searches find things that no longer exist. If you select it, XenForo deletes the Elasticsearch index and creates an empty one with the same settings. It has no effect if you chose one content type.

   :::warning
   Don't select it if another board uses the same index name on this server. It deletes that board's index too.
   :::

4. Select **Rebuild now**, and keep the page open until it says "Cache rebuilt successfully."

### From the command line

[Run this command](../../../installing/command-line/use-the-command-line.md) in your board's folder on the server:

```bash
php cmd.php xf-rebuild:search
```

To delete the index first, add `--truncate`. As in the admin control panel, don't do this if another board uses the same index name on this server.

## Check that it worked

Go to **Setup > Enhanced search**. Next to **Stats**, **Documents** shows how many items are in the index. Then search the board for a word from an old thread. The thread is in the results.

If the rebuild stops with "An error was triggered while indexing. See the XenForo error log for details.", see [Elasticsearch connection and indexing errors](./connection-and-indexing-errors.md).

## Related

- [Optimize the Elasticsearch index](../tuning/optimize-the-index.md): when the **Enhanced search** page says **Optimization required**
- [Rebuild the search index](../../../running/system/logs-and-maintenance/rebuild-the-search-index.md): the same tool for boards that use MySQL searches
- [Rebuild jobs are waiting or stuck](../../../troubleshooting/errors/rebuild-jobs-waiting.md): if you closed the page early
