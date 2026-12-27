---
title: Content awaiting approval
description: Know what happens when a post or thread is held for a moderator before others see it.
type: explanation
covers:
  - feature:XF:pending-approval
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 16
---

On some boards, what you post in a [forum](../../concepts/forums/index.md) or on a [profile](../profiles/post-on-profiles.md) is held until a [moderator](../../moderating/concepts/moderators.md) has checked it. Until then, only you and the moderators can see it. This can happen to new [threads, replies](../../concepts/content/threads-and-posts.md), profile posts and profile post comments. It doesn't mean you've done anything wrong.

## How to tell that your content is held

- **A thread** shows "Awaiting approval before being displayed publicly." above and below its posts.
- **A reply, profile post or comment** shows "This message is awaiting moderator approval, and is invisible to normal visitors."
- **If you posted as a guest**, you can't see your content while it waits. The page says "Your content has been submitted and will be displayed pending approval by a moderator."

Don't post it again. A second copy would usually be held too.

## Why content is held

- **The forum checks everything.** An administrator can hold all new threads, all replies, or both, in one forum.
- **Everything you post needs approval.** Some boards do this for new members, using a [permission](../../concepts/groups-and-permissions/permissions.md).
- **A [spam check](../../running/spam-and-safety/spam/set-up-spam-checks.md) was triggered.** XenForo can check the first few messages of a new member, looking for signs of spam such as certain words. Editing a message can trigger the check too.
- **A moderator hid it.** Moderators can send content that was already visible back for approval.

XenForo doesn't tell you which of these it was.

## What happens next

If a moderator approves your content, it appears for everyone, with the date you first posted it. Members who are [watching the thread](../notifications/watch-a-thread.md) or [forum](../notifications/watch-a-forum.md) get their alerts at that point. If a moderator rejects it, it's deleted and you can no longer see it.

You don't get an [alert](../notifications/read-your-alerts.md) either way, so open the thread again to check. How long it takes depends on the board's moderators. If you've waited longer than you expected, [contact the board](../getting-around/contact-the-board.md).

## When content is refused instead

A spam check can also refuse a message outright: "Your content can not be submitted. This is likely because your content is spam-like or contains inappropriate elements." Nothing is saved for a moderator to approve, so change the message and try again. Suspicious direct messages are always refused, never held.

An account awaiting approval is different from content awaiting approval. If a notice says "Your account is currently awaiting approval by an administrator.", see [You can't post or reply](./cant-post-or-reply.md).

## Related

- [Visible, moderated and deleted content](../../concepts/content/content-states.md): who can see content in each state
- [Require approval for posts in a forum](../../running/forums-and-content/nodes/require-approval-in-a-forum.md): for administrators
- [Work through the approval queue](../../moderating/approvals/approval-queue.md): for moderators
