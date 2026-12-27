---
title: Convert the search tables to InnoDB
description: Convert an older board's search table with xf:convert-search-innodb, so members can sort search results by relevance.
type: how-to
covers:
  - acp-task:XF:convert-search-innodb
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo's built-in search keeps its [search index](../../concepts/system/search.md) in one database table, `xf_search_index`. On older boards, that table uses MyISAM, an older way for MySQL to store a table, and members can't sort results by relevance. After you convert it to InnoDB, they can, with the best matches first. This is a job for an administrator with command line access to the server and permission to edit XenForo's files.

If your board uses [XenForo Enhanced Search](../../official-add-ons/enhanced-search/index.md), you don't need this: searches don't use the table.

## Before you start

- [Back up your board](../back-up-and-move/back-up.md).
- Open `src/config.php` and look for `$config['searchInnoDb'] = true;`. If it's there, your board is already set up for InnoDB.
- Know how to [use the command line tools](../command-line/use-the-command-line.md).
- Choose a quiet time. The conversion empties the index, so searches miss content until it's rebuilt, which can take hours on a large board. Posts and threads aren't affected.

## Steps

1. In a terminal on the server, go to your board's folder and run:

   ```bash
   php cmd.php xf:convert-search-innodb
   ```

   If it says "The MySQL search index is already using the InnoDB engine.", skip to step 4.

2. When it asks "Would you like to proceed? \[y/N]", enter `y`. The command empties and converts the table. It also sets the **Search minimum word length** option to match your database server, because MySQL has a separate setting for InnoDB.

3. When it asks "The search index must be rebuilt. Would you like to rebuild it now? \[y/N]", enter `y`, and leave the terminal open until you see "Conversion complete!".

   If you enter `n`, [rebuild the search index](../../running/system/logs-and-maintenance/rebuild-the-search-index.md) yourself afterward.

4. Open `src/config.php` in a text editor and add this line at the end. If the file ends with `?>`, add it above that. See [Edit config.php](../config/edit-config-php.md).

   ```php
   $config['searchInnoDb'] = true;
   ```

## Check that it worked

[Search the board](../../using/finding-content/search-the-board.md) for a word you know is in an older post. The post should be in the results. On the board's full search page, **Order by** should offer **Relevance** as well as **Date**.

## Undo the change

XenForo has no command to change the table back. If you need the old table, [restore your backup](../back-up-and-move/restore.md), including `src/config.php`. Anything posted since the backup is lost.

## Related

- [Search returns missing or no results](../../troubleshooting/features/search-results-missing.md)
- [Search options](../../reference/options/search.md): includes **Search minimum word length**
- [Database settings in config.php](../config/database.md): what `searchInnoDb` does
