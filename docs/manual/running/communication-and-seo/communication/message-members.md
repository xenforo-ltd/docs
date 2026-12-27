---
title: Send a direct message to members
description: Start a direct message from one account to every user who matches criteria.
type: how-to
covers:
  - acp-task:XF:message-users
  - acp-navigation:XF:messageUsers
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

You can send the same [direct message](../../../using/direct-messages/index.md), a private conversation on the board, to every member who matches criteria you choose. Each member gets a separate conversation with the sender, so they don't see each other's replies. Use it for something longer than an [alert](./send-an-alert.md), or when you want answers. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Decide which account the message comes from. It can be yours or any other member's, but it must already exist. The sender can't also be one of the recipients.
- Expect emails to go out as well. Each member who chose to be emailed about new direct messages gets one, unless their account isn't valid, they're banned or they're ignoring the sender.

## Steps

1. In the admin control panel, go to **Communication > Contact users > Message users**.

2. In **From user**, enter the sender's username.

3. Enter a **Direct message title** and a **Direct message body**. You can format the body with [BB code](../../../concepts/content/bb-code.md). XenForo replaces `{name}` with the member's username, `{email}` with their address and `{id}` with their ID number. You can also use `{phrase:phrase_title}`, which becomes that phrase in each recipient's language, if the phrase's title has no dot in it.

4. If you don't want replies, select **Lock direct message (no responses will be allowed)**. Leave **Allow anyone in the direct message to invite others** clear, unless members should be able to bring other people into the conversation.

5. In **Future message handling**, choose what happens in the sender's own list of direct messages. The sender gets one conversation for each member, which can fill up that list:
   - **Do not leave direct message** keeps them all in the list.
   - **Leave direct message and accept future responses** hides each one until that member replies.
   - **Leave direct message and ignore future responses** hides them all, even when members reply.

6. Under **User criteria**, choose who gets the message. A member must match every field you fill in. The form starts with every account, including banned and disabled ones, so under **User state** you may want to leave only **Valid** selected (see [User states](../../../concepts/members/user-states.md)), and under **Banned state** only **Not banned**.

7. Select **Proceed...**. Nothing is sent yet.

8. Check **Number of users matching criteria**. Select **View full list** to see who they are.

9. Select **Preview** to see the message as it will look, with your own details in place of the member's.

   :::danger
   The next step sends the message to every matching member, including those who don't accept direct messages from other members. You can't take it back.
   :::

10. Select **Send message**. Keep the page open until it finishes: the messages are sent while it's open. **Cancel** stops the rest from being sent.

## Check that it worked

XenForo shows "Your direct message was sent to", followed by the number of members who matched. If you kept the conversations, open the sender's direct messages on the board to see them.

If you closed the page too early, [run the outstanding job](../../system/logs-and-maintenance/run-outstanding-jobs.md) to send the rest.

## Undo the change

There's no way to undo only this mailing. An administrator can [delete a member's direct messages](../../members/users/delete-a-members-direct-messages.md), but that removes every conversation the sender has ever started. It isn't offered if the sender is an administrator or a moderator.

## Related

- [Send an alert to members](./send-an-alert.md): for a short message with a link
- [Email members](./email-members.md): for members who don't visit the board
- [User states](../../../concepts/members/user-states.md)

