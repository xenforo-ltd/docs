---
title: Approve or unapprove threads and posts
description: Make held content public, or send visible content back to the unapproved state.
type: how-to
covers:
  - mod-action:XF:approve-unapprove-threads-posts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Approving a held [thread or post](../../concepts/content/threads-and-posts.md) shows it to everyone who can view the [forum](../../concepts/forums/index.md). Unapproving does the opposite: it hides something that's already visible and puts it in the [approval queue](./index.md), for example while [moderators](../concepts/moderators.md) discuss it. If you moderate the forum, you can do both from the forum or the thread, without opening the queue.

## Before you start

You need these [permissions](../../concepts/groups-and-permissions/permissions.md) in the forum, which are normally given to its moderators:

- **Approve / unapprove threads / posts**
- **View unapproved threads / posts**, to see content that's held
- **Use inline moderation on threads / posts**, to use the [inline moderation](../basics/inline-moderation.md) checkboxes that select threads and posts

## Steps

### Approve one thread

1. Open the thread. "Awaiting approval before being displayed publicly." appears above and below the posts.
2. Select **Approve**, above the first post.
3. Select **Save** to confirm.

Replies that are held separately stay held. Approve them as posts.

### Approve or unapprove threads from a list

1. In the forum's thread list, select the checkbox in each thread's row. Its label, **Select for moderation**, appears when you point to it. A bar opens at the bottom of the window, with the number of threads you've selected.
2. In the bar, open **Choose action...** and choose **Approve threads** or **Unapprove threads**.
3. Select **Go**. The change happens straight away.

If you already have the thread open, you can select it there instead: open the **•••** menu above the first post and select **Select for moderation**.

### Approve or unapprove posts

1. In the thread, select the checkbox below each post, near **Report**. The same bar opens.
2. In the bar, open **Choose action...** and choose **Approve posts** or **Unapprove posts**.
3. Select **Go**.

The first post stands for the whole thread, so unapproving it hides the thread and every reply. To approve a held thread, use the steps for threads above, not the checkbox on its first post.

## Check that it worked

Approved content no longer has a notice saying that it's awaiting approval, and members who are [watching](../../using/notifications/index.md) the thread or forum are notified. Unapproved content has the notice, and it's in the approval queue.

XenForo doesn't tell the author in either case. They can still see their own unapproved content, with the notice on it.

## Undo the change

Use the opposite action. Two things don't come back when you approve something you had unapproved: [alerts](../../using/notifications/read-your-alerts.md) that members already had about it, and any [redirects](../threads/thread-redirects.md) left behind when the thread was moved.

## Related

- [Work through the approval queue](./approval-queue.md)
- [Use inline moderation](../basics/inline-moderation.md): more about the checkboxes and the bar
- [Visible, moderated and deleted content](../../concepts/content/content-states.md): what else changes when content is hidden
- [Batch update threads](../../running/forums-and-content/threads/batch-update-threads.md): for administrators, approve or unapprove a large number of threads
