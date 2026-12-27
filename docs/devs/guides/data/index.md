---
title: Work with data
description: Create entities, finders, repositories, services and behaviors for an add-on's data.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

Most [add-ons](../../../manual/concepts/board/add-ons.md) store something of their own or change what XenForo stores. XenForo gives you five kinds of class for that, and each has its own job. This section is for add-on developers: it helps you choose the right class, then shows you how to write it. For how the classes fit together, see [Entities, finders and repositories](../../concepts/data/entities-finders-repositories.md).

## Which class to write

| Class | What it's for | Example |
| --- | --- | --- |
| Entity | One database row as a PHP object, with its columns, validation and relations | An item in a directory |
| Finder | A query that returns entities | The visible items in a category |
| Repository | Named queries and other data work that several parts of your add-on share | The items for the list page |
| Service | One action that takes several steps, with its own validation | Posting an item, which also logs the member's IP address |
| [Behavior](../../concepts/data/entity-behaviors.md) | Logic that runs whenever an entity is saved or deleted, shared by several entities | Keeping a count up to date |

Create an entity for each table your add-on reads or writes row by row. The other four are optional. Start with an entity and a repository, and add a service when an action no longer fits in a few lines of a controller.

To create threads, posts and other XenForo content, use [the services XenForo already has](./use-core-services.md) rather than writing your own.

## How the classes refer to each other

You never create these classes with `new`. You ask XenForo for them by class name, such as `\XF::repository(ItemRepository::class)`, and it returns the class with every add-on's [class extensions](../../concepts/architecture/class-extensions.md) applied. In older code you'll see short names, such as `XF:User`, in place of the class name. Both work: see [Class names, short names and aliases](../../concepts/architecture/class-names.md).

The guides in this section share one example. The add-on `Demo/Example` has items that belong to categories, stored in the `demo_item` and `demo_category` tables.

## Store and read your own data

- [Create an entity](./create-an-entity.md): start here
- [Create a finder](./create-a-finder.md): query entities, and name the conditions you use often
- [Create a repository](./create-a-repository.md): share queries across your add-on

## Act on data

- [Create a service](./create-a-service.md): put a multi-step action in one place
- [Create an entity behavior](./create-a-behavior.md): share save and delete logic between entities
- [Create content with built-in services](./use-core-services.md): post threads and replies from code

## Related

- [Create and alter database tables](../add-ons/create-database-tables.md)
- [Extend an entity](../extending/extend-an-entity.md): add to an entity that XenForo or another add-on defines
- [The entity life cycle](../../concepts/data/entity-lifecycle.md)
