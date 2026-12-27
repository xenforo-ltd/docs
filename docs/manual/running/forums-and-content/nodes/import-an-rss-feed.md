---
title: Import an RSS feed into a forum
description: Post new items from an RSS or Atom feed as threads in a forum automatically, and preview the feed first.
type: how-to
covers:
  - acp-task:XF:import-an-rss-feed
  - acp-navigation:XF:rssFeedImporter
  - route:XF:admin:feeds
replaces:
  - /manual/forums/thread-rss-importer
verified: "2.3.15@0d08fab"
sidebar_position: 16
---

An RSS or Atom feed is a list of a website's latest items that other software can read. XenForo can check a feed regularly and start a [thread](../../../concepts/content/threads-and-posts.md) for each new item, for example to discuss posts from your company blog. You need to be an administrator with the **Manage threads and posts** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Find the feed's address on the website it comes from. It has to be available without logging in.
- Make sure you have permission to republish the content.
- [Create a forum](./create-a-forum.md) for the threads, if you don't have one.

:::warning
The first import starts a thread for every item in the feed, not only the latest one. Members who watch the forum can be notified of each of them.
:::

## Steps

1. In the admin control panel, go to **Forums > Thread content > RSS feed importer**.
2. Select **Add feed**.
3. Enter the feed's address in **URL**, and choose how often to check it in **Fetch new entries every**.
4. In **Posting user**, choose who the threads are from:
   - **Post as guest, use name information from feed data.** shows the item's author, or the feed's title if it doesn't name one.
   - **Post as the following user:** uses the member you enter.
5. In **Destination forum**, choose the forum.
6. To change what's posted, edit **Title template** and **Message template**. XenForo replaces `{title}`, `{description}`, `{content}`, `{author}` and `{link}` with details from the item. If you leave **Title template** empty, the thread gets the item's title. **Message template** is already filled in to post the item's content and a link to the original.
7. Under **Options**, choose how the threads are posted:
   - **Post immediately** makes them visible at once, even if the forum [requires approval](./require-approval-in-a-forum.md). Clear it to send them to the [approval queue](../../../moderating/approvals/approval-queue.md).
   - **Unlocked** lets members reply.
   - **Sticky** keeps every imported thread at the top of the forum.
8. Select **Preview**. XenForo shows how one item from the feed, picked at random, would look. If you see "There was a problem requesting the feed.", check the address.
9. Select **Save**.

The first import normally runs within about 10 minutes. It's one of XenForo's [cron entries](../../../concepts/system/cron-entries.md), so it can take longer on a board with few visitors.

## Check that it worked

To import without waiting, select **Import now** next to the feed in the list. Then open the forum on the board. The threads are there, or in the approval queue if you cleared **Post immediately**.

XenForo imports each item once. It doesn't update the thread if the website changes the item later.

## Undo the change

To pause a feed, turn off the switch next to it in the list. To stop it for good, select the delete icon, then **Delete**. If you add the same feed again later, all of its items are imported again.

Neither pausing nor deleting a feed removes threads that were already imported. [Delete those](../../../moderating/threads/delete-threads.md) on the board.

## Related

- [Scheduled jobs aren't running](../../../troubleshooting/errors/jobs-not-running.md): if new items never arrive
- [Batch update threads](../threads/batch-update-threads.md): move or delete many imported threads
