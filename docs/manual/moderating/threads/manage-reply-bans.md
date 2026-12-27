---
title: Review and remove thread reply bans
description: See who is banned from replying to a thread, or every reply ban on the board, and lift a ban early.
type: how-to
covers:
  - mod-action:XF:manage-reply-bans
  - acp-task:XF:manage-thread-reply-bans
  - acp-navigation:XF:threadReplyBans
  - route:XF:admin:threads/reply-bans
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 17
---

A [reply ban](./reply-ban-a-member.md) stops one member replying to one [thread](../../concepts/content/threads-and-posts.md). You can see who is banned, why and until when, and lift a ban before it ends. [Moderators](../concepts/moderators.md) with the **Ban users from replying to a thread** [permission](../../concepts/groups-and-permissions/permissions.md) do this in the thread itself. Administrators with the **Manage threads and posts** [admin permission](../../concepts/groups-and-permissions/administrators.md) can also see the reply bans from every thread in one list.

## Before you start

- To work in a thread, it must be [unlocked](./lock-a-thread.md). The list for the whole board works for locked threads too.

## Steps

Both lists show the member, the reason and the end date. The end date is **Permanent** for a ban that doesn't end by itself. Expired bans no longer have any effect, and XenForo clears them from the lists every hour.

### In one thread

1. Open the thread, select **•••** above the posts, then select **Manage reply bans**. If you see only an empty form, nobody is banned from the thread.
2. In the **Delete** column, select the checkbox for each ban you want to lift.
3. Leave **Username** empty, unless you also want to add a ban.
4. Select **Save**.

### Across the whole board

1. In the [admin control panel](../../running/system/admin-control-panel/index.md), go to **Forums > Thread reply bans**. The newest bans come first.
2. To see one member's bans, enter their exact username in the box above the list, then select **Filter**. If no member has that name, the list still shows everyone.
3. Select the delete icon at the end of the ban's row, then select **Delete** to confirm.

## Check that it worked

The ban is gone from the list, and the member can reply to the thread again. XenForo doesn't tell them. If they were sent an alert about the ban, it's removed.

## Undo the change

[Ban the member from replying](./reply-ban-a-member.md) again. Make a note of the reason and end date before you lift a ban, because the ban disappears from the list.

## Related

- [View a thread's moderator actions](./moderator-log.md): see which moderator added or removed a reply ban
- [Edit or lift a ban](../members/lift-a-ban.md): for a ban from the whole board
