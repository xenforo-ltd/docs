---
title: Entity structure settings
description: Every setting an entity's structure can have, for its table, columns, relations, getters and behaviors.
type: reference
covers:
  - extension-point:XF:entity-structure-settings
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

An [entity](../concepts/data/entities-finders-repositories.md) class describes its database table in its static `getStructure()` method, by setting properties of the `XF\Mvc\Entity\Structure` object it receives. Add-on developers set them when they [create an entity](../guides/data/create-an-entity.md), and change them when they [extend one](../guides/extending/extend-an-entity.md). This page lists every property, and the settings that go inside each one.

## Structure properties

| Property | Type | What it holds |
| --- | --- | --- |
| `table` | String | The name of the database table |
| `shortName` | String | The entity's [short name](../concepts/architecture/class-names.md), such as `Demo\Example:Item` |
| `primaryKey` | String or array | The primary key column, or an array of column names |
| `contentType` | String | The entity's [content type](../concepts/data/content-types.md), such as `demo_item`. Many [behaviors](../concepts/data/entity-behaviors.md) need it. |
| `columns` | Array | The table's columns: see [Column settings](#column-settings) |
| `relations` | Array | Links to other entities: see [Relation settings](#relation-settings) |
| `getters` | Array | Properties that a method works out: see [Getter settings](#getter-settings) |
| `behaviors` | Array | The behaviors to attach, each with an array of its configuration |
| `options` | Array | Switches for calling code, with their defaults: see [Options](#options) |
| `defaultWith` | String or array | Relations that every finder for this entity loads, without calling `with()` |
| `withAliases` | Array | Names for sets of relations: see [Aliases](#aliases) |
| `columnAliases` | Array | Other names for columns: see [Aliases](#aliases) |

## Column settings

Each key in `columns` is a column name, and each value is an array of these settings. Only `type` is required.

### Type and default

| Setting | Value | What it does |
| --- | --- | --- |
| `type` | A constant, such as `self::STR` | How the value is stored and converted: see [Entity column types](./entity-column-types.md) |
| `default` | Any value | The value for a new row when none is set |
| `nullable` | `true` | Allows `null`. A new row gets `null` if there's no `default`. |
| `autoIncrement` | `true` | The database assigns the value when the row is inserted. Code can't set it without `forceSet`. |

### Validation

XenForo applies these when code sets the value, except `required`, which it checks on saving. A phrase name here is the name of a [phrase](../concepts/systems/phrases.md) to show as the error.

| Setting | Value | What it does |
| --- | --- | --- |
| `required` | `true` or a phrase name | Rejects a missing value, `''`, `[]` and, unless the column is `nullable`, `null`. Accepts `0`. |
| `maxLength` | Number | The longest string allowed: characters for `STR`, bytes for `BINARY` |
| `min`, `max` | Number | The range for `INT`, `UINT` and `FLOAT`. Without them, `INT` allows -2147483648 to 2147483647, and `UINT` allows 0 to 4294967295. |
| `allowedValues` | Array | The only values accepted, compared with their type: `'1'` doesn't match `1` |
| `match` | A pattern or constant, or an array of one and a phrase name | A regular expression with delimiters, or a [match constant](#match-constants), for `STR` and `BINARY`. The URL and email constants always use their own error, not your phrase. |
| `unique` | `true`, a phrase name or a closure | Rejects a value that another row has. A closure gets the column name and the entity, and reports the error itself. A primary key of one column is always checked. |
| `list` | Array | Cleans the items of a `LIST_COMMA` or `LIST_LINES` column: see [List settings](#list-settings) |
| `verify` | A method name, or a callable | The method that checks the value. Without it, XenForo calls a method named after the column if there is one, such as `verifyItemState()` for `item_state`. |
| `forced` | `true` | Changes a value that breaks `maxLength`, `min` or `max` to fit, and one that breaks `match` to `''`, instead of rejecting it |

A verify method gets the value by reference, then the column name, the type and the column's settings. It returns `true` to accept the value. To reject it, it calls `$this->error()` with a phrase and the column's name, and returns `false`.

### Write access

The `forceSet` option of `set()` overrides both of these settings, as in `$item->set('item_date', $date, ['forceSet' => true])`.

| Setting | Value | What it does |
| --- | --- | --- |
| `readOnly` | `true` | Setting the value throws an exception |
| `writeOnce` | `true` | Setting the value on an existing row throws an exception |

### Reading and logging

| Setting | Value | What it does |
| --- | --- | --- |
| `censor` | `true` | Applies the board's [censored words](../../manual/running/forums-and-content/posting/censor-words.md) when the value is read. Add an underscore, as in `$item->title_`, to read the original. |
| `api` | `true` | Includes the column in [REST API results](../guides/api-and-webhooks/return-api-results.md). An `autoIncrement` column is included without it. |
| `changeLog` | `true`, `false` or `'customFields'` | Whether the [`XF:ChangeLoggable`](../guides/moderation/log-changes.md) behavior records changes to the column. Without it, they're recorded unless the behavior has `'optIn' => true`. `'customFields'` records each custom field in the column separately. |

### List settings

These go in the array for `list`:

| Setting | Value | What it does |
| --- | --- | --- |
| `type` | `'int'`, `'uint'`, `'posint'` or `'str'` | Converts each item. `uint` removes negative numbers, `posint` also removes `0`, and `str` removes empty strings. |
| `unique` | `true` | Removes duplicates |
| `sort` | `true`, or a PHP sort flag such as `SORT_NUMERIC` | Sorts the items |

### Match constants

| Constant | Accepts |
| --- | --- |
| `self::MATCH_ALPHANUMERIC` | Letters A to Z, numbers and `_` |
| `self::MATCH_ALPHANUMERIC_HYPHEN` | The same, and `-` |
| `self::MATCH_ALPHANUMERIC_DOT` | The same as `MATCH_ALPHANUMERIC`, and `.` |
| `self::MATCH_URL` | A URL |
| `self::MATCH_URL_EMPTY` | A URL or an empty string. Text that isn't a URL becomes an empty string, without an error. |
| `self::MATCH_EMAIL` | An email address |
| `self::MATCH_EMAIL_EMPTY` | An email address or an empty string |

The three alphanumeric constants also accept an empty string.

## Relation settings

Each key in `relations` is the relation's name, such as `User`, and each value is an array of these settings. `entity`, `type` and `conditions` are required.

| Setting | Value | What it does |
| --- | --- | --- |
| `entity` | A short name, such as `'XF:User'` | The entity it leads to |
| `type` | `self::TO_ONE` or `self::TO_MANY` | Whether it returns one entity (or `null`), or a collection |
| `conditions` | String or array | How the rows match: see [Relation conditions](#relation-conditions) |
| `primary` | `true` | For `TO_ONE`, says that the conditions match the other entity's primary key, so an entity that's already loaded is used without a query |
| `key` | A column of the other entity | For `TO_MANY`, the column that indexes the collection, as in `$category->Watch[$userId]`. It also lets a finder load one of them, as in `with('Watch\|' . $userId)`. |
| `order` | A column, or an array such as `['item_date', 'DESC']` | The order of the related rows |
| `with` | String or array | Relations of the other entity to load with it |
| `cascadeDelete` | `true` | Deleting this entity also deletes the related ones, each with its own [life cycle](../concepts/data/entity-lifecycle.md) |
| `api` | `true` | Includes the related entity in REST API results |
| `proxy` | `true` | When a finder loads the relation, passes its row to the `instantiateProxied()` method of the related class instead of creating an entity. The class must implement `XF\Mvc\Entity\Proxyable`. |
| `hints` | Array, such as `[[self::FORCE, ['user_id']]]` | MySQL index hints for when a finder joins the relation: `self::USE`, `self::FORCE` or `self::IGNORE`, then the index names |

### Relation conditions

A string is the name of a column that both tables have. For anything else, use an array in which each item is a column name or an array of three parts: a column of the other entity, an operator and a value. All of them must match.

| Value in the third part | Matches |
| --- | --- |
| `'$item_id'` | The `item_id` column of this entity |
| `'demo_item'` or `1` | That fixed value |
| `['visible', 'moderated']` | Any of the values, or none of them if the operator is `<>`. Not for a relation with `primary`. |
| A closure | What the closure returns. It gets `'value'` and this entity when one entity's relation is loaded, and `'join'` and the name of this entity's table in the query when a finder joins it. For `'join'`, return SQL. Not for a relation with `primary`. |

Parts after the third are joined to it as text. For example, `['data_key', '=', 'demoItem-', '$item_id']` matches `demoItem-5` for the item with the ID 5.

```php
$structure->relations['ApprovalQueue'] = [
    'entity' => 'XF:ApprovalQueue',
    'type' => self::TO_ONE,
    'conditions' => [
        ['content_type', '=', 'demo_item'],
        ['content_id', '=', '$item_id'],
    ],
    'primary' => true,
];
```

## Getter settings

Each key in `getters` is a property name. The value is `true` to keep the method's first result while the entity is loaded, `false` to call the method each time, or an array of these settings. For `true` and `false`, the method is named after the property: `is_recent` calls `getIsRecent()`.

| Setting | Value | What it does |
| --- | --- | --- |
| `getter` | A method name, or `true` | The method to call. `true` uses the name above. Required in an array. |
| `cache` | `true` or `false` | Whether to keep the first result. The default is `true`. |
| `invalidate` | Array of column names | Forgets the kept result when one of these columns changes |

## Options

Each key in `options` is a name you choose, and the value is its default. The entity's own code reads an option with `$this->getOption('log_moderator')`, and calling code changes it on one object with `$item->setOption('log_moderator', false)`. Using a name that isn't listed throws an exception.

## Aliases

`withAliases` gives a name to a set of relations, so that `$finder->with('full')` loads them all. Each value is an array of relation names, other aliases and closures. A closure returns a relation name, an array of them or `null`, which suits a relation that depends on the visitor. XenForo's own code uses the alias `api` for what a REST API result needs.

```php
$structure->withAliases = [
    'full' => [
        'User',
        function ()
        {
            $userId = \XF::visitor()->user_id;
            return $userId ? 'Watch|' . $userId : null;
        },
    ],
];
```

`columnAliases` keeps an old column name working after you rename the column. The key is the old name and the value is the new one. It works for reading the value and in finders, but not for setting it.

## Related

- [Create an entity](../guides/data/create-an-entity.md): these settings in a complete class
- [Entity column types](./entity-column-types.md)
- [Entity behaviors](../concepts/data/entity-behaviors.md): the configuration of each behavior
- [Add-on, entity and user code events](./code-events/add-ons-entities-and-users.md): change another entity's structure from a listener
