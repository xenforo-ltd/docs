---
title: Set a forum's default thread sort order
description: Choose how threads in a forum are sorted by default, and limit the list to recent threads on busy forums.
type: how-to
covers:
  - acp-task:XF:set-a-forums-default-sort-order
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

Each [forum](../../../concepts/forums/index.md) lists its [threads](../../../concepts/content/threads-and-posts.md) with the most recent activity first. You can choose a different order, such as newest thread first or alphabetical, and you can leave old threads out of the list on a busy forum. Both settings are only the starting point: members can still [sort and filter the list](../../../using/forums/sort-and-filter-threads.md) for themselves. You need to be an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Forums > Nodes**, then select the forum.

2. Select **Advanced options** to open that part of the form.

3. In **Default sort order**, choose what to sort by:

   | Option | Sorts by |
   | --- | --- |
   | **Last message** | The date of the latest post in the thread. This is the default. |
   | **First message** | The date the thread was started |
   | **Title** | The thread's title |
   | **Replies** | The number of replies |
   | **Votes** | The [vote score](../../../concepts/content/content-voting.md). Only [suggestion forums](../../../concepts/forums/suggestion-forums.md) have this option. |

4. In the menu next to it, choose the direction. **Descending** puts the newest, or the highest number, first. **Ascending** puts the oldest or lowest first, and sorts titles from A to Z.

5. To leave out older threads, choose a period in **Thread list date limit**, from 7 days to 1 year. The list then shows only threads with a post in that period, which makes a very busy forum quicker to load. The default is **None**.

6. Select **Save**.

[Sticky threads](../../../moderating/threads/stick-a-thread.md), which are kept at the top of the forum, stay there whatever the order, and the date limit doesn't hide them. The settings apply only to this forum, not to the forums inside it.

## Check that it worked

Open the forum on the board and check the order of the threads. If you set a date limit and it leaves threads out, the last page of the list has a **Show older items** link that shows them.

## Undo the change

Follow the same steps and choose the old values. XenForo's defaults are **Last message** and **Descending** for **Default sort order**, and **None** for **Thread list date limit**.

## Related

- [Stick or unstick a thread](../../../moderating/threads/stick-a-thread.md): keep a thread at the top
- [Create a forum](./create-a-forum.md)
- [Reorder nodes](./reorder-nodes.md): change the order of the forums themselves
