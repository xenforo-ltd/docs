---
title: Set up guest page caching
description: Show visitors who aren't logged in a stored copy of each page, so your server builds fewer pages.
type: how-to
covers:
  - acp-task:XF:configure-page-cache
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

[Guest page caching](../../concepts/system/caching.md) stores a finished copy of each page that a guest, a visitor who isn't logged in, opens. The next guest who opens the same page within five minutes gets the copy, and XenForo doesn't have to build the page again. It's useful when a lot of your visitors are guests, such as people arriving from search engines. Members always get a fresh page. To turn it on, you need access to your server's files.

## Before you start

- Keep a copy of `src/config.php`.
- [Set up a cache with Redis or Memcached](./set-up-a-cache.md) first. The page cache uses the same software.
- Decide whether these effects suit your board:
  - Guests can see a page that's up to five minutes old.
  - When a guest gets a stored copy of a [thread](../../concepts/content/threads-and-posts.md), the thread's view count doesn't go up.
- Check how much memory your cache has. Stored pages take much more room than XenForo's other cached data and can push it out when memory runs out. On a busy board, use a separate Redis or Memcached server for pages.

## Steps

1. Open `src/config.php` in a text editor. See [Edit config.php](../config/edit-config-php.md).

2. Below your existing cache settings, add these lines. They need the line `$config['cache']['enabled'] = true;`, which you added when you set up the cache.

   ```php
   $config['pageCache']['enabled'] = true;
   $config['cache']['context']['page']['provider'] = 'Redis';
   $config['cache']['context']['page']['config'] = [
       'host' => '127.0.0.1',
       'port' => 6379,
       'password' => '<redis-password>',
       'database' => 1,
   ];
   ```

   The page cache needs its own settings, even if it uses the same server: without them, XenForo stores no pages. `'database' => 1` keeps pages apart from the rest of the cache, which uses database 0. Leave out the `password` line if your Redis has no password.

   For Memcached, set the provider to `Memcached` and use the same `servers` setting as in your main cache settings. Memcached has no `database` setting.

3. Save the file, and upload it if you edited a copy.

To store pages for a different length of time, or only for some parts of the board, see [Cache settings in config.php](../config/cache.md).

## Check that it worked

On a Mac or Linux computer, or on a Linux server, run this command twice, with your board's address in place of `<board-url>`:

```bash
curl -s -o /dev/null -D - "<board-url>/"
```

It prints the page's headers, the details a server sends with a page. The second time, they should include:

```text
X-XF-Cache-Status: HIT
```

## Undo the change

Remove the lines you added from `src/config.php`. Guests get fresh pages straight away.

## Related

- [Cache settings in config.php](../config/cache.md)
- [Caching](../../concepts/system/caching.md)
- [The board is slow](../../troubleshooting/errors/board-is-slow.md)
