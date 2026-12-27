---
title: Create a search forum
description: Add a node that lists threads matching search criteria, such as threads with a tag or prefix, as if they were in one forum.
type: how-to
covers:
  - acp-task:XF:create-a-search-forum
  - route:XF:admin:search-forums
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A search forum lists [threads](../../../concepts/content/threads-and-posts.md) from your other forums that match criteria you set, such as every thread with the [prefix](../../../concepts/content/thread-prefixes.md) "Bug". It's a [node](../../../concepts/forums/index.md) on the forum list, like a forum, but the threads stay where they are and nobody can post in it. Creating one is a task for an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

Visitors see only the threads they have permission to view.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Forums > Nodes**, then select **Add node**.
2. Under **Node type**, select **Search forum**, then select **Proceed...**.
3. Enter a **Title** of up to 50 characters and, if you want, a **Description** of what the list shows.
4. In **Parent node**, select the category or other node the search forum goes in, and set **Display order**. Among nodes with the same parent, [lower numbers come first](../../../concepts/board/display-order.md).
5. Under **Search results**, choose how the list works:
   - **Sort order**: **Last message**, **Start date**, **Title**, **Replies** or **Views**.
   - **Maximum results**: the most threads to list, from 20 to 1000. The default is 200.
   - **Cache length**: how many minutes XenForo keeps the list before it searches again, from 1 to 1440 (a day). The default is 10. A shorter time keeps the list more up to date but makes the server work more.
6. Under **Thread criteria**, fill in only the criteria you need. See [Choose the criteria](#choose-the-criteria).
7. Select **Save**.

### Choose the criteria

A thread must match every criterion you fill in. Those you leave empty have no effect. The most useful are:

| Criterion | Matches |
| --- | --- |
| **Prefix** | Threads with any of the prefixes you select |
| **Tags** | Threads with all of the [tags](../../../using/posting/tag-a-thread.md) you enter. If a tag doesn't exist, the list is empty. |
| **Thread type** | Threads of the [types](../../../concepts/forums/thread-types.md) you select, such as questions |
| **Forum** | Threads in the forums you select, or outside them if you choose **Exclude selected**. Forums inside a selected forum aren't included unless you select them too. |
| **Created by** | Threads started by a member whose name contains this text |
| **Created in last**, **Last post in last** | Threads started, or last replied to, within this time |
| **State** | **Visible** is already selected. Leave it that way to keep deleted threads, and threads waiting for approval, off the list. |

You can also match the title, the number of replies or views, scores, [locked](../../../moderating/threads/lock-a-thread.md), [sticky](../../../moderating/threads/stick-a-thread.md) or [featured](../../../moderating/threads/feature-a-thread.md) threads, the [user groups](../../../concepts/groups-and-permissions/user-groups.md) of the person who started the thread, and your [custom thread fields](../threads/add-a-custom-thread-field.md).

## Check that it worked

Open the forum list on your board and select the search forum. The matching threads are listed. If you see "There are no threads matching this search forum.", [edit the search forum](./edit-a-node.md) and remove criteria one at a time.

Later on, a thread that starts to match appears only when the **Cache length** has passed and XenForo has searched again.

## Undo the change

[Delete the search forum](./delete-a-node.md). The threads it lists aren't affected, because they belong to their own forums.

## Related

- [Browse a search forum](../../../using/forums/search-forums.md): what members see
- [Set up a widget](../../appearance/navigation-and-widgets/set-up-a-widget.md): the **Search forum** widget shows the list in a block on other pages
- [Create a thread prefix](../threads/create-a-thread-prefix.md)
