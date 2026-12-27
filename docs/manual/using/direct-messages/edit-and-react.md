---
title: Edit and react to direct messages
description: Edit your own messages or the message title and settings, and react to other people's messages.
type: how-to
covers:
  - feature:XF:dm-edit
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

In a [direct message](./index.md), a private conversation between members, you can correct your own messages and [react](../../concepts/content/reactions.md) to other people's. If you started it, you can also change its title and who can reply or invite. Editing and reacting each need a [permission](../../concepts/groups-and-permissions/permissions.md), **Edit own messages** and **React to messages**, which registered members have on a new board.

## Before you start

- The board can limit how long you have to edit a message. On a new board, it's five minutes after you sent it.
- Nobody can edit messages while the direct message is locked. If you started it, unlock it first.

## Steps

### Edit your message

1. Select **Edit** below your message. If **Edit** isn't there, the time has run out, the direct message is locked, or the board doesn't let you edit.
2. Change the text in the editor that opens in its place.
3. Select **Save**. To leave the message as it was, select **Cancel**.

XenForo doesn't tell the others about the edit or mark the message as edited. Anyone who was emailed your message may still have the original text.

### Change the title or settings

Only the member who started the direct message can do this, at any time.

1. Select **Edit** above the messages, beside **Star**.
2. Change what you need:
   - **Title**: what everyone sees in their inbox.
   - **Allow anyone in the direct message to invite others**: lets the other participants [add people](./invite-members.md).
   - **Lock direct message**: stops everyone, including you, from replying or editing messages. Clear it to open the direct message again.
3. Select **Save**.

### React to a message

1. Find **Like** below someone else's message.
2. Select **Like**, or point at it (touch and hold it on a touch screen) and select another reaction.

The others can see your reaction, and the author usually gets an [alert](../notifications/read-your-alerts.md). A reaction here doesn't change the author's reaction score.

## Check that it worked

After you edit a message, you see "Your changes have been saved." and the new text. A new title appears at the top of the page. A reaction appears in a line below the message.

## Undo the change

- **A message:** edit it again, if you still have time. Earlier versions aren't kept.
- **The title or settings:** change them back in the same way.
- **A reaction:** select the link, which now shows your reaction, once more to remove it.

## Related

- [React to content](../posting/react-to-content.md): change a reaction and see who else reacted
- [Read and reply to direct messages](./read-and-reply.md)
- [Direct message permissions](../../reference/permissions/direct-message.md): for administrators, the time limit for editing
