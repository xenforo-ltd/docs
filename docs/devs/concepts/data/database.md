---
title: The database adapter and schema manager
description: How add-ons query the database through the adapter, use transactions, and create or alter tables with the schema manager.
type: explanation
covers:
  - concept:XF:database
replaces:
  - /devs/managing-the-schema
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

XenForo has two classes for working with the database directly. The **database adapter** runs SQL queries and transactions. The **schema manager** creates and changes tables. As an add-on developer, you mostly read and write rows through [entities and finders](./entities-finders-repositories.md), and turn to the adapter for what they can't do.

## When to use SQL

Use the adapter for:

- totals, averages and other grouped results
- updating or deleting many rows at once
- small tables that no entity represents, such as a log of views

A direct query skips everything an entity does. Values aren't checked, [life cycle methods](./entity-lifecycle.md) and [behaviors](./entity-behaviors.md) don't run, and entities that are already loaded keep their old values. If you change a thread's title with SQL, for example, the search index still has the old one.

## Running queries

Get the adapter with `\XF::db()`, or with `$this->db()` in an entity, repository or service. XenForo connects to the database when the first query runs.

Write a `?` in the query for each value, and pass the values separately: one value on its own, or several in an array.

```php
$db = \XF::db();

$titles = $db->fetchPairs('
    SELECT item_id, title
    FROM demo_item
    WHERE category_id = ? AND item_state = ?
', [$categoryId, 'visible']);
```

:::warning
Never put a value into the SQL text yourself. If it came from a visitor, they could change what the query does. This is called SQL injection.
:::

A `?` stands for one value. For a list, use `quote()`, which escapes each value and puts commas between them: `'item_id IN (' . $db->quote($itemIds) . ')'`. Make sure the list isn't empty, because `IN ()` isn't valid SQL.

### Reading rows

| Method | Returns |
| --- | --- |
| `fetchOne()` | The first column of the first row, or `false` if there's no row |
| `fetchRow()` | The first row as an array, or `false` if there's no row |
| `fetchAll()` | Every row, as a list of arrays |
| `fetchAllKeyed($query, 'item_id', $params)` | The same, with the named column as the array's keys. The values for `?` are the third argument. |
| `fetchAllColumn()` | The first column of every row, as a list |
| `fetchPairs()` | An array with the first column as keys and the second as values |

To limit the number of rows, wrap the query: `$db->limit($query, 20, 40)` returns the SQL with a limit of 20 rows, after skipping the first 40. It doesn't run the query, so pass the result to one of the methods above.

### Changing rows

These methods build the query from an array of columns and values, and return the number of rows affected:

```php
$db->insert('demo_item_view', ['item_id' => 5, 'view_date' => \XF::$time]);
$db->insertBulk('demo_item_view', $rows); // a list of arrays like the one above
$db->update('demo_item', ['item_state' => 'deleted'], 'category_id = ?', $categoryId);
$db->delete('demo_item_view', 'view_date < ?', $cutOff);
```

The condition in `update()` and `delete()` is SQL without the word `WHERE`. An empty condition matches every row in the table.

For anything else, pass the whole statement to `query()`. After an insert, `lastInsertId()` returns the new row's automatic ID.

The connection uses MySQL's strict mode, so a value that doesn't fit its column causes an error instead of being cut short.

## Transactions

A transaction groups queries so that either all of them take effect or none do. `executeTransaction()` commits when your function returns, and undoes everything if it throws an exception:

```php
\XF::db()->executeTransaction(function (\XF\Db\AbstractAdapter $db) use ($itemId)
{
    $db->delete('demo_item_view', 'item_id = ?', $itemId);
    $db->update('demo_item', ['view_count' => 0], 'item_id = ?', $itemId);
});
```

You can also call `beginTransaction()`, `commit()` and `rollback()` yourself. Then you must catch exceptions and roll back.

Transactions can be nested. An inner one becomes a savepoint, a marker inside the outer transaction. Undoing the inner one goes back to the marker, but nothing is saved for good until the outermost transaction commits.

When two requests each wait for rows that the other has locked, MySQL stops one of them. This is a deadlock. For work that's safe to repeat, pass `\XF\Db\AbstractAdapter::ALLOW_DEADLOCK_RERUN` as the second argument of `executeTransaction()`. XenForo then tries once more, unless the call is inside another transaction.

## Errors

A failed query throws an `XF\Db\Exception`, with the SQL in its `query` property. Three common causes have classes of their own, all in the `XF\Db` namespace, so you can catch one and let the rest through:

- `DuplicateKeyException`: the row breaks a unique key
- `DeadlockException`: the query was stopped by a deadlock
- `InvalidQueryException`: the SQL isn't valid, for example because of a syntax error

## Boards with two database servers

A large board can send its reads to a copy of the database: see [Database settings in config.php](../../../manual/installing/config/database.md). The adapter chooses the server for each query, so your code doesn't have to. The copy can be slightly behind, but after the first write in a request, every later query in it goes to the main server.

## The schema manager

You describe a table or a change in PHP, and the schema manager builds the SQL:

```php
\XF::db()->getSchemaManager()->alterTable('demo_item', function (\XF\Db\Schema\Alter $table)
{
    $table->addColumn('view_count', 'int')->setDefault(0);
});
```

It has methods to create, alter, rename and drop tables, and to check whether a table or column exists. There are three reasons to use it rather than writing `CREATE TABLE` yourself:

- **Tables match the board.** New tables get the storage engine, character set and collation that the board is configured to use.
- **Definitions are shorter.** Integer columns are unsigned and every column is `NOT NULL`, unless you say otherwise. When you change a column, you give only what's different.
- **Steps can run twice.** Creating a table that already exists with the same definition does nothing, and neither does dropping one that's gone. If a table with the same name has a different definition, XenForo renames the old one instead of overwriting it.

Tables change when an add-on is installed, upgraded or uninstalled, so this code goes in your [Setup class](../../guides/add-ons/write-a-setup-class.md). There, `$this->schemaManager()` returns the schema manager. [Create and alter database tables](../../guides/add-ons/create-database-tables.md) has the methods and an example of each.

Don't change tables inside a transaction. MySQL [commits the open transaction](https://dev.mysql.com/doc/refman/8.0/en/implicit-commit.html) when a table is created, altered or dropped, so the queries before it can no longer be undone. `$db->emptyTable()`, which removes every row from a table, normally has the same effect.

## Related

- [Create a finder](../../guides/data/create-a-finder.md): query rows as entities
- [Security in add-ons](../architecture/security.md)
- [Debug an add-on](../../guides/development-tools/debug-an-add-on.md): see the queries that a page runs
