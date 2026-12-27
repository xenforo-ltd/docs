---
title: Turn Enhanced Search on or off
description: Switch your board's searches between Elasticsearch and MySQL, and choose whether to empty the MySQL search index.
type: how-to
covers:
  - acp-task:XFES:enable-disable
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Choose where your board's searches look: an Elasticsearch server, through [XenForo Enhanced Search](../index.md), or your MySQL database, which XenForo uses without it. Turn Enhanced Search off if the server is out of action or you no longer want it, and on again when it's ready. Your connection details are kept. You need to be an administrator with the **Manage options** and **Rebuild caches** [admin permissions](../../../concepts/groups-and-permissions/administrators.md).

:::note[XenForo Cloud]
On XenForo Cloud, Enhanced Search is turned on for you when your board is created.
:::

## Before you start

- To turn it on, first [connect XenForo to Elasticsearch](./connect-to-elasticsearch.md).
- Plan time for a rebuild after either change. XenForo updates only the [index](../../../concepts/system/search.md) that's in use, so the other one lacks everything posted since the last switch. On a large board, a rebuild can take hours.

## Steps

### Turn it on

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Setup > Enhanced search**.
2. Next to **Enabled**, select **Enable**. If XenForo can't use the server, it shows [an error](./connection-and-indexing-errors.md) instead.
3. Choose whether to select **Empty the MySQL search index**. This frees space in your database, but if you go back to MySQL, searches there find nothing until you rebuild that index. If you're trying Enhanced Search out, leave it clear.
4. Select **Enable** to confirm.
5. [Build the Elasticsearch index](./build-the-search-index.md).

### Turn it off

1. Go to **Setup > Enhanced search**.
2. Next to **Enabled**, select **Disable**, then **Disable** again to confirm. This works even if the server can't be reached.
3. [Rebuild the search index](../../../running/system/logs-and-maintenance/rebuild-the-search-index.md), so that MySQL searches find everything. XenForo doesn't remind you.

While it's off, members don't get [similar threads](../similar-threads/index.md) or [search suggestions](../tuning/use-search-suggestions.md), and MySQL's limits on short and common words apply again.

## Check that it worked

On the **Enhanced search** page, **Enabled** says "Yes" after you turn it on, and "No" after you turn it off. When it's off, the page also says "Enhanced search is not currently enabled. Searches are not using it." Then search the board for a word from an old thread and one from a new thread. Both are in the results once the rebuild has finished.

## Related

- [Uninstall an add-on](../../../running/system/add-ons/uninstall-an-add-on.md): uninstall Enhanced Search
- [Elasticsearch connection and indexing errors](./connection-and-indexing-errors.md)
