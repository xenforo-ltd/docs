---
title: Turn on search suggestions
description: Let the search box suggest matching threads and other content while members type, then rebuild the index to support it.
type: how-to
covers:
  - acp-task:XFES:configure-search-suggestions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

Search suggestions list matching titles under the search box while someone types, so they can [open a result](./use-search-suggestions.md) without going to the results page. They're off by default. They need [XenForo Enhanced Search](../index.md), because XenForo's built-in search can't provide them. After you turn them on, everyone who can search gets them.

You need to be an [administrator](../../../concepts/groups-and-permissions/administrators.md) with the **Manage options** and **Rebuild caches** admin permissions.

## Before you start

- [Turn on Enhanced Search](../setup/turn-enhanced-search-on-or-off.md). On XenForo Cloud, it's already set up.
- [Show advanced options](../../../running/system/admin-control-panel/show-advanced-options.md). **Enable search suggestions** is hidden until you do.
- Choose a quiet time. You have to delete and rebuild the [search index](./elasticsearch-index.md), the copy of your board's text that searches look in. That can take hours on a large board, and until it finishes, searches find only what has been indexed again so far. Your threads and posts aren't affected.

## Steps

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Setup > Options > Search options**.

2. Select **Enable search suggestions**, then select **Save**. If you can't select it, Enhanced Search is off.

3. Go to **Tools > Data maintenance > Rebuild caches** and find **Rebuild search index**, the first section.

   :::danger
   The next two steps delete the whole index, and searches miss content until the rebuild finishes. If another board uses the same index name on this Elasticsearch server, they delete that board's index too.
   :::

4. Leave **Content type** set to **(All)**, and select **Delete the index before rebuilding**. Suggestions need titles to be stored in an extra way, and XenForo sets that up only when it creates the index. If you choose a single content type, the index isn't deleted.

5. Select **Rebuild now**. Keep the page open until it says "Cache rebuilt successfully."

On a large self-hosted board, the command line suits the rebuild better. [Rebuild the search index](../../../running/system/logs-and-maintenance/rebuild-the-search-index.md) has the command. Add `--truncate` to it, so that it deletes the index first.

## Check that it worked

1. On the board, select **Search** at the top of the page and type the first few letters of a word in a [thread's](../../../concepts/content/threads-and-posts.md) title. The thread appears in a list under the box.
2. In the admin control panel, go to **Setup > Enhanced search**. **Optimization required** says **No**. If it says **Yes**, the index wasn't deleted: repeat steps 3 to 5.

## Undo the change

Clear **Enable search suggestions** and select **Save**. The suggestions stop straight away, and searches carry on working.

**Optimization required** then says **Yes**, because the index still has the extra copy of each title. You can leave it like that. Removing the copy means [optimizing the index](./optimize-the-index.md), which also deletes it and needs another rebuild.

## Related

- [Pick a result from search suggestions](./use-search-suggestions.md): how members use them
- [Favor newer content in search results](./favor-newer-content.md): also changes the order of suggestions
- [Search options](../../../reference/options/search.md)
