---
title: Ban a member from replying to a thread
description: Stop one member replying to one thread, for a set time or permanently, and tell them why if you want to.
type: how-to
covers:
  - mod-action:XF:reply-ban-member
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 16
---

A reply ban stops one member replying to one [thread](../../concepts/content/threads-and-posts.md). Use it when someone is derailing a discussion but doesn't need to be [banned from the board](../members/ban-a-member.md). They can still read the thread, and use the rest of the board as before. It's a task for [moderators](../concepts/moderators.md) with the **Ban users from replying to a thread** [permission](../../concepts/groups-and-permissions/permissions.md).

## Before you start

- The thread must be [unlocked](./lock-a-thread.md). You can't manage reply bans in a locked thread.
- You can't ban a member who is shown publicly as staff (their account has **Display user as staff** selected, as moderators' accounts normally do). XenForo answers "Staff members cannot be banned from replying."

## Steps

1. Open the thread, select **•••** above the posts, then select **Manage reply bans**. If the thread already has reply bans, they're listed first, and the form is under **New reply ban**.
2. In **Username**, enter the member's name.
3. Under **Ban length**, leave **Temporary** selected and set how long the ban lasts, or select **Permanent**. The form starts at 7 days.
4. In **Reason**, you can say why, in up to 100 characters. Other moderators see it in the list of reply bans.
5. To tell the member, select **Notify user of this action.** They get an [alert](../../using/notifications/read-your-alerts.md) with the reason and, for a temporary ban, the date it ends. The alert doesn't say who banned them. No alert is sent if the thread is deleted or awaiting approval.
6. Select **Save**.

If you don't notify them, the member finds out when they open the thread: the reply box is gone, and below the posts it says "You have insufficient privileges to reply here."

A reply ban doesn't affect what the member has already posted. They can still edit or delete their own posts in the thread if they normally could, and react to other people's.

## Check that it worked

Open **Manage reply bans** again. The member is in the list, with the reason and the end date.

## Undo the change

A temporary ban ends by itself. To end one early, or to lift a permanent one, [remove the reply ban](./manage-reply-bans.md). To change the length or reason, fill in the form again with the same username. The new ban replaces the old one.

## Related

- [Review and remove thread reply bans](./manage-reply-bans.md)
- [Lock or unlock a thread](./lock-a-thread.md): stop everyone replying
- [Warn a member for content](../warnings/warn-for-content.md)
- [You can't post or reply](../../using/posting/cant-post-or-reply.md): what the member sees, and other reasons for it
