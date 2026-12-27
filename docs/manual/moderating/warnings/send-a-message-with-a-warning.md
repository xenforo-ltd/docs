---
title: Send a message with a warning
description: Start a direct message to the warned member, optionally locked or open to invites.
type: how-to
covers:
  - mod-action:XF:warning-direct-message
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

XenForo doesn't tell a member that they've been [warned](./index.md). When you give a warning as a [moderator](../concepts/moderators.md), you can send them a [direct message](../../using/direct-messages/index.md), a private conversation on the board, to say what they did wrong. You write it in the warning form. Anyone who can give the warning can send the message, even if the member doesn't accept direct messages from them.

## Steps

1. Start the warning, [for content](./warn-for-content.md) or [from the member's profile](./warn-a-member.md), and choose the **Warning type**. If the type has a message prepared, the form selects **Send a direct message to _name_** and fills in the message. The four types on a new board do this.
2. If the option isn't selected and you want to send a message, select it.
3. Check the **Title** and **Message**, and change what you need. Both must be filled in. You can use [BB code](../../concepts/content/bb-code.md), such as `[b]` for bold, in the message. If you choose another warning type now, it replaces what you've written.
4. Choose who can take part:
   - **Allow _name_ to invite others to this direct message** lets the member add other people. Leave it clear to keep the matter between you.
   - **Lock direct message (no responses will be allowed)** stops replies. Leave it clear if the member should be able to answer you.
5. Finish the form and select **Warn**. XenForo sends the message from your account.

If the warning's points ban the member, they can't read the message until the ban ends.

## Check that it worked

The message is in your own [direct messages](../../using/direct-messages/index.md), with the member as a participant. The member's replies arrive there too.

## Undo the change

You can't take the message back, and deleting the warning doesn't remove it. You can still lock or unlock it, or change who can invite others: see [Edit and react to direct messages](../../using/direct-messages/edit-and-react.md).

## Related

- [Create a warning type](../../running/spam-and-safety/bans-and-warnings/create-a-warning-type.md): how administrators prepare the message
- [Delete or annotate warned content](./delete-or-annotate-warned-content.md): tell everyone, not only the member
