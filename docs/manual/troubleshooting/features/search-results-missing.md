---
title: Search returns missing or no results
description: Find out why searches miss threads and posts that exist, from ignored words to a search index that needs rebuilding.
type: troubleshooting
covers:
  - troubleshooting:XF:search-results-missing
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Members search for something you know is on the board, and get "No results found." or a list with [threads and posts](../../concepts/content/threads-and-posts.md) missing. XenForo doesn't search the posts themselves. It searches an [index](../../concepts/system/search.md), a separate copy of their words, so content that isn't in the index can't be found. An [administrator](../../concepts/groups-and-permissions/administrators.md) can rebuild it, but first rule out the ordinary reasons for a missing result.

## Before you start

To change search options, you need the **Manage options** admin permission. Rebuilding the index needs the **Rebuild caches** admin permission, and changing a user group's permissions needs **Manage user groups**.

## Rule out how search normally works

- **Short and common words are ignored.** By default, a word needs three letters, and words such as "about" don't count. XenForo says "The following words were not included in your search because they are too short, too long, or too common", or that the search couldn't be completed. Try a longer, less common word.
- **Results are reused for an hour.** A member who repeats a search gets the same list, without newer posts. Changing the search gets a fresh one. Administrators and moderators always get fresh results, so you might see posts that the member doesn't.
- **Members find only what they're allowed to see.** If you can find a thread and a member can't, see [A member can't see a forum or thread](../access/member-cant-see-content.md).
- **Long result lists stop at a limit**, 200 by default. To reach the rest, [narrow the search](../../using/finding-content/narrow-a-search.md).

## Turn search on

If there's no search box at the top of the page, or a member sees "You do not have permission to view this page or perform this action.", search is off or they aren't allowed to use it.

1. In the admin control panel, go to **Setup > Options > Search options**.
2. Turn on **Enable search engine**, then select **Save**.
3. If only some members are affected, give their [user group](../../concepts/groups-and-permissions/user-groups.md) the **Search** [permission](../../concepts/groups-and-permissions/permissions.md). See [Set user group permissions](../../running/members/groups-and-permissions/set-user-group-permissions.md).

The search box should appear when the member reloads the page. To undo the fix, turn the option off, or put the permission back.

## Rebuild the search index

This is the likely cause if content is missing for everyone, especially after you [import](../../official-add-ons/importers/index.md) content or turn the [Enhanced Search](../../official-add-ons/enhanced-search/index.md) [add-on](../../concepts/board/add-ons.md) on or off. A rebuild can take hours on a large board, and members can keep searching while it runs.

1. Go to **Tools > Data maintenance > Rebuild caches**.
2. Under **Rebuild search index**, leave **Content type** on **(all)** and **Delete the index before rebuilding** clear. If you delete the index, searches find almost nothing until the rebuild has finished.
3. Select **Rebuild now**, and keep the page open until it says "Cache rebuilt successfully."

On a self-hosted board, you can run it [from the command line](../../installing/command-line/use-the-command-line.md) instead, in your board's folder:

```bash
php cmd.php xf-rebuild:search
```

Search for a word that was missing. The content should be in the results. For more detail, see [Rebuild the search index](../../running/system/logs-and-maintenance/rebuild-the-search-index.md).

## Match the minimum word length

This applies to self-hosted boards that don't use Enhanced Search. MySQL, the database that holds the index, has its own minimum word length. If XenForo's is lower, searches for short words can miss content.

1. Find MySQL's value, or ask your host for it: `innodb_ft_min_token_size` if your `config.php` has [`$config['searchInnoDb'] = true;`](../../installing/maintenance/convert-search-to-innodb.md), or `ft_min_word_len` if it doesn't.
2. Go to **Setup > Options > Search options**, and [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md).
3. Note the value of **Search minimum word length**, set it to the same number as MySQL's, and select **Save**.

A search for a shorter word now says that the word was ignored. To let members search for shorter words, your host must [lower MySQL's value](https://dev.mysql.com/doc/refman/8.4/en/fulltext-fine-tuning.html) and rebuild the full-text index of the `xf_search_index` table. To undo the fix, put the old number back.

## Check Enhanced Search

If your board uses [XenForo Enhanced Search](../../official-add-ons/enhanced-search/index.md), the index is in Elasticsearch, a separate program. When XenForo can't reach it, searches fail and new posts aren't indexed until a later retry succeeds. XenForo gives up on a post after several failed retries. See [Elasticsearch connection and indexing errors](../../official-add-ons/enhanced-search/setup/connection-and-indexing-errors.md). After you fix the connection, [rebuild the index](#rebuild-the-search-index).

## If none of these fixed it

Look for search errors in the [server error log](../../running/system/logs-and-maintenance/review-server-error-log.md). Note the words you searched for, a link to a post that should be found, and your XenForo version, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Search and the search index](../../concepts/system/search.md)
- [Search the board](../../using/finding-content/search-the-board.md)
- [Search options](../../reference/options/search.md)
