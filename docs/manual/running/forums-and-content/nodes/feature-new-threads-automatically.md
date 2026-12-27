---
title: Feature new threads automatically
description: Make every new thread in a forum appear in your board's featured content, without a moderator choosing it.
type: how-to
covers:
  - acp-task:XF:automatically-feature-threads
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 13
---

Featured content is a selection of [threads](../../../concepts/content/threads-and-posts.md) and other items that your board shows off on its own page, **What's new > Featured content**. Moderators normally [choose what to feature](../../../moderating/threads/feature-a-thread.md) one thread at a time. For a [forum](../../../concepts/forums/index.md) where every thread belongs there, such as news, you can have XenForo feature each new one. You need to be an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

Every new thread is featured, whoever posts it. If members can start threads in the forum, theirs are featured too.

## Steps

1. In the admin control panel, go to **Forums > Nodes**, then select the forum.
2. Select **Advanced options** to open that part of the form.
3. Select **Automatically feature threads**.
4. Select **Save**.

The setting affects threads in these ways:

- Threads that were already in the forum aren't featured. To feature them, [batch update the threads](../threads/batch-update-threads.md).
- A thread that needs approval appears in featured content once it's approved.
- A thread moved into the forum is featured. If a thread that was featured automatically is moved to a forum without this setting, it stops being featured.
- Forums inside this one aren't affected. Each has its own setting.

## Check that it worked

Start a thread in the forum, then go to **What's new > Featured content** on the board. The thread is at the top of the page. In the forum's thread list, it has a **Featured** icon.

## Undo the change

Clear **Automatically feature threads** and select **Save**. Threads that are already featured stay in featured content until a moderator [removes them](../../../moderating/threads/feature-a-thread.md).

## Related

- [Browse featured content](../../../using/finding-content/featured-content.md): what members see
- [Set up a widget](../../appearance/navigation-and-widgets/set-up-a-widget.md): show featured content in other places too, with the **Featured content** definition
- [Article forums](../../../concepts/forums/article-forums.md): a forum type that suits news and blogs
