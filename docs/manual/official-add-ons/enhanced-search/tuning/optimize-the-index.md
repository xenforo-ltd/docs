---
title: Optimize the Elasticsearch index
description: Recreate the index when the control panel says optimization is required.
type: how-to
covers:
  - acp-task:XFES:optimize-index
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Optimizing replaces the [Elasticsearch index](./elasticsearch-index.md), the copy of your board's text that [XenForo Enhanced Search](../index.md) looks in, with an empty one that has the structure XenForo needs. You then rebuild it to add your content again. Do this when **Setup > Enhanced search** shows **Optimization required** as **Yes**, for example after you turn [search suggestions](./turn-on-search-suggestions.md) on or off, or install an [add-on](../../../concepts/board/add-ons.md) whose content can be searched.

You need to be an administrator with the **Manage options** and **Rebuild caches** [admin permissions](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Choose a quiet time. Searches find almost nothing right after you optimize, and the rebuild can take hours on a large board. Threads, posts and other content aren't affected, because they're in your board's database.
- Check that **Enabled** says **Yes** at **Setup > Enhanced search**. While Enhanced Search is off, a rebuild fills the index of XenForo's built-in search instead.
- Note the **Documents** figure next to **Stats** on that page, to compare afterward.
- Don't do this on a [test copy of your board](../../../installing/back-up-and-move/create-a-test-copy.md) that's still connected to your live board's index. It would empty the live index.

## Steps

1. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Setup > Enhanced search**.

2. Next to **Optimization required**, select **Optimize now**. A window asks you to confirm. It says that this will delete the existing index and create a new one in its place.

   :::danger
   This deletes the index that your board searches. Until the rebuild finishes, members' searches miss content.
   :::

3. Select **Optimize**. The page reloads with the message "Your changes have been saved. To finish this action, you must now rebuild the search index."

4. In that message, select **rebuild the search index**. The **Rebuild caches** page opens.

5. Under **Rebuild search index**, leave **Content type** on **(All)** and **Delete the index before rebuilding** clear, because the index is already empty.

6. Select **Rebuild now**, and keep the page open until it says "Cache rebuilt successfully."

On a large self-hosted board, you can rebuild from the command line instead. See [Build the Elasticsearch index](../setup/build-the-search-index.md).

Your **Index configuration** settings, such as word stemming, carry over to the new index.

## Check that it worked

Go back to **Setup > Enhanced search**. **Optimization required** says **No**, and **Documents** has risen to about the figure you noted. Then [search the board](../../../using/finding-content/search-the-board.md) for a word from an old thread. The thread is in the results.

## Undo the change

You can't bring the old index back, and you don't need to: the rebuild makes a complete new one from your board's content. If the rebuild stops early, run it again.

## Related

- [The Elasticsearch index](./elasticsearch-index.md): why the structure can stop matching
- [Check the Elasticsearch server status](./check-server-status.md)
- [Elasticsearch connection and indexing errors](../setup/connection-and-indexing-errors.md)
- [Rebuild jobs are waiting or stuck](../../../troubleshooting/errors/rebuild-jobs-waiting.md)
