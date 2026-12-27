---
title: Elasticsearch requirements
description: The Elasticsearch or OpenSearch version that Enhanced Search needs, and the network access, sign-in and privileges XenForo uses.
type: reference
covers:
  - requirement:XFES:elasticsearch
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

[XenForo Enhanced Search](../index.md) needs a search server: [Elasticsearch](https://www.elastic.co/elasticsearch), or [OpenSearch](https://opensearch.org/), a separate program that grew out of it. Neither is part of XenForo, PHP or MySQL, so you or your host must install and run one. XenForo checks the version when you [connect to the server](./connect-to-elasticsearch.md), at **Setup > Enhanced search** in the [admin control panel](../../../running/system/admin-control-panel/index.md).

## Supported versions

| Program | Version |
| --- | --- |
| Elasticsearch | 7.2.0 or later |
| OpenSearch | XenForo accepts any version |

Before you connect, the **Enhanced search** page says that the add-on needs "Elasticsearch 2.0 or newer". That's out of date: XenForo refuses anything older than 7.2.0. See [Your Elasticsearch version is too old](./elasticsearch-version-too-old.md).

## Connection

The search server can be on the same machine as your board or a different one.

| Requirement | Details |
| --- | --- |
| Network access | The server that runs your board must be able to connect to the search server's host and port. The usual port is 9200. Members' browsers never connect to it. |
| Address | A host name or IP address, and a port. XenForo can't use an address with a folder after the port, such as `example.com:9200/search`. |
| Protocol | `http://` or `https://`. See [Connect to Elasticsearch over HTTPS](./connect-over-https.md). |
| Sign-in | None, or a username and password. XenForo has no setting for an API key. |
| Speed | XenForo gives up if it can't connect within 3 seconds, or if a request takes longer than 20 seconds. |

:::warning
Don't leave a search server that needs no password open to the internet. Anyone who can reach it can search or delete your board's index, which covers private forums and direct messages.
:::

## Account privileges

If the search server uses accounts, the one you give XenForo must be allowed to do all of these:

| Privilege | Used for |
| --- | --- |
| Read the server's basic information (`GET /`) | Checking the connection and version |
| Read the cluster's settings (`GET /_cluster/settings`) | Finding how many words a search can have. Without it, searches fail. |
| Create, delete, open and close the board's index | Setting up the index, emptying it for a rebuild, and changing how text is indexed |
| Read the index's settings and statistics, and change its settings | The **Enhanced search** page |
| Add, delete and search documents in the index | Indexing content and searching it |

## Related

- [Connect XenForo to Elasticsearch](./connect-to-elasticsearch.md)
- [Install Elasticsearch](https://www.elastic.co/docs/deploy-manage/deploy/self-managed/installing-elasticsearch): Elastic's own instructions
- [Install OpenSearch](https://docs.opensearch.org/latest/install-and-configure/): the OpenSearch project's own instructions
- [Server requirements](../../../installing/install/server-requirements.md): what XenForo itself needs
