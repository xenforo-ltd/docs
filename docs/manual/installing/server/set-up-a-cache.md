---
title: Set up a cache with Redis or Memcached
description: Choose a cache provider in config.php to reduce database load.
type: how-to
covers:
  - acp-task:XF:configure-cache
replaces:
  - /manual/config/cache
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo reads the same data, such as your board's options and languages, from the database on every page. A [cache](../../concepts/system/caching.md) keeps that data in the server's memory, so the database has less to do. This helps most on a busy board. Redis and Memcached are two programs that provide a cache. To use one, you need access to your server's files, and someone who can install software on the server.

## Before you start

- Keep a copy of `src/config.php`.
- Choose Redis or Memcached. If your host already provides Redis or Memcached, use that. If you have neither, choose Redis: the [guest page caching](./set-up-guest-page-caching.md) guide uses it too.
- Install and start it, following the [Redis](https://redis.io/docs/latest/operate/oss_and_stack/install/) or [Memcached](https://docs.memcached.org/) instructions, or ask your host to. Note its address, port and password, if it has one.
- Install the PHP extension with the same name, `redis` or `memcached`, for the version of PHP your board uses. Without it, your board stops with an error.
- If more than one board uses the same Redis or Memcached server, including a test copy, choose a different short name for each, such as `board-one`. Otherwise, the boards overwrite each other's data.

## Steps

1. Open `src/config.php` in a text editor. See [Edit config.php](../config/edit-config-php.md).

2. Add the lines for the cache you chose to the end of the file. For Redis:

   ```php
   $config['cache']['enabled'] = true;
   $config['cache']['provider'] = 'Redis';
   $config['cache']['config'] = [
       'host' => '127.0.0.1',
       'port' => 6379,
       'password' => '<redis-password>',
   ];
   ```

   Leave out the `password` line if your Redis has no password. For Memcached:

   ```php
   $config['cache']['enabled'] = true;
   $config['cache']['provider'] = 'Memcached';
   $config['cache']['config'] = [
       'servers' => [
           ['host' => '127.0.0.1', 'port' => 11211],
       ],
   ];
   ```

   `127.0.0.1` means the same server as your board. Change the address and port if yours are different.

3. If several boards share the cache, add this line, with a different name for each board:

   ```php
   $config['cache']['namespace'] = 'board-one';
   ```

4. Save the file, and upload it if you edited a copy.

## Check that it worked

Open your board. If you see "An unexpected error occurred. Please try again later.", XenForo can't use the cache. Remove the lines to bring the board back, then see [Cache settings cause errors](../../troubleshooting/errors/cache-errors.md).

If the board opens, check on the server that XenForo is storing data:

- **Redis:** run the command below. It should list names such as `xf:data_options`. Add `--askpass` if your Redis has a password. If you set a name for your board, use it in place of `xf`.

  ```bash
  redis-cli --scan --pattern 'xf:data_*'
  ```

- **Memcached:** run the command below. The `curr_items` number should be above 0. On Ubuntu, use `/usr/share/memcached/scripts/memcached-tool` in place of `memcached-tool`.

  ```bash
  memcached-tool 127.0.0.1:11211 stats
  ```

## Undo the change

Remove the lines you added from `src/config.php`. XenForo goes back to reading from the database, which always has a full copy of this data. If you turn the cache on again later, empty it first, or XenForo can use out-of-date settings for up to an hour.

## Related

- [Cache settings in config.php](../config/cache.md): every setting, other cache types, and how to keep login sessions in the cache
- [Set up guest page caching](./set-up-guest-page-caching.md)
- [Cache settings cause errors](../../troubleshooting/errors/cache-errors.md)
- [The board is slow](../../troubleshooting/errors/board-is-slow.md)
