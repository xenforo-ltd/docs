---
title: Visible, moderated and deleted content
description: The states content can be in (visible, awaiting approval, deleted), who can see it in each one and how it moves between them.
type: explanation
covers:
  - concept:XF:content-states
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

Every [thread, post](./threads-and-posts.md), profile post and profile post comment is in one of three states: visible, awaiting approval, or deleted. The state decides who can see it. Moderators change states as part of their work, and administrators decide which new content has to wait for approval.

## The three states

| State | Who can see the content |
| --- | --- |
| Visible | Everyone who's allowed to view that part of the board |
| Awaiting approval (also called unapproved or moderated) | The member who posted it, and moderators with permission to view unapproved content |
| Deleted | Moderators with permission to view deleted content. The member who posted it can't see it |

"Deleted" here means soft deleted: hidden, but still stored, so a moderator can bring it back. Permanent deletion isn't a state, because nothing is left to have one. [Soft deletion and permanent deletion](./soft-and-permanent-deletion.md) compares the two.

A thread's state covers everything in it. If a thread is deleted or awaiting approval, its posts are hidden with it, whatever their own state. Deleting the first post deletes the whole thread.

Items in the XenForo Media Gallery and XenForo Resource Manager [add-ons](../board/add-ons.md) use the same three states. Direct messages don't have states. Member accounts have [a different set of states](../members/user-states.md).

## How content comes to wait for approval

New content is normally visible at once. It waits for approval in these cases:

- **The [forum](../forums/index.md) requires it.** You can [require approval](../../running/forums-and-content/nodes/require-approval-in-a-forum.md) for new threads, replies or both.
- **The member's [permissions](../groups-and-permissions/permissions.md) require it.** Everything posted by a member without the **Submit content without approval** permission waits.
- **A [spam check](../../running/spam-and-safety/spam/set-up-spam-checks.md) finds it suspicious.**
- **A moderator sends it back.** Moderators can unapprove visible content.

A member who can approve content in a place doesn't have to wait there because of the forum's setting or their own permissions.

Content that's waiting is listed in the [approval queue](../../moderating/approvals/index.md). Its author sees a notice on it, such as "This message is awaiting moderator approval, and is invisible to normal visitors." When a moderator approves it, it becomes visible, and XenForo then alerts the members who are watching the thread or forum.

## What changes when content is hidden

Content that's awaiting approval or deleted stops counting as part of the board:

- It's left out of search results, except for moderators who are allowed to see it.
- It's taken off its author's message count, if the forum counts messages.
- [Reactions](./reactions.md) to it no longer add to its author's reaction score.
- Alerts about it are removed.

The counts are corrected when the content becomes visible again. The removed alerts don't come back.

## Moving between states

Approving makes waiting content visible, and unapproving does the reverse. Deleting hides content from either state. Undeleting always makes content visible, even if it was waiting for approval before it was deleted, so check it before you bring it back.

## Related

- [Soft deletion and permanent deletion](./soft-and-permanent-deletion.md)
- [Approve or unapprove threads and posts](../../moderating/approvals/approve-threads-and-posts.md)
- [Undelete threads and posts](../../moderating/threads/undelete.md)
- [Content awaiting approval](../../using/posting/content-awaiting-approval.md): what a member sees
- [Forum moderator permissions](../../reference/permissions/forum-moderator.md)
