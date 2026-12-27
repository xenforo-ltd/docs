---
title: Create a finder
description: Query entities with a finder (`where`, `whereOr`, `with`, `order`, `limit`, `limitByPage`) and add reusable finder methods in a finder class.
type: how-to
covers:
  - extension-point:XF:finder
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A finder builds a database query from PHP method calls and returns the matching rows as [entities](../../concepts/data/entities-finders-repositories.md). As an add-on developer, use one whenever you need to load entities by anything other than their ID. Write a finder class of your own when you want to give a name to conditions that you use often.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md).
- [Create an entity](./create-an-entity.md) and its table. The examples use `Demo\Example:Item` from that guide. If you followed it, you already have the empty finder class, `ItemFinder`.

## Steps

### Create the finder class

1. If your entity has no finder class, generate one. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:finder Demo/Example:ItemFinder --entity=Item
   ```

   The name must be the entity's name followed by `Finder`, because that's how XenForo matches the two. To generate a finder for every entity in your add-on, run `php cmd.php xf-dev:generate-finders Demo/Example`.

2. Add your methods to `Finder/ItemFinder.php`, below the comment that the command wrote. Each one adds conditions and returns `$this`, so that calls can be chained:

   ```php
   class ItemFinder extends Finder
   {
       public function isVisible()
       {
           $this->where('item_state', 'visible');

           return $this;
       }

       public function newerThan(int $date)
       {
           $this->where('item_date', '>', $date);

           return $this;
       }
   }
   ```

An entity works without a finder class. Pass the entity's class instead, as in `\XF::finder(Item::class)`, to use the standard methods.

### Query the entities

This query loads the first 20 visible items in a category, with their authors, newest first:

```php
use Demo\Example\Finder\ItemFinder;

$items = \XF::finder(ItemFinder::class)
    ->isVisible()
    ->where('category_id', 1)
    ->with('User')
    ->order('item_date', 'DESC')
    ->limit(20)
    ->fetch();

foreach ($items AS $item)
{
    echo $item->title;
}
```

The query runs when you call one of these methods:

| Method | Returns |
| --- | --- |
| `fetch()` | A collection of entities. You can loop over it like an array, and its keys are the entities' IDs. |
| `fetchOne()` | The first matching entity, or `null`. |
| `total()` | The number of matching rows, ignoring any limit. |
| `fetchColumns('item_id', 'title')` | Plain arrays with only those columns, without creating entities. |

:::warning
A finder doesn't check permissions. It returns every row that matches, including content that the [visitor](../../concepts/architecture/visitor.md) can't view. Give your entity a `canView()` method, then remove what it rejects with `$items = $items->filterViewable()`. [Build pages for your content](../controllers-and-routes/build-content-pages.md) shows both, and a finder method that leaves out hidden items.
:::

### Add conditions

All the conditions you add must match. The value is escaped for you.

| Call | Matches rows where |
| --- | --- |
| `where('user_id', 5)` | the column equals the value |
| `where('item_date', '>', $date)` | the comparison is true. The operators are `=`, `<>`, `!=`, `>`, `>=`, `<`, `<=`, `LIKE`, `NOT LIKE` and `BETWEEN`. |
| `where('user_id', [5, 6])` | the column equals any of the values. An empty array matches nothing. |
| `where('item_date', 'BETWEEN', [$from, $to])` | the column is in the range, including both ends |
| `where('User.user_state', 'valid')` | a column of a related entity equals the value |
| `whereOr(['user_id', 5], ['item_state', 'visible'])` | at least one of the conditions is true |
| `whereId(5)` or `whereIds([5, 6])` | the primary key equals the value, or any of the values |

To search for text that someone typed, escape it first, so that `%` and `_` have no special meaning:

```php
$finder->where('title', 'LIKE', $finder->escapeLike($text, '%?%'));
```

### Load related entities

`with('User')` joins the table of a [relation](./create-an-entity.md#add-relations-getters-behaviors-and-options) defined in the entity's structure, so that reading `$item->User` in a loop doesn't run a query for each item. Pass an array to load several relations, and use a dot to go further, as in `with('User.Profile')`. With `true` as the second argument, rows whose related row is missing are left out.

You can only join `TO_ONE` relations this way. For a `TO_MANY` relation that has a `key`, you can join the one row you name after a `|`. For example, `with('Read|' . $userId)` on XenForo's thread finder loads when that member last read each thread.

### Sort and page the results

- `order('title')` sorts in ascending order. Pass `'DESC'` as the second argument to reverse it, and call `order()` again to add a second column.
- `limit(20, 40)` returns 20 rows after skipping the first 40.
- `limitByPage($page, 20)` works out the same thing from a page number, starting at 1. A third argument loads extra rows: `limitByPage($page, 20, 1)` loads up to 21, so you can tell whether there's another page without counting.

## Check that it worked

Dump the query that the finder builds:

```php
$finder = \XF::finder(ItemFinder::class)->isVisible()->order('item_date', 'DESC')->limit(20);
\XF::dump($finder->getQuery());
```

The output is this query, apart from its spacing:

```sql
SELECT `demo_item`.*
FROM `demo_item`
WHERE (`demo_item`.`item_state` = 'visible')
ORDER BY `demo_item`.`item_date` DESC
LIMIT 20
```

## Related

- [Create a repository](./create-a-repository.md): the place to keep whole queries that you use more than once
- [Extend a class](../extending/extend-a-class.md): add methods to one of XenForo's finders
- [The database adapter and schema manager](../../concepts/data/database.md): for queries that a finder can't build, such as totals by group
