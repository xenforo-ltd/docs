---
title: Enhanced Search setup
description: What Enhanced Search needs, how to connect it to Elasticsearch, build the index and turn it on, and what to do when that fails.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

[XenForo Enhanced Search](../index.md) is an [add-on](../../../concepts/board/add-ons.md) that moves your board's searches from its MySQL database to Elasticsearch, a separate program made for searching. Installing the add-on changes nothing by itself: searches keep using MySQL until you connect XenForo to an Elasticsearch server and turn Enhanced Search on. These pages are for the administrator who does that.

:::note[XenForo Cloud]
On XenForo Cloud, Enhanced Search is set up and turned on for you when your board is created. You can skip these pages, apart from [Build the Elasticsearch index](./build-the-search-index.md) if searches miss content.
:::

You need an administrator account with the **Manage options** and **Rebuild caches** [admin permissions](../../../concepts/groups-and-permissions/administrators.md). You or your host also need to be able to install and run a program on a server, which most shared hosting doesn't allow.

## Set it up

Work through these pages from top to bottom:

- Check the [Elasticsearch requirements](./elasticsearch-requirements.md), and have a server ready.
- If you don't have the add-on yet, [buy it](../../../account/licenses/buy-add-ons-and-extras.md), then [install it](../../../running/system/add-ons/install-official-add-ons.md).
- [Connect XenForo to Elasticsearch](./connect-to-elasticsearch.md). This also turns Enhanced Search on. If the server uses `https://`, see [Connect to Elasticsearch over HTTPS](./connect-over-https.md) too.
- [Build the Elasticsearch index](./build-the-search-index.md). The [index](../tuning/elasticsearch-index.md) is the copy of your board's text that searches look in. It starts empty, so until you build it, searches find only what's posted from then on.

## Change it later

- [Connect XenForo to Elasticsearch](./connect-to-elasticsearch.md) again: when the server's address or password changes
- [Turn Enhanced Search on or off](./turn-enhanced-search-on-or-off.md): go back to MySQL searches, for good or while you repair the server

## Fix a problem

- [Elasticsearch connection and indexing errors](./connection-and-indexing-errors.md): XenForo can't reach the server, searches fail or content isn't indexed
- [Your Elasticsearch version is too old](./elasticsearch-version-too-old.md)

## Related

- [Search index and result tuning](../tuning/index.md): what to adjust once searches work
- [Search and the search index](../../../concepts/system/search.md): how XenForo searches without the add-on
