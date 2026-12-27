---
title: Use inline moderation
description: Select several items in a list, choose an action and apply it to all of them at once.
type: how-to
covers:
  - mod-action:XF:inline-moderation
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Inline moderation lets you select several items on the board and do the same thing to all of them, such as moving ten [threads](../../concepts/content/threads-and-posts.md) to another [forum](../../concepts/forums/index.md) or deleting a run of off-topic posts. It works on threads, posts and [profile posts](../../using/profiles/post-on-profiles.md), the messages on members' profiles. It's for [moderators](../concepts/moderators.md).

## Before you start

You need two kinds of [permission](../../concepts/groups-and-permissions/permissions.md):

- **Use inline moderation on threads / posts** in that forum, or **Can use inline moderation on profile posts**. These give you the checkboxes.
- The permission for the action itself, such as **Delete any thread**.

## Steps

1. Select the checkbox on each item you want. If you point to one, it says **Select for moderation**. Look for it:
   - **For threads:** beside the title in a forum's list of threads. In an open thread, it's in the **•••** (**More options**) menu above the posts.
   - **For posts and profile posts:** in the row of links below the message. For a deleted one, select **Show...** first.
   - **In search results:** select **Enable moderation** above the results, then the type of content.

2. A bar opens at the bottom of the page and shows how many items you've selected. To add everything on the page, select **Select all**.

3. Carry on to other pages if you need to. Your selection is kept, even in another forum. If you close the bar, bring it back with the checkmark button above the list, which also shows the number.

   :::danger
   Merging and permanent deletion can't be undone. Changing a [thread's type](../../concepts/forums/thread-types.md) can delete its poll, votes or solution for good. The action applies to every item you selected, including those on other pages, so check how many there are first.
   :::

4. In the bar, open **Choose action...** and choose what to do. Then select **Go**. An action whose name ends in "..." opens a form first. The others, such as **Lock threads**, happen at once.

5. If a form opens, fill it in and confirm.

## What you can do

| Selected items | Actions |
| --- | --- |
| Threads | [Delete](../threads/delete-threads.md), [undelete](../threads/undelete.md), [approve or unapprove](../approvals/approve-threads-and-posts.md), [stick or unstick](../threads/stick-a-thread.md), [lock or unlock](../threads/lock-a-thread.md), [feature or unfeature](../threads/feature-a-thread.md), [move](../threads/move-threads.md), [merge](../threads/merge-threads.md), [apply a prefix](../threads/apply-a-prefix.md) (a [label on the thread](../../concepts/content/thread-prefixes.md)), [change the type](../threads/change-thread-type.md) |
| Posts | [Delete](../posts/delete-posts.md), [undelete](../threads/undelete.md), [approve or unapprove](../approvals/approve-threads-and-posts.md), [move](../posts/move-posts.md), [copy](../posts/copy-posts.md), [merge](../posts/merge-posts.md) |
| Profile posts | [Delete, undelete, approve or unapprove](../profile-posts-and-messages/moderate-several-profile-posts.md) |

The list offers only the actions you're allowed to use on every selected item. If one is missing, a single item may be the reason, such as a thread from a forum you don't moderate. The merge actions need at least two items.

If you see "You have exceeded the maximum number of selectable items.", deal with the ones you have, then select more.

## Check that it worked

The page reloads with the change made, and nothing is selected any more.

## Undo the change

To clear a selection without doing anything, choose **Deselect all**, then select **Go**. This includes items on other pages.

Most actions have an opposite: select the same items again and choose, for example, **Unlock threads**. Threads you moved have to be moved back. The page for each action says what can be reversed.

## Related

- [Notify members about moderation actions](./notify-members.md): tell the authors what you did
- [Moderate several gallery items at once](../../official-add-ons/media-gallery/moderating/moderate-several-items.md): for the Media Gallery add-on
- [Moderate several resources at once](../../official-add-ons/resource-manager/moderating/moderate-several-resources.md): for the Resource Manager add-on
