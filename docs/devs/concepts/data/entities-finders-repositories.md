---
title: Entities, finders and repositories
description: How the entity system maps database rows to objects, how finders query them and how repositories group reusable data logic.
type: explanation
covers:
  - concept:XF:entities-finders-repositories
replaces:
  - /devs/entities-finders-repositories
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

XenForo works with its database through three kinds of class. An **entity** is one row as a PHP object. A **finder** builds a query and returns the matching entities. A **repository** holds the queries and other data work that several parts of the code share. XenForo's own threads, posts and members all work this way, so as an add-on developer you use these classes both for your own tables and to read or change XenForo's data.

This example uses all three to list the latest items of an add-on called `Demo/Example`:

```php
use Demo\Example\Repository\ItemRepository;

$itemRepo = \XF::repository(ItemRepository::class); // the repository
$finder = $itemRepo->findItemsForList();            // returns a finder
$items = $finder->limit(10)->fetch();               // runs the query

foreach ($items AS $item)                           // each one is an entity
{
    echo $item->title;
}
```

## How the classes are found

Each kind of class has its own folder and namespace in an add-on, and its own way to get it:

| Kind | Example class | Get it with |
| --- | --- | --- |
| Entity | `Demo\Example\Entity\Item` | `\XF::em()->create()` for a new row, `\XF::em()->find()` for an existing one |
| Finder | `Demo\Example\Finder\ItemFinder` | `\XF::finder()` |
| Repository | `Demo\Example\Repository\ItemRepository` | `\XF::repository()` |

Never create one with `new`. These methods go through the entity manager (`\XF::em()`), which applies the [class extensions](../architecture/class-extensions.md) of every add-on.

XenForo matches a finder to its entity by name: `ItemFinder` returns `Item` entities. You'll also see short names, such as `XF:User`, in place of the class names, mostly in entity structures and older code. See [Class names, short names and aliases](../architecture/class-names.md).

## Entities

An entity class describes its table in a static method, `getStructure()`. It lists the columns with their types and limits, and the entity's relations, getters, [behaviors](./entity-behaviors.md) and options. XenForo uses that description to check values, to convert them between PHP and the database, and to build queries.

When you read a property, such as `$item->title`, XenForo looks for that name in this order:

1. A **getter**, a method that works out the value. For example, reading `$item->is_recent` calls `getIsRecent()`.
2. A **column** of the table.
3. A **relation**, which returns another entity or a collection of them. For example, `$item->User` is the member who wrote the item.

An entity is also the usual place for methods about one record, such as `canView()` and `canEdit()`.

### Relations load when you read them

If a related entity isn't loaded yet, reading the relation runs a query. That's convenient for one item and slow for a list: 20 items by 20 different members run 20 extra queries. When you know you need a relation, ask the finder to join it with `with('User')`.

XenForo's own finders often use names such as `with('full')`. These are aliases, defined in the entity's structure, for a set of relations that are needed together.

### One object for each row

The entity manager remembers the entities it has loaded during a request. If you load the same row again, by its ID, a finder or a relation, you get the same object. This has two effects:

- A change you make to an entity is visible everywhere else that uses it, even before you save it.
- Loading a row again doesn't refresh it. If a direct SQL query changes the row, an entity that's already loaded keeps its old values.

It also means that code that goes through thousands of rows uses more and more memory. Such code usually belongs in a [job](./job-queue.md), which works through them in batches. `\XF::em()->clearEntityCache()` makes the manager forget the entities it has loaded.

## Finders

A finder collects conditions, joins, an order and a limit through method calls. Nothing reaches the database until you call a method that needs the result, such as `fetch()`, `fetchOne()` or `total()`. Until then, any code that has the finder can add to it, and the order of the calls rarely matters.

An entity doesn't need a finder class of its own. Without one, `\XF::finder(Item::class)` returns a standard finder. Write a class to give names to the conditions you use often, such as `isVisible()`.

A finder doesn't check permissions: it returns every row that matches. Check each entity with its own `canView()` method before you show it. A finder can't group rows either, so for something like the number of items in each category, use [SQL](./database.md).

## Repositories

A repository method usually does one of two things:

- **It returns a finder that hasn't run yet.** The calling code can add a limit or a condition, and another add-on can extend the method to change the query. In XenForo's code, the names of these methods usually start with `find`.
- **It does the work itself**, such as updating many rows, counting something or rebuilding a cached value.

The entity manager creates each repository once per request and returns the same object every time.

## Where your code belongs

- **About one record:** a method on the entity.
- **A condition you reuse in queries:** a method on the finder.
- **A whole query, or work on many records:** a method on the repository.
- **An action with several steps**, such as posting an item and notifying its watchers: a [service](../../guides/data/create-a-service.md).
- **Something that must happen on every save or delete:** the entity's [life cycle methods](./entity-lifecycle.md), or a [behavior](./entity-behaviors.md) if several entities need it.

## Related

- [Create an entity](../../guides/data/create-an-entity.md)
- [Create a finder](../../guides/data/create-a-finder.md): conditions, joins, sorting and paging
- [Create a repository](../../guides/data/create-a-repository.md)
- [Extend an entity](../../guides/extending/extend-an-entity.md): add columns and relations to one of XenForo's entities
- [Entity column types](../../reference/entity-column-types.md)
