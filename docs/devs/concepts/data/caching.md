---
title: Caching and the data registry
description: "How to choose between the data registry, the simple cache and the board's cache server for data that takes time to work out."
type: explanation
covers:
  - concept:XF:caching
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Some data takes too long to work out on every page, such as a count over a large table. XenForo gives an add-on three places to keep the result: the data registry, the simple cache and the cache server that some boards have. As an add-on developer, choose by how often the data is read, and by what happens if it disappears.

| Store | Where it is | How long a value lasts | Use it for |
| --- | --- | --- | --- |
| Data registry | The database, copied to the cache server if there is one | Until you change or delete it | Data that several pages need, such as a list of categories |
| Simple cache | One entry in the data registry, shared by all add-ons | Until you change it, or the add-on is uninstalled | A few small values, such as totals for a widget |
| Cache server | Redis, Memcached or another provider the administrator set up | Until it expires or the cache is emptied | Extra speed for data you can work out again at any moment |

For a figure that belongs to one record, such as a category's item count, use a column on its [entity](./entities-finders-repositories.md) instead.

## The data registry

The data registry is a table of named values, `xf_data_registry`. XenForo keeps the board's options, the list of active add-ons, [content types](./content-types.md) and much more in it. `\XF::registry()` returns it:

```php
$registry = \XF::registry();

$registry->set('demoExampleTypes', $types);
$types = $registry->get('demoExampleTypes');
$registry->delete('demoExampleTypes');
```

- **Names** can have up to 25 characters. All add-ons share them with XenForo, so start yours with your add-on's name.
- **Values** are stored with PHP's `serialize()`. Store arrays, numbers and strings, not entities.
- **A missing name** returns `null`. Work the value out again when that happens, so that your add-on recovers from a lost entry.

XenForo loads the entries that most pages need in one go, at the start of a request. Yours isn't among them, so the first `get()` in each request is one more database query, or one more read from the cache server. If almost every public page needs your entry, add its name in a listener for the [code event](../architecture/code-events.md) [`app_pub_registry_preload`](../../reference/code-events/application-and-requests.md).

XenForo doesn't remove your entries when the add-on is uninstalled. Delete them in an uninstall step of your [Setup class](../../guides/add-ons/write-a-setup-class.md).

### Keeping an entry correct

An entry never expires, so rebuild it whenever its source changes. XenForo's own pattern is a [repository](./entities-finders-repositories.md) method that works out the value and stores it, called after an entity is saved or deleted:

```php
protected function _postSave()
{
    \XF::runOnce('demoExampleTypesRebuild', function ()
    {
        $this->repository(TypeRepository::class)->rebuildTypeCache();
    });
}
```

`\XF::runOnce()` waits until the end of the request. If the request saves 20 records, the rebuild still runs once.

## The simple cache

The simple cache saves you from managing registry names. Each add-on has its own set of values, under its add-on ID:

```php
$cache = \XF::app()->simpleCache()['Demo/Example'];

$cache->statistics = ['items' => 1200, 'authors' => 85];
$statistics = $cache->statistics;
```

A missing value is `null`. Use your exact add-on ID, because XenForo deletes the set with that ID when the add-on is uninstalled.

The official add-ons use it for figures that a [cron entry](../../guides/jobs-and-commands/add-a-cron-entry.md) works out and a widget shows. That suits it, for two reasons:

- **It's loaded on every page**, with every add-on's values. Large values slow down the whole board.
- **Every change writes all of it back**, from the copy that the request loaded. If two requests change it at the same time, one change can be lost. Don't use it for counters or for anything that visitors change.

## The cache server

An administrator can connect a [cache](../../../manual/concepts/system/caching.md) such as Redis in `config.php`. It's off by default, so your add-on must work without one. `\XF::app()->cache()` returns the cache, or `null` if there isn't one:

```php
$cache = \XF::app()->cache('demo_example');

$items = $cache ? $cache->fetch('demo_example_top') : false;
if ($items === false)
{
    $items = $this->calculateTopItems();
    if ($cache)
    {
        $cache->save('demo_example_top', $items, 600);
    }
}
```

`fetch()` returns `false` when there's no value, so don't store `false` itself. The last argument of `save()` is the lifetime in seconds. If you leave it out, XenForo sets no expiry.

The argument of `cache()` is a context: a name that lets the administrator give one kind of data its own server, in the [cache settings](../../../manual/installing/config/cache.md). Without such a setting, you get the main cache, which XenForo uses too, so start your keys with your add-on's name.

Values can disappear at any time. The server can restart or run out of room, and upgrading XenForo empties the cache that holds the registry, which is normally the main one.

You don't need this cache for registry data. When there's a cache server, the registry keeps a copy of each entry there for an hour and reads that first. This is why a change made directly in the `xf_data_registry` table can seem to have no effect: use `set()`, which updates both.

## Related

- [Create a repository](../../guides/data/create-a-repository.md)
- [Add a cron entry](../../guides/jobs-and-commands/add-a-cron-entry.md): refresh a stored value on a schedule
- [Add a rebuild job](../../guides/jobs-and-commands/add-a-rebuild-job.md): let administrators correct stored figures
- [The entity life cycle](./entity-lifecycle.md): when `_postSave()` runs
