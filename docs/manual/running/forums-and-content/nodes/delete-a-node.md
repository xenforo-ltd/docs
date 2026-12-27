---
title: Delete a node
description: Delete a node and choose whether the nodes inside it are deleted or moved.
type: how-to
covers:
  - acp-task:XF:delete-a-node
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

Deleting a [node](../../../concepts/forums/index.md) removes a forum, category, page, link or search forum from your board for good. A forum's [threads](../../../concepts/content/threads-and-posts.md) are deleted with it. You need to be an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

If you only want a forum out of sight, [make it private](../../members/groups-and-permissions/make-a-forum-private.md) instead. To keep it readable but stop new posts, [edit the forum](./edit-a-node.md) and clear **Allow new messages to be posted in this forum** under **Advanced options**.

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md). On XenForo Cloud, [make a backup from the admin control panel](../../../xenforo-cloud/backups/back-up-now.md) instead.
- Move any threads you want to keep to another forum. To move all of them at once, [batch update the threads](../threads/batch-update-threads.md).
- If an [RSS feed](./import-an-rss-feed.md) posts to the forum, choose another forum for the feed. Otherwise it stops importing.

## Steps

1. In the admin control panel, go to **Forums > Nodes**.

2. Select the delete icon at the end of the node's row. A confirmation opens.

3. If the node has other nodes inside it, choose what happens to them:
   - **Attach this node's children to its parent** keeps them and moves them up one level. This is selected by default.
   - **Delete this node's children** deletes everything inside the node, at every level, including the threads in those forums.

   :::danger
   Deleting a forum permanently deletes every thread and post in it. Deleting a page deletes its content. This can't be undone.
   :::

4. Select **Delete**.

If the forum has many threads, XenForo shows its progress as it deletes them. Keep the page open until it finishes.

Members keep their message counts, but lose the [reaction score](../../../concepts/content/reactions.md) they got from the deleted posts.

Nodes that moved up a level no longer inherit [permissions](../../../concepts/groups-and-permissions/node-permissions.md), a style or moderators from the deleted node. They inherit from their new parent, so check who can view them.

## Check that it worked

The node is no longer listed in **Forums > Nodes** or on the board's forum list. Any nodes you kept are listed under the deleted node's parent, or at the top level if it had no parent.

## Undo the change

A deleted node can't be brought back from the admin control panel. The only way to recover its threads is to [restore your board from a backup](../../../installing/back-up-and-move/restore.md), which also loses everything posted since the backup was made.

## Related

- [Edit a node](./edit-a-node.md): hide a node from the forum list, or move it
- [Reorder nodes](./reorder-nodes.md)
- [Soft deletion and permanent deletion](../../../concepts/content/soft-and-permanent-deletion.md)
