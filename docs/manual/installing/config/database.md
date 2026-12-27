---
title: Database settings in config.php
description: The config.php settings for connecting to the database, its character set and engine, replication, sockets and SSL.
type: reference
covers:
  - config:XF:db
  - config:XF:db-charset-engine
  - config:XF:db-replication
  - config:XF:db-socket
  - config:XF:db-ssl
  - config:XF:fullunicode
  - config:XF:searchinnodb
replaces: []
verified: "2.3.15@0d08fab"
sidebar_label: Database
sidebar_position: 3
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

These settings tell XenForo how to connect to its MySQL or MariaDB database, which holds your members, [posts](../../concepts/content/threads-and-posts.md) and settings. They go in `src/config.php`, a file on the server: see [Edit config.php](./edit-config-php.md). The [installer](../install/install-in-browser.md) fills in the connection details, and most boards need nothing else here.

## Connection details

Your web host gives you these values, or you choose them when you create the database.

| Setting | Default | What it is |
| --- | --- | --- |
| `$config['db']['host']` | `'localhost'` | The name or IP address of the database server. `'localhost'` is the server XenForo runs on. |
| `$config['db']['port']` | `3306` | The port of the database server. |
| `$config['db']['username']` | Empty | The database user that XenForo logs in as. |
| `$config['db']['password']` | Empty | That user's password. |
| `$config['db']['dbname']` | Empty | The name of the database. |

For example:

```php
$config['db']['host'] = 'localhost';
$config['db']['port'] = 3306;
$config['db']['username'] = '<database-user>';
$config['db']['password'] = '<database-password>';
$config['db']['dbname'] = '<database-name>';
```

If any of these is wrong, the whole board stops: see [You see a database error](../../troubleshooting/errors/database-error.md).

## Emoji and full Unicode

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['fullUnicode']` | `false` | `true` lets the board store every character, including emoji. |

The installer adds this setting as `true`. The default of `false` applies only if the line is missing, as it can be on a board that began on XenForo 1.

With `true`, XenForo connects to the database and creates tables in the `utf8mb4` character set. With `false`, it uses the older `utf8`, and removes emoji and other four-byte characters from what people write.

This setting doesn't change existing tables. If yours use `utf8`, [convert the database to utf8mb4](../maintenance/convert-to-utf8mb4.md) before you set it to `true`. Otherwise, the admin control panel's dashboard warns "Full Unicode support has been enabled in config.php but your database is not set to support this."

## Built-in search

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['searchInnoDb']` | `false` | `true` tells XenForo that its search table uses InnoDB, one of MySQL's storage engines (ways to store a table). |

This applies to XenForo's own [search](../../concepts/system/search.md), not to [XenForo Enhanced Search](../../official-add-ons/enhanced-search/index.md). The installer adds it as `true`. On a board first installed before XenForo 2.3, the search table may use the older MyISAM engine, and the line is missing.

With `true`, members can sort search results by relevance, and XenForo follows InnoDB's list of common words to ignore. The setting doesn't convert the table, so [convert the search tables to InnoDB](../maintenance/convert-search-to-innodb.md) before you add it.

## Unix socket

A socket is a special file that programs on the same server can connect through, instead of a port.

| Setting | Default | What it is |
| --- | --- | --- |
| `$config['db']['socket']` | `null` | The path of the database server's socket file. |

Set it if your host gives you a socket path:

```php
$config['db']['host'] = 'localhost';
$config['db']['socket'] = '/path/to/mysqld.sock';
```

XenForo passes the host, port and socket to PHP's MySQL extension. PHP's documentation says [how they work together](https://www.php.net/manual/en/mysqli.construct.php).

## Encrypted connection

Use these settings if the database is on another server and that server accepts SSL connections. The files come from whoever runs the database server, and PHP must be able to read them. Setting `enabled` alone doesn't encrypt the connection: set at least one of the others too.

| Setting | Default | What it is |
| --- | --- | --- |
| `$config['db']['ssl']['enabled']` | `false` | `true` makes XenForo use the settings below. |
| `$config['db']['ssl']['ca']` | `null` | The path of the certificate authority file. |
| `$config['db']['ssl']['capath']` | `null` | The path of a folder of certificate authority files. |
| `$config['db']['ssl']['cert']` | `null` | The path of the client certificate. |
| `$config['db']['ssl']['key']` | `null` | The path of the client certificate's private key. |
| `$config['db']['ssl']['cipher']` | `null` | The ciphers to allow. |

For example:

```php
$config['db']['ssl']['enabled'] = true;
$config['db']['ssl']['ca'] = '/path/to/ca.pem';
```

## Character set, collation and table engine

`fullUnicode` sets the right character set and collation (the rules for sorting and comparing text). Change these only if a database specialist tells you to.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['db']['charset']` | `utf8mb4`, or `utf8` if `fullUnicode` is `false` | The character set of the connection. It doesn't change the character set of new tables. |
| `$config['db']['collation']` | `utf8mb4_general_ci`, or `utf8_general_ci` if `fullUnicode` is `false` | The collation of new tables. It must belong to the same character set. |
| `$config['db']['engine']` | `InnoDB` | The storage engine of new tables. |

## Separate read and write servers

A large board can have one main database server and copies of it, called replicas. XenForo can read from a replica and write to the main server. You set up the copying (replication) between the servers in MySQL or MariaDB.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['db']['adapterClass']` | `'XF\Db\Mysqli\Adapter'` | How XenForo connects. Set it to `'XF\Db\Mysqli\ReplicationAdapter'` to use two servers. |
| `$config['db']['write']` | None | The connection details of the main server. |
| `$config['db']['read']` | None | The connection details of the replica. |

`write` and `read` each take the same settings as an ordinary connection, including `port`, `socket`, `ssl` and `charset`. They replace the settings directly under `db`, apart from `collation` and `engine`, which stay there.

```php
$config['db']['adapterClass'] = 'XF\Db\Mysqli\ReplicationAdapter';
$config['db']['write'] = [
    'host' => '192.0.2.10',
    'username' => '<database-user>',
    'password' => '<database-password>',
    'dbname' => '<database-name>',
];
$config['db']['read'] = [
    'host' => '192.0.2.11',
    'username' => '<database-user>',
    'password' => '<database-password>',
    'dbname' => '<database-name>',
];
```

A replica can be slightly behind. Once a page has written something, XenForo uses the main server for the rest of that page, and for that visitor's requests over the next five seconds, so they see what they posted.

## Related

- [The config.php file](./index.md)
- [Emoji can't be saved](../../troubleshooting/errors/emoji-not-saving.md)
- [Move your board to a new server](../back-up-and-move/move-server.md): when the connection details change
- [Server requirements](../install/server-requirements.md): the database versions XenForo supports
