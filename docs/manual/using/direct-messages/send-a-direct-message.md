---
title: Send a direct message
description: Start a direct message to one or more members, with options for inviting others and locking replies.
type: how-to
covers:
  - feature:XF:dm-start
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A [direct message](./index.md) is a private conversation with one or more members that you choose. Send one when what you have to say isn't for everyone who reads the forums. You need the **Start direct messages** [permission](../../concepts/groups-and-permissions/permissions.md), which registered members have on a new board.

## Before you start

- You need to be logged in.
- The board limits how many people you can include. On a new board, it's five besides you for most members.
- Members [choose who can send them direct messages](../settings/control-your-privacy.md), so you may not be able to write to everyone.

## Steps

1. Select the envelope icon at the top of the page, then **Send direct message**. To write to one member, you can instead point at their name (or tap it on a touch screen) and select **Send direct message** on the card that appears. The button is on their [profile](../profiles/view-a-profile.md) too.
2. In **Recipients**, start typing a username and select it from the list. Repeat for each person. If the field is called **Recipient**, you can write to only one.
3. Enter a title. Everyone in the conversation sees it.
4. Write your message. [The message editor](../editor/index.md) covers formatting and links. If there's an **Attach files** button, you can [add files](../editor/attach-files.md).
5. Choose the options you want. Both are off unless you select them, and you can [change them later](./edit-and-react.md):
   - **Allow anyone in the direct message to invite others**: the other participants can add people, who then see the whole conversation. Without it, only you can, apart from members with the **Always invite participants to direct messages** permission, such as administrators on a new board.
   - **Lock direct message (no responses will be allowed)**: nobody can reply, including you. Use it for an announcement.
6. Select **Send direct message**.

If you go to another page before sending, the board can [keep your message as a draft](../posting/save-drafts.md).

## Check that it worked

The direct message opens, with your message at the top and everyone you included under **Direct message participants**. XenForo doesn't show you whether they've read it.

If it isn't sent, the board says why:

| Message | What to do |
| --- | --- |
| "The following recipients could not be found:" | Check the spelling of the names it lists. |
| "You may not send a direct message to the following recipients:" | Remove the names it lists. Their privacy settings, or the board, don't let you write to them. |
| "You must wait at least 60 seconds before performing this action.", or another number of seconds | Wait, then send it again. On a new board, most members have to leave three minutes between new direct messages. |

## Undo the change

You can't take a direct message back or remove a person from it. You can [edit what you wrote](./edit-and-react.md) for a limited time, but it may already have been emailed to the recipients.

## Related

- [Read and reply to direct messages](./read-and-reply.md)
- [Invite members to a direct message](./invite-members.md): add someone you forgot
- [Control your privacy](../settings/control-your-privacy.md): choose who can write to you
