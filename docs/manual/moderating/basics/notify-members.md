---
title: Notify members about moderation actions
description: Tell a member what you did to their thread or post, and why, by sending an alert from the moderation form.
type: how-to
covers:
  - mod-action:XF:author-notifications
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

When you edit, move, merge or delete something a member posted, you can send them an [alert](../../using/notifications/read-your-alerts.md), a short message on the board, that says what happened and why. It saves them wondering where their post went. Nothing is sent unless the checkbox for it is selected. Any [moderator](../concepts/moderators.md) who can make the change can send the alert.

## Steps

1. Start the action as usual, such as [deleting a post](../posts/delete-posts.md) or [moving a thread](../threads/move-threads.md).
2. In the form, find **Notify author of this action.** For a [thread](../../concepts/content/threads-and-posts.md), it's called **Notify thread starter of this action.** Select it, or clear it if you don't want to send an alert.
3. In the box below it, enter a reason. It's optional, but the alert doesn't explain itself without one.
4. Finish the form.

The reason is for the member to read, so keep staff matters out of it. They get the alert even if they can no longer see the content. When you delete something, the form also has a separate box for the reason for deletion. That one is for other moderators, and the member isn't sent it.

### Where the checkbox is

| Action | How the checkbox starts |
| --- | --- |
| Edit or delete a post, a [profile post](../../using/profiles/post-on-profiles.md) or a comment on one | Clear |
| Delete threads | Clear |
| Move a thread | Selected for one thread, clear for several |
| Move or copy posts | Selected for one post, clear for several |
| Merge threads or posts | Clear |

Other actions, such as locking a thread, changing its type or approving a post, don't have it. If the member needs to know about one of those, [send them a direct message](../../using/direct-messages/send-a-direct-message.md). [Warnings](../warnings/send-a-message-with-a-warning.md) and [reply bans](../threads/reply-ban-a-member.md) have their own ways to tell the member.

### Who doesn't get an alert

XenForo sends no alert for content that was posted by you, by a guest or by a banned member. It also sends none if the content was already deleted or was awaiting approval. The form for a single item leaves the checkbox out in most of these cases. The forms for [several items](./inline-moderation.md) always show it.

## Check that it worked

XenForo makes the change, but doesn't confirm that the alert was sent, and you can't see it yourself. [Removed or edited posts and warnings](../../using/posting/warnings-and-moderator-changes.md) shows the words the member sees. The alert doesn't name the moderator.

## Undo the change

You can't take back or edit an alert. If the reason was wrong, send the member a direct message.

## Related

- [Use inline moderation](./inline-moderation.md)
- [Edit a post silently](../posts/silent-edits.md): edit without leaving a note on the post
