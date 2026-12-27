---
title: Data and storage
description: How XenForo stores and retrieves data with entities, finders, repositories, the database, caches, files and jobs.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo keeps a board's data in several places: the database, a cache, the file system and a queue of work to do later. It has its own classes for each of them. These pages explain how those classes work, for add-on developers who are deciding where to store something or need to know what happens when it's saved. For the steps, see [Work with data](../../guides/data/index.md).

## Database records

Most code reads and writes the database through entities, which are PHP objects that each stand for one row. Direct SQL is there for the cases they don't suit.

- [Entities, finders and repositories](./entities-finders-repositories.md): start here
- [The entity life cycle](./entity-lifecycle.md): what runs when an entity is saved or deleted, and in what order
- [Entity behaviors](./entity-behaviors.md): save and delete logic that several entities share, and the behaviors XenForo includes
- [The database adapter and schema manager](./database.md): SQL queries, transactions and tables
- [Content types and content type handlers](./content-types.md): how an entity gets reactions, alerts, search and XenForo's other shared features

## Computed data, files and background work

- [Caching and the data registry](./caching.md): keep a result that's slow to work out
- [The abstracted file system](./file-system.md): store files where the board keeps its own, whether that's the server or remote storage
- [The job queue](./job-queue.md): run work that takes too long for one page request

## Related

- [Create and alter database tables](../../guides/add-ons/create-database-tables.md)
- [Extend an entity](../../guides/extending/extend-an-entity.md): store your own data with XenForo's records
- [How XenForo runs](../architecture/index.md): the code around these classes
