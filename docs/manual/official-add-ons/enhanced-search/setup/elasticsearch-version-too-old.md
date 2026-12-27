---
title: Your Elasticsearch version is too old
description: Why Enhanced Search refuses a server older than Elasticsearch 7.2.0, and how to replace it without leaving members unable to search.
type: troubleshooting
covers:
  - troubleshooting:XFES:es-version
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

You see "Your Elasticsearch version does not meet our requirements. You must be running 7.2.0 or newer.", followed by your version. The message appears at **Setup > Enhanced search** in the [admin control panel](../../../running/system/admin-control-panel/index.md), or when you connect to a server or turn on [XenForo Enhanced Search](../index.md). Elasticsearch is the separate program that does the searching, and yours is older than the [add-on](../../../concepts/board/add-ons.md) can use. Updating XenForo doesn't update it.

## Before you start

You need the **Manage options** and **Rebuild caches** [admin permissions](../../../concepts/groups-and-permissions/administrators.md), and access to the search server, or help from whoever runs it.

## Upgrade the search server

1. If **Enabled** says "Yes" on the **Enhanced search** page, select **Disable** next to it, then **Disable** again to confirm, and [rebuild the MySQL search index](../../../running/system/logs-and-maintenance/rebuild-the-search-index.md). XenForo doesn't turn Enhanced Search off by itself, so without this, searches can fail until you've finished.
2. Upgrade Elasticsearch, or install a version from the [requirements](./elasticsearch-requirements.md) on another server. Follow [Elastic's upgrade guide](https://www.elastic.co/docs/deploy-manage/upgrade), or ask your host. You don't need to carry over the old index, because XenForo can build it again from your board's content.
3. If the server's address, password or use of HTTPS has changed, select **Reconfigure** and [connect to it again](./connect-to-elasticsearch.md).
4. If **Enabled** says "No", select **Enable** next to it, then **Enable** again.
5. If **Optimization required** says "Yes", [optimize the index](../tuning/optimize-the-index.md). This creates an empty index in the right format.
6. [Build the Elasticsearch index](./build-the-search-index.md).

The **Enhanced search** page should show the new version next to **Version**, with no error at the top, and a search should find an old thread. To undo the fix, turn Enhanced Search off again. Your board can't use the old server.

## If none of these fixed it

If the message still shows the old version, XenForo is still connected to the old server. Compare the address next to **Elasticsearch server** with the one you upgraded.

If you see a different message, see [Elasticsearch connection and indexing errors](./connection-and-indexing-errors.md). Otherwise, note the full message and your XenForo and Enhanced Search versions, then see [Get help with XenForo](../../../get-started/get-help.md).

## Related

- [Elasticsearch requirements](./elasticsearch-requirements.md)
- [Upgrade an add-on](../../../running/system/add-ons/upgrade-an-add-on.md)
