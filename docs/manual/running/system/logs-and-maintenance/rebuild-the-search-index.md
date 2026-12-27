---
title: Rebuild the search index
description: Index all content again, or one type of it, so that searches find it, for example after an import.
type: how-to
covers:
  - acp-task:XF:rebuild-the-search-index
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

The [search index](../../../concepts/system/search.md) is the copy of your board's text that searches look in. XenForo keeps it up to date by itself. Rebuild it when content exists that searches can't find:

- after [importing content](../../../official-add-ons/importers/index.md) from other forum software
- after turning [Enhanced Search](../../../official-add-ons/enhanced-search/index.md), XenForo's Elasticsearch add-on, on or off
- after changing the **Search minimum word length** option, in **Setup > Options > Search options**
- when searches miss [threads or posts](../../../concepts/content/threads-and-posts.md) that you know exist

You need to be an administrator with the **Rebuild caches** [admin permission](../../../concepts/groups-and-permissions/administrators.md). No threads, posts or other content are changed.

## Before you start

On a large board, choose a quiet time. The rebuild reads all the content again, which can take hours and makes the server busier. Members can use the board while it runs.

## Steps

1. In the admin control panel, go to **Tools > Data maintenance > Rebuild caches**. **Rebuild search index** is the first section.
2. In **Content type**, leave **(All)** selected, or choose one type, such as **Posts**, if only that is missing.
3. Choose whether to select **Delete the index before rebuilding**:
   - Leave it clear after an import, or when results are missing. Searches keep working from the old index while the new one is built.
   - Select it when searches find things that no longer exist, or after changing the minimum word length. Until the rebuild finishes, searches find only what has been indexed again so far. It has an effect only with **(All)**: with one content type, nothing is deleted.
4. Leave **Items to process per page** at `500`. XenForo adjusts it as it goes.
5. Select **Rebuild now**. Keep the page open until it says "Cache rebuilt successfully."

If you close the page early, the work stops. After a few minutes, the **Rebuild caches** page shows "There are manual rebuild jobs awaiting completion." Select **Continue running them.** to go on from where it stopped.

On a self-hosted board, you can [run a command](../../../installing/command-line/use-the-command-line.md) in your board's folder instead, which suits a large board better. Add `--truncate` to delete the index first.

```bash
php cmd.php xf-rebuild:search
```

## Check that it worked

Search the board for a word from a thread that was missing. The thread is in the results.

If it's still missing, check that the word isn't too short or too common. [Search and the search index](../../../concepts/system/search.md) explains which words are ignored.

## Related

- [Build the Elasticsearch index](../../../official-add-ons/enhanced-search/setup/build-the-search-index.md): for boards that use Enhanced Search
- [Rebuild caches and counters](./rebuild-caches.md): the other tools on that page
- [Rebuild jobs are waiting or stuck](../../../troubleshooting/errors/rebuild-jobs-waiting.md)
- [Search options](../../../reference/options/search.md)
