---
title: Change a resource's discussion thread
description: Connect a resource to a different thread, connect one that has none, or disconnect its discussion.
type: how-to
covers:
  - mod-action:XFRM:resource-discussion-thread
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

A resource in [XenForo Resource Manager](../index.md) can be connected to a [discussion thread](../concepts/discussion-threads.md): a [thread](../../../concepts/content/threads-and-posts.md) in a forum where members talk about it. [Moderators](../../../moderating/concepts/moderators.md) can connect a resource to a different thread, for example when members were already discussing it elsewhere, or disconnect it. You need the **Edit any resources** [permission](../../../concepts/groups-and-permissions/permissions.md) in the resource's [category](../concepts/categories.md).

## Before you start

- You must be able to view the thread you want to connect.
- It must be an ordinary discussion thread in a [discussion forum](../../../concepts/forums/discussion-forums.md). You can't connect a poll, question, article or suggestion, or a thread that's already connected to a resource.
- If the resource has a thread now and you may want it back, copy that thread's address first.

Changing the thread affects these:

- **The new thread** gets the resource's title area and tabs above its posts. From now on, XenForo replies in it when the author posts an update. If the resource's title changes later, the thread's title changes to match.
- **The old thread** stays in its forum with all its posts, as an ordinary thread.

Deleting the resource also affects the connected thread. By default, XenForo locks it, adds `[Deleted]` to its title and posts a reply saying that the resource is gone. An administrator can change this with [**Resource deletion thread action**](../reference/options.md).

## Steps

1. To connect a thread, open it in another browser tab and copy its address.
2. Open the resource, select the **•••** (**More options**) button above the description, then select **Change discussion thread**.
3. Paste the address into the box:
   - If the resource has no thread, the box is called **Discussion thread URL**.
   - If it has one, the box is under **Update discussion thread**. Replace the address that's there.
4. Select **Save**.

To disconnect the thread without choosing another, select **Disconnect existing discussion** in step 3 instead. XenForo doesn't start a new thread for the resource.

### If XenForo refuses the thread

- "The new resource discussion thread must be a standard discussion thread." means that it's one of the kinds listed above.
- "No thread ID could be found from that URL." means that the address isn't a thread's address on your board.

## Check that it worked

Select **Join the discussion** or the **Discussion** tab on the resource's page. The right thread opens. If you disconnected it, both are gone.

## Undo the change

Follow the same steps with the old thread's address. If the resource had no thread before, disconnect the one you connected.

## Related

- [Create discussion threads automatically](../running/create-discussion-threads-automatically.md): how administrators choose a forum for a category's threads
- [Discuss a resource in its thread](../using/discuss-a-resource.md)
- [Move threads](../../../moderating/threads/move-threads.md): keep the same thread, in another forum
