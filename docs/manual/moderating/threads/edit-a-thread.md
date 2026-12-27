---
title: Edit a member's thread
description: Correct the title, prefix or custom fields of someone else's thread, and control voting on a question or suggestion.
type: how-to
covers:
  - mod-action:XF:edit-thread
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Editing a [thread](../../concepts/content/threads-and-posts.md) changes the details that belong to the whole thread, such as its title, rather than what anyone wrote in it. Do it when a title is misleading or a thread has the wrong prefix. It's a task for a [moderator](../concepts/moderators.md) with the **Manage (move, merge, etc.) any thread** [permission](../../concepts/groups-and-permissions/permissions.md) in that forum.

XenForo doesn't tell the member that you changed their thread. If they should know, reply in the thread or [message them](../../using/direct-messages/send-a-direct-message.md).

## Steps

1. Open the thread.

2. Select the **•••** button above the posts, then select **Edit thread**. On a wide screen, you can also select **Edit** next to the thread in most forums' thread lists, if you can use [inline moderation](../basics/inline-moderation.md).

3. Change what you need. Some of these appear only in certain forums or threads, or need another permission:

   | Field | What it does |
   | --- | --- |
   | **Title** | The thread's title. If the forum offers [prefixes](../../concepts/content/thread-prefixes.md), a menu next to it sets the prefix. |
   | **Allow question actions** | On a [question](../../concepts/forums/question-forums.md): **No** hides the voting and solution controls. **Paused** keeps the votes and solution in view but stops any changes. |
   | **Allow suggestion voting** | On a [suggestion](../../concepts/forums/suggestion-forums.md): **No** hides the voting controls. **Paused** keeps the votes in view but accepts no more. |
   | [Custom thread fields](../../concepts/content/custom-fields.md) | Extra details the forum asks for, under names your administrator chose. |
   | **Unlocked** | Clear it to [lock the thread](./lock-a-thread.md). |
   | **Sticky** | Select it to [stick the thread](./stick-a-thread.md) to the top of its forum. |
   | **Allow search engine indexing** | See [Control indexing of a thread](./search-engine-indexing.md). |

   There's no prefix menu if the thread has a prefix that only other [user groups](../../concepts/groups-and-permissions/user-groups.md) can use. If the forum has stopped offering the thread's prefix, saving the form removes it.

4. Select **Save**.

You can also change the title, prefix and custom fields while you [edit the first post](../posts/edit-a-post.md), which needs the **Edit any post** permission as well.

## Check that it worked

Open the thread. The new title and prefix are at the top.

## Undo the change

Edit the thread again. If you don't remember the old title or prefix, look at the [thread's moderator actions](./moderator-log.md), which record both. They don't record the old answers to custom thread fields.

## Related

- [Edit or remove tags on any thread](./edit-thread-tags.md)
- [Change a thread's type](./change-thread-type.md)
- [Change the prefix on several threads](./apply-a-prefix.md)
- [Move threads](./move-threads.md)
