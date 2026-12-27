---
title: Cache settings in config.php
description: The config.php settings that turn on caching, choose a cache provider, and control session and guest page caching.
type: reference
covers:
  - config:XF:cache
  - config:XF:cache-apcu
  - config:XF:cache-filesystem
  - config:XF:cache-memcached
  - config:XF:cache-redis
  - config:XF:cache-context
  - config:XF:cache-namespace
  - config:XF:cache-sessions
  - config:XF:pagecache
  - config:XF:pagecache-advanced
replaces: []
verified: "2.3.15@0d08fab"
sidebar_label: Cache
sidebar_position: 4
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

These settings turn on a [cache](../../concepts/system/caching.md): a place that XenForo reads stored data from, so the database has less to do. They go in `src/config.php`, a file on the server: see [Edit config.php](./edit-config-php.md). To set up a cache for the first time, follow [Set up a cache with Redis or Memcached](../server/set-up-a-cache.md). This page lists every setting.

## Main cache settings

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['cache']['enabled']` | `false` | `true` turns caching on. Nothing else on this page works without it. |
| `$config['cache']['provider']` | `'Null'` | The type of cache. `'Null'` stores nothing. The types are below. |
| `$config['cache']['config']` | `[]` | The settings for that type of cache, such as the server's address. |
| `$config['cache']['namespace']` | `'xf'` | A short name added to everything the board stores. |
| `$config['cache']['sessions']` | `false` | `true` keeps [login sessions](#login-sessions), the record of who's logged in, in the cache. |

If two boards use the same cache, including a test copy, give each one a different `namespace`. Otherwise, each board overwrites the other's data. Use only letters, numbers, `-`, `_`, `+` and `.`.

```php
$config['cache']['namespace'] = 'board-one';
```

## Cache providers

A provider is the program or place that holds the cache. If a provider's PHP extension is missing, or a required setting is, the board stops with an error: see [Cache settings cause errors](../../troubleshooting/errors/cache-errors.md).

### Redis

Redis is a separate program that keeps data in memory. This provider needs PHP's `redis` extension.

```php
$config['cache']['enabled'] = true;
$config['cache']['provider'] = 'Redis';
$config['cache']['config'] = [
    'host' => '127.0.0.1',
    'password' => '<redis-password>',
];
```

| Key in `config` | Default | What it is |
| --- | --- | --- |
| `host` | None, required | The server's address, or the path of its Unix socket. |
| `port` | `6379` | The server's port. XenForo ignores it for a socket. |
| `password` | None | The server's password. Leave the line out if there isn't one. |
| `database` | `0` | The number of the Redis database to use. |
| `timeout` | `30` | How many seconds to wait for a connection. |
| `persistent` | `false` | `true` keeps the connection open between page loads. |
| `persistent_id` | None | A name for the persistent connection. Setting it also turns `persistent` on. |

### Memcached

Memcached is also a separate program that keeps data in memory. This provider needs PHP's `memcached` extension.

```php
$config['cache']['enabled'] = true;
$config['cache']['provider'] = 'Memcached';
$config['cache']['config'] = [
    'servers' => [
        ['host' => '192.0.2.10', 'port' => 11211],
        ['host' => '192.0.2.11', 'port' => 11211],
    ],
];
```

| Key in `config` | Default | What it is |
| --- | --- | --- |
| `servers` | One server at `localhost` | A list of servers. XenForo spreads the data across them. |
| `persistent_id` | None | A name for a connection that stays open between page loads. |

Each server in the list has these keys:

| Key in each server | Default | What it is |
| --- | --- | --- |
| `host` | None, required | The server's address, or the path of its Unix socket. |
| `port` | `11211` | The server's port. Leave it out for a socket. |
| `user`, `password` | None | The login, if the server needs one. Set both or neither. |

### APCu

APCu is a PHP extension that keeps data in PHP's own memory, so there's no separate program to run. This provider has no settings of its own.

```php
$config['cache']['enabled'] = true;
$config['cache']['provider'] = 'Apcu';
```

### Files on disk

The `Filesystem` provider keeps the cache as files in a folder you choose. PHP must be able to write to the folder, and visitors must not be able to open it from the web.

```php
$config['cache']['enabled'] = true;
$config['cache']['provider'] = 'Filesystem';
$config['cache']['config'] = [
    'directory' => '/path/to/cache',
];
```

| Key in `config` | Default | What it is |
| --- | --- | --- |
| `directory` | None, required | The full path of the folder. |
| `clean` | `1000` | How often XenForo deletes expired files: on average, once in this many page loads. The lowest is `2`. |

## Login sessions

A session is the record of a visitor's current visit, including who they're logged in as. Sessions stay in the database unless you move them:

```php
$config['cache']['sessions'] = true;
```

The cache needs enough room for them. If it's emptied or fills up, sessions are lost, and members who didn't select **Stay logged in** when they logged in have to log in again. The same happens when you change this setting. Sessions for the admin control panel always stay in the database.

## Separate caches for each kind of data

XenForo calls each kind of data it caches a context. By default, they all share the main cache, apart from `page`. You can give any of them its own.

| Context | What it holds | Without its own settings |
| --- | --- | --- |
| `registry` | Data that most pages need, such as [options](../../concepts/board/options.md) and [styles](../../concepts/styles-and-languages/styles.md) | Uses the main cache |
| `css` | The finished [CSS](../../concepts/styles-and-languages/css-and-less.md), which controls how pages look | Uses the main cache |
| `sessions` | Login sessions | Uses the main cache if `$config['cache']['sessions']` is `true` |
| `page` | Whole pages for guests | Isn't cached |

A context takes a `provider` and a `config`, in the same form as the main cache. It can also have a `namespace`, and uses the main one if you leave it out. This example keeps sessions in a second Redis database:

```php
$config['cache']['context']['sessions']['provider'] = 'Redis';
$config['cache']['context']['sessions']['config'] = [
    'host' => '127.0.0.1',
    'database' => 1,
];
```

Settings for the `sessions` context also turn session caching on. `$config['cache']['enabled']` must be `true` for any context to work.

## Guest page cache

The guest page cache stores whole pages and serves the copies to guests, who are visitors that aren't logged in. [Set up guest page caching](../server/set-up-guest-page-caching.md) has the steps. It needs settings for the `page` context above, even if it uses the same server as the main cache: without them, XenForo stores no pages.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['pageCache']['enabled']` | `false` | `true` turns the guest page cache on. |
| `$config['pageCache']['lifetime']` | `300` | How many seconds a stored page is used for. The lowest is `10`. |
| `$config['pageCache']['routeMatches']` | `[]` | The parts of the board to store. An empty list means all of them. |
| `$config['pageCache']['recordSessionActivity']` | `true` | `false` stops XenForo from updating the list of who's online when it serves a stored page. That's less work for the database, but the guest count is lower than it should be. |
| `$config['pageCache']['onSetup']` | `null` | A PHP closure (a function without a name) for custom rules. |

XenForo never stores pages of 800 KB or more, or the login and registration pages.

`routeMatches` compares the start of the address, after your board's own address. This example stores only [threads](../../concepts/content/threads-and-posts.md) and [forums](../../concepts/forums/index.md):

```php
$config['pageCache']['routeMatches'] = ['threads/', 'forums/'];
```

An empty string, `''`, matches the board's index page. An entry that starts with `#` is a regular expression, a pattern that describes text.

`onSetup` is for people who write PHP. It must be a closure: XenForo ignores a function's name in quotation marks. XenForo calls the closure with its `XF\PageCache` object. If it returns `false`, the page cache is off for that request.

## Related

- [The config.php file](./index.md)
- [Set up a cache with Redis or Memcached](../server/set-up-a-cache.md)
- [Set up guest page caching](../server/set-up-guest-page-caching.md)
- [Caching](../../concepts/system/caching.md): what XenForo caches, and what each cache is for
- [The board is slow](../../troubleshooting/errors/board-is-slow.md)
