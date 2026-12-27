---
title: Invite members to a direct message
description: Add more participants to an existing direct message.
type: how-to
covers:
  - feature:XF:dm-invite
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

You can bring more people into a [direct message](./index.md), a private conversation between members, after it has started. The member who started it can always do this, up to the board's limit. The other participants can do it only if that member allowed it, or if they have the **Always invite participants to direct messages** permission, as administrators do on a new board.

## Before you start

- You need the **Start direct messages** [permission](../../concepts/groups-and-permissions/permissions.md), which registered members have on a new board.
- The board limits how many people can be in one direct message. On a new board, most members can invite until there are five people besides the one who started it. People who have left still count.

## Steps

1. Open the direct message and find **Direct message participants**, beside the messages. On a narrow screen, it's below them.

2. Select **Invite more** at the bottom of the list. If it isn't there, either the limit has been reached or only the member who started the direct message can invite people. Ask them to invite the person, or to select **Allow anyone in the direct message to invite others** in [its settings](./edit-and-react.md).

3. In **Invite members**, start typing a username and select it from the list. Repeat for each person. If there's a limit, the text below the field says how many more you can invite.

   :::danger
   Everyone you invite can read the whole direct message, from the first message on, and you can't remove them. If the earlier messages aren't for them, [send a new direct message](./send-a-direct-message.md) instead.
   :::

4. Select **Invite**.

If you see "You may not send a direct message to the following recipients:", nobody has been invited yet. Remove the names it lists, whose [privacy settings](../settings/control-your-privacy.md) or permissions don't allow it, and try again.

## Check that it worked

The new names are under **Direct message participants**, and the direct message is in the inboxes of those who aren't ignoring you. They're notified by email or push notification, if they've chosen to be. XenForo doesn't tell the other participants, so you may want to mention it in a reply.

## Undo the change

You can't take an invitation back. The person can [leave](./leave-a-direct-message.md), or you can start a new direct message without them.

## Related

- [Send a direct message](./send-a-direct-message.md)
- [Read and reply to direct messages](./read-and-reply.md)
- [Direct message permissions](../../reference/permissions/direct-message.md): for administrators, the limit on participants
