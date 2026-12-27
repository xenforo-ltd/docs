---
title: Feature or unfeature threads
description: Show a thread in the board's featured content, give it its own title, text and image, or take it out again.
type: how-to
covers:
  - mod-action:XF:feature-threads
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Featuring a [thread](../../concepts/content/threads-and-posts.md) adds it to the board's [featured content](../../using/finding-content/featured-content.md): a page that highlights the best or most important things on the board. An administrator can show featured content in other places too, such as the forum list. It's a task for a [moderator](../concepts/moderators.md) with the **Feature / unfeature threads** [permission](../../concepts/groups-and-permissions/permissions.md) in the thread's forum.

To keep a thread at the top of its own forum, [stick it](./stick-a-thread.md) instead.

## Before you start

- To feature or unfeature several threads at once, you also need the **Use inline moderation on threads / posts** permission.

## Steps

### Feature a thread

1. Open the thread.
2. Select the **•••** button above the posts, then select **Feature thread**.
3. To change how the thread looks in featured content, select **Customize** and fill in any of these. Whatever you leave blank comes from the thread.
   - **Feature title**, up to 150 characters, replaces the thread's title.
   - **Feature snippet**, up to 500 characters, replaces the text taken from the first post.
   - **Feature image** replaces the image taken from the first post, if it has one. Use one that's at least 640x640 pixels.
4. If guests can't see the thread, the form also has an **Always visible** checkbox. Leave it clear unless you want everyone to see the title, snippet and image, including people who aren't allowed to open the thread.
5. Select **Feature**.

### Feature several threads

1. In the forum's thread list, select the checkbox next to each thread. A bar opens at the bottom of the page. See [Use inline moderation](../basics/inline-moderation.md).
2. In the bar's menu, choose **Feature threads**, then select **Go**. The threads are featured with their own titles, text and images.

### Change how a featured thread looks

1. Open the thread, then select **•••** and **Manage feature**.
2. Select **Customize** if that part of the form is closed, then change the title, snippet or image. To go back to the thread's own image, select **Delete current image**.
3. To move the thread up or down in featured content, change **Featured date**. The latest date comes first.
4. Select **Save**.

## Check that it worked

Go to **What's new > Featured content**. The thread is at the top, unless you gave it an earlier date. The thread also has a **Featured** label under its title, and in most forums a **Featured** icon in the thread list.

## Undo the change

Unfeaturing doesn't affect the thread itself, but it deletes any title, snippet or image you gave the feature.

1. Open the thread, then select **•••** and **Manage feature**.
2. Select **Unfeature...**, then **Unfeature** to confirm.

For several threads, select them in the list, choose **Unfeature threads** in the bar's menu, then select **Go**.

## Related

- [Feature new threads automatically](../../running/forums-and-content/nodes/feature-new-threads-automatically.md): how administrators feature everything posted in a forum
- [Set up a widget](../../running/appearance/navigation-and-widgets/set-up-a-widget.md): how administrators show featured content elsewhere
