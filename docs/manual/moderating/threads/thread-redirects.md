---
title: Leave a thread redirect
description: Leave a link in a thread's old place when you move or merge it, for good or for a set time.
type: how-to
covers:
  - mod-action:XF:thread-redirects
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 13
---

A redirect is an entry in a [forum](../../concepts/forums/index.md)'s thread list that opens a [thread](../../concepts/content/threads-and-posts.md) somewhere else. [Moderators](../concepts/moderators.md) can leave one when they move or merge threads, so that members who look in the old place find the thread. It has the thread's title and a **Redirect** icon. You need the **Manage (move, merge, etc.) any thread** [permission](../../concepts/groups-and-permissions/permissions.md) in the forum each thread is in.

## Before you start

- You can leave a redirect only while you move or merge, not afterwards.
- A thread that's deleted or awaiting approval doesn't leave one when you move it.
- Decide whether to leave one:
  - **After a move**, links to the thread keep working without a redirect. Leave one to help members who look for the thread in the old forum. One that expires after a few days is usually enough.
  - **After a merge**, links to the threads you merged stop working unless you leave redirects. Leave permanent ones if other sites or posts link to those threads.
  - **When you move a thread to a private forum**, don't leave one. Members who can't view the private forum would still see the thread's title in the old one, and get an error when they select it.

## Steps

1. Start to [move](./move-threads.md) or [merge](./merge-threads.md) the threads.

2. Under **Redirection notice**, choose one:

   - **Do not leave a redirect**, the default.
   - **Leave a permanent redirect**.
   - **Leave a redirect that expires after:**, then enter a number and choose **Hours**, **Days**, **Weeks** or **Months**. It's one day unless you change it. Entering 0 makes the redirect permanent.

3. Finish the move or merge.

## Check that it worked

Open the old forum. The thread's title is still in the list, with the **Redirect** icon, and selecting it opens the thread in its new place. When a redirect expires, XenForo removes it within about an hour.

## Undo the change

To remove a redirect, delete it like a thread:

1. In the old forum's thread list, select the checkbox on the redirect. Make sure no real threads are selected.
2. In the bar at the bottom of the page, choose **Delete threads...** and select **Go**.
3. Leave **Notify thread starter of this action.** clear. Otherwise the member is told that their thread was deleted.
4. Select **Delete**. If you see **Deletion type**, either choice removes the redirect from members' view.

The thread it led to isn't affected. [Delete threads](./delete-threads.md) lists the permissions you need.

XenForo removes a redirect itself when the thread is moved back to that forum, or when the thread is deleted or unapproved. It doesn't come back if you restore the thread.

## Related

- [Thread types](../../concepts/forums/thread-types.md): redirects and the other types
