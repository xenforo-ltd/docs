---
title: Send an alert to members
description: Send an alert to every user who matches criteria.
type: how-to
covers:
  - acp-task:XF:send-an-alert-to-users
  - acp-navigation:XF:alertUsers
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

You can send an alert, a short message in the list where members also see [who replied to them or mentioned them](../../../using/notifications/read-your-alerts.md), to every member who matches criteria you choose. Use it to point people to something, such as a new [forum](../../../concepts/forums/index.md) or changed rules. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Communication > Contact users > Alert users**.

2. **From user** has your username. The alert shows that member's avatar (profile picture). Enter someone else's username, or clear the field to send the alert without a sender.

3. To make the alert open a page, enter its full address in **Link URL** and the text to show for it in **Link title**.

4. Write the message in **Alert body**. You can use HTML. XenForo replaces `{name}` with the member's username, `{id}` with their ID number and `{link}` with the link. If you leave `{link}` out, the link goes at the end. You can also use `{phrase:phrase_title}`, which becomes that phrase in each recipient's language, if the phrase's title has no dot in it. For example:

   ```text
   Hello {name}, we've updated the rules. Please read {link}.
   ```

5. Under **User criteria**, choose who gets the alert. A member must match every field you fill in. If you don't change anything, that's everyone.

6. Select **Proceed...**. Nothing is sent yet.

7. Check **Number of users matching criteria**. Select **View full list** to see who they are.

8. Select **Send test** to send the alert only to yourself. The page reloads without a message. Open your alerts on the board to read it, and select it to try the link.

   :::danger
   The next step alerts every matching member. You can't take the alert back.
   :::

9. Select **Send**. Keep the page open until it finishes: the alerts are sent while it's open. **Cancel** stops the rest from being sent.

## Check that it worked

XenForo shows "Your alert was sent to", followed by the number of members who matched. That number includes any banned members, who don't get alerts.

If you closed the page too early, [run the outstanding job](../../system/logs-and-maintenance/run-outstanding-jobs.md) to send the rest.

## Undo the change

There's no way to undo it. If the alert had a mistake, send another one.

## Related

- [User and page criteria](../../../concepts/board/criteria.md): how the criteria for finding members work
- [Send a direct message to members](./message-members.md): for a longer message, or one that members can answer
- [Create a notice](./create-a-notice.md): for a message that stays on the board's pages

