---
title: Cache settings cause errors
description: Get your board back after a cache setting breaks it, find the wrong setting, and fix a cache that does nothing.
type: troubleshooting
covers:
  - troubleshooting:XF:cache-misconfigured
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

After you set up or change a [cache](../../concepts/system/caching.md), a store such as Redis or Memcached that saves work for the database, every page of your board says "An unexpected error occurred. Please try again later." The same can happen later, if Redis stops or your host changes PHP. Or the board works, but the cache stays empty. The settings are in `src/config.php`, so whoever can edit files on the server can fix them.

## Before you start

- Save a copy of `src/config.php`, and know how to [edit it](../../installing/config/edit-config-php.md).
- Have [Cache settings in config.php](../../installing/config/cache.md) open. It lists every setting.

After each fix in the sections below, [turn the cache on](#turn-the-cache-off) again and open your board. It should load. Then [check that the cache is storing data](../../installing/server/set-up-a-cache.md).

## Turn the cache off

Do this first, so that members can use the board while you look for the cause.

1. In `src/config.php`, change the line that turns the cache on:

   ```php
   $config['cache']['enabled'] = false;
   ```

If the board still shows the error, the cache isn't the cause: see ["Oops! We ran into some problems" appears](./unexpected-error.md).

To undo this, change the value back to `true`. Empty the cache server first, because its data may be out of date.

## Find the exact error

The page that visitors see doesn't give the reason. If you can use the [command line](../../installing/command-line/use-the-command-line.md), XenForo can show it there.

1. Set `$config['cache']['enabled']` back to `true`. The board stops working again until you turn the cache off.

2. Add these lines at the end of `src/config.php`. They show full errors on the command line only, not to visitors.

   ```php
   if (PHP_SAPI === 'cli') {
       $config['debug'] = true;
   }
   ```

3. In your board's folder, run:

   ```bash
   php cmd.php list
   ```

   If the command line has the same problem as your website, the output starts "An exception occurred:" and gives the reason.

4. Remove the lines you added.

5. Turn the cache off until you've fixed the problem.

If only the public pages fail and the admin control panel works, the problem is in the settings for one kind of data, such as `$config['cache']['context']['page']` (see [separate caches for each kind of data](../../installing/config/cache.md)). The reason is then in **Logs > Errors > Server error log**.

Match the reason to a section below. If you can't use the command line, check each section in turn.

## Correct the provider's name

"Invalid cache provider" means that XenForo doesn't know the name in `$config['cache']['provider']`.

1. Set it to `'Redis'`, `'Memcached'`, `'Apcu'` or `'Filesystem'`.

## Add a missing setting

"Redis cache config must define a 'host'" and "Filesystem cache config must define a 'directory'" mean that a required value is missing, or is in the wrong place.

1. Add the value inside `$config['cache']['config']`:

   ```php
   $config['cache']['config'] = [
       'host' => '127.0.0.1',
   ];
   ```

   For `Filesystem`, use `'directory'` and the full path of a folder that PHP can write to.

If the message says that the namespace contains a character that isn't allowed, change `$config['cache']['namespace']` to use only letters, numbers, `-`, `_`, `+` and `.`.

## Install the PHP extension

Each provider except `Filesystem` needs a PHP extension. A change of PHP version often leaves it behind. The messages are:

- "Cannot find the "redis" extension nor the "predis/predis" package."
- "Memcached > 3.1.5 is required." On PHP versions before 8.1, it says ">= 2.2.0".
- "APCu is not enabled."

1. Install or enable the `redis`, `memcached` or `apcu` extension for the PHP version your website uses, or ask your host to. The command line can use a different PHP from your website, so check the website's.
2. Restart PHP.

## Fix the connection to Redis

"Redis connection failed" means that XenForo found the extension but couldn't reach Redis or log in to it.

1. Check that Redis is running on the server.
2. Compare `host`, `port`, `password` and `database` in `src/config.php` with your Redis server's own settings.

## Fix a cache that does nothing

If the board works but nothing is stored, XenForo is reading from the database instead. Check these in order:

1. `$config['cache']['enabled']` is `true`, and `$config['cache']['provider']` is set.
2. The server error log has no entry that starts "Deprecated cache provider:". XenForo ignores the older providers `Apc`, `Void`, `WinCache` and `XCache`. Use one of the four above.
3. For Memcached, the server is running, and its address and port are right. XenForo shows no error when it can't reach Memcached.
4. For `Filesystem`, PHP can write to the folder. XenForo shows no error for this either.

## If none of these fixed it

Leave the cache off: XenForo works without one. Note your XenForo and PHP versions, the provider and the exact error, then see [Get help with XenForo](../../get-started/get-help.md). Remove passwords from anything you send.

## Related

- [Set up a cache with Redis or Memcached](../../installing/server/set-up-a-cache.md)
- [Set up guest page caching](../../installing/server/set-up-guest-page-caching.md)
- [The board is slow](./board-is-slow.md)
