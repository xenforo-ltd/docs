---
title: Work through the approval queue
description: Approve, delete, reject or spam clean each held item, or leave it waiting, then process your choices together.
type: how-to
covers:
  - mod-action:XF:approval-queue
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

The approval queue lists the content, new members and username changes that are waiting for a [moderator](../concepts/moderators.md) to accept them. As a moderator, you choose what to do with each one, then apply all your choices together. Check the queue often, because everything in it stays hidden or on hold until someone decides.

## Before you start

You need to be a moderator. The queue shows only the items you have permission to decide on. [Approvals](./index.md) lists the [permissions](../../concepts/groups-and-permissions/permissions.md), and explains why things are held.

## Steps

1. On the board, select **Approval queue** in the [staff bar](../basics/staff-bar.md), the strip across the top of the page. The number beside it is how many items are waiting for you. If the link isn't there, nothing is waiting, though you can still open the queue: select **Moderator** in the bar, then **Approval queue**.

   You see up to 50 items, oldest first. To see one kind of item only, [filter the queue](./filter-the-approval-queue.md).

2. Read each item. For content, a line above the message says where it was posted, with a link. If a [spam check](../../running/spam-and-safety/spam/set-up-spam-checks.md) held the item, another line says what it found. If a long item is cut off, select **Click to expand...**.

3. Choose an action beside each item:

   | Action | What it does |
   | --- | --- |
   | **Do nothing** | Leaves the item in the queue. This is selected to begin with. |
   | **Approve** | Shows the content to everyone who can view that part of the board, or accepts the member or username. |
   | **Delete** | Hides the content from members. It's a [soft deletion](../../concepts/content/soft-and-permanent-deletion.md), so it can be brought back. Content only. |
   | **Reject with reason** | Turns down a [new member](./approve-new-members.md) or a [username change](./approve-username-changes.md). |
   | **Spam clean** | Runs the [spam cleaner](../members/clean-up-a-spammer.md) on the member. It appears only if you have the **Use the spam cleaner** permission and the member is recent and not very active. |

   :::danger
   **Spam clean** affects everything the member has posted, not only this item, and doesn't show you a form to check first. With XenForo's default settings, it [bans](../members/ban-a-member.md) the member, hides their threads and messages, and permanently deletes every [direct message](../../using/direct-messages/index.md) they started, for everyone in it. The direct messages can't be brought back.
   :::

4. Select **Save** at the bottom of the page. XenForo applies all your choices, then opens the queue again. If there were more than 50 items, ones further down the list now appear.

XenForo doesn't tell authors that you approved or deleted their content. When you approve it, members who are [watching](../../using/notifications/index.md) the thread or [forum](../../concepts/forums/index.md) are notified.

## Check that it worked

The items you dealt with are gone from the queue. When nothing is left, it says "There is no content currently awaiting approval."

## Undo the change

- **Approved content:** [unapprove it](./approve-threads-and-posts.md) to hide it again.
- **Deleted content:** [undelete it](../threads/undelete.md). This makes it visible, not held.
- **Spam clean:** an administrator can [undo most of it](../../running/spam-and-safety/spam/undo-a-spam-cleaner-action.md), but not the deleted direct messages.
- **New members and username changes:** see the page for each.

## Related

- [Approve or reject new members](./approve-new-members.md)
- [Approve or reject username changes](./approve-username-changes.md)
- [Configure the spam cleaner](../../running/spam-and-safety/spam/configure-the-spam-cleaner.md): for administrators, choose what **Spam clean** does
- [Choose moderator email notifications](../basics/moderator-email-notifications.md)
