---
title: Mention a member
description: Type @ and a name to notify someone in your message.
type: how-to
covers:
  - feature:XF:mention-members
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Mentioning a member puts a link to their profile in your message and sends them an [alert](../notifications/read-your-alerts.md), a notice on the board that you named them. Use it to ask someone to join a [thread](../../concepts/content/threads-and-posts.md) or answer a question. Anyone who can write a message can do it.

## Steps

1. In your message, type `@` followed by at least the first two letters of the member's name, with no space after the `@`. If there's text before the `@`, put a space between them.
2. Choose the member from the list that appears. You can also type the full name yourself.
3. Finish the message and post it.

Mentions work in posts, [profile posts](../profiles/post-on-profiles.md) and comments on them. In a [direct message](../direct-messages/index.md), the name becomes a link, but no mention alert is sent. A name inside a quote or a block of code isn't turned into a mention.

## Check that it worked

In the posted message, the name is a link to the member's profile. If it's still plain text, check the spelling.

XenForo doesn't tell you whether the alert was sent. A member gets no alert if:

- they can't see the forum or thread
- they [ignore](../profiles/ignore-a-member.md) you, or have turned off [alerts for mentions](../notifications/alert-preferences.md)
- you mentioned more members than your **Maximum mention alerts** [permission](../../concepts/groups-and-permissions/permissions.md) lets one message alert. On a new board, only the first five get one, unless you're a moderator or administrator. The other names are still links.
- you added the name by editing a message that was already posted. Mention them in a new reply instead.

## Undo the change

[Edit your post](../posting/edit-your-post.md) and delete the name. An alert that was already sent isn't taken back.

## Related

- [Quote posts](./quote-posts.md): also alerts the member you quote
- [Choose your alerts](../notifications/alert-preferences.md): stop alerts when others mention you
- [General permissions](../../reference/permissions/general.md): for administrators, **Maximum mention alerts**
