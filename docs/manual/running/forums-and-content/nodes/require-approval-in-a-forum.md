---
title: Require approval for posts in a forum
description: Make new threads or replies in a forum wait in the approval queue until a moderator approves them.
type: how-to
covers:
  - acp-task:XF:require-approval-in-a-forum
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

You can make new [threads](../../../concepts/content/threads-and-posts.md), replies or both wait in the [approval queue](../../../moderating/approvals/approval-queue.md) until a [moderator](../../../moderating/concepts/moderators.md) approves them. Until then, other members can't see them. This suits a forum where everything posted should be checked first, such as event listings that members send in. You need to be an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

The setting applies to nearly everyone who posts in the [forum](../../../concepts/forums/index.md). Only members with the **Approve / unapprove threads / posts** [permission](../../../concepts/groups-and-permissions/permissions.md) there, who are normally its moderators, skip the wait.

To check everything certain members post, across the whole board, put them in a [user group](../../../concepts/groups-and-permissions/user-groups.md) and [set its permission](../../members/groups-and-permissions/set-user-group-permissions.md) **Submit content without approval** to **Never**. **No** isn't enough, because their other groups can still give them a **Yes**. For new members, see [Check only new members' posts](#check-only-new-members-posts).

## Before you start

Make sure someone can approve what's posted. Moderators need permission to approve content in this forum, and should check the approval queue often, or posts stay hidden.

## Steps

1. In the admin control panel, go to **Forums > Nodes**, then select the forum.
2. Select **Advanced options** to open that part of the form.
3. Select one or both of these:
   - **Moderate new threads posted in this forum** holds each new thread. Without the second setting, replies to approved threads appear at once.
   - **Moderate replies posted in this forum** holds each reply.
4. Select **Save**.

The setting doesn't affect threads and posts that are already there, including later edits to them, or the forums inside this one.

## Check that it worked

Log in to the board as a member who isn't a moderator, and start a thread in the forum. The thread shows the message "Awaiting approval before being displayed publicly." A held reply shows "This message is awaiting moderator approval, and is invisible to normal visitors."

Then log in as a moderator and select **Approval queue** at the top of the page. The thread is listed there. See [Work through the approval queue](../../../moderating/approvals/approval-queue.md).

## Undo the change

Clear the settings and select **Save**. New threads and replies then appear at once. Anything already waiting still needs to be approved or deleted.

## Check only new members' posts

The forum's settings can't tell new members from others. Instead, hold posts across the whole board, and let a [promotion](../../../concepts/groups-and-permissions/user-group-promotions.md) exempt members once they've had a few approved. [Promote members automatically](../../members/groups-and-permissions/promote-members-automatically.md) has the steps for each part. Do them in this order, so that existing members aren't held as well:

1. Create a "Trusted" user group with **Submit content without approval** set to **Yes**.
2. Create a promotion that adds members to it when they've posted, for example, 5 messages.
3. Run **Rebuild user group promotions**. It adds the existing members who already have enough messages.
4. Set **Submit content without approval** to **No** for the **Registered** group. Don't use **Never**, which would overrule the "Trusted" group.

Existing members with fewer messages are held too, until they have enough.

## Related

- [Visible, moderated and deleted content](../../../concepts/content/content-states.md): who can see content that's awaiting approval
- [Choose moderator email notifications](../../../moderating/basics/moderator-email-notifications.md)
- [Content awaiting approval](../../../using/posting/content-awaiting-approval.md): what members see
- [Set up spam checks](../../spam-and-safety/spam/set-up-spam-checks.md): hold only posts that look like spam
