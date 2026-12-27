---
title: Delete or annotate warned content
description: While warning a member for content, delete it or put a public notice on it.
type: how-to
covers:
  - mod-action:XF:warning-content-actions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

When a [moderator](../concepts/moderators.md) [warns a member for content](./warn-for-content.md), the same form can deal with the content too. You can delete it, or leave it up with a public warning: a short notice, such as "Please keep to the topic", that everyone who can read the content sees. You choose one or the other, and only while you give the warning. You need permission to [warn for the content](./warn-for-content.md), which is all a public warning takes; deleting needs a further permission.

## Before you start

- To delete, you also need the [permission](../../concepts/groups-and-permissions/permissions.md) for that content: **Delete any post**, **Delete any thread** for the first post of a [thread](../../concepts/content/threads-and-posts.md), or **Delete any profile posts** for [profile posts](../../using/profiles/post-on-profiles.md) and comments. Without it, the form doesn't offer to delete, except perhaps for content on your own profile.
- A warning given from a member's profile has no content, so it doesn't have these choices.

## Steps

1. Below the post, profile post or comment, select **Warn**. On a narrow screen, such as a phone, select **•••** first.

2. [Fill in the warning](./warn-for-content.md).

3. Under **Content action**, choose one:

   - **Delete the content** hides it from members. You can enter a reason, which other staff see with the deleted content. If you're warning for the first post of a thread, this deletes the whole thread.
   - **Post a public warning** keeps the content and adds your notice above its text. Enter up to 255 characters. If you leave the box empty, no notice appears.

4. Select **Warn** at the bottom of the form.

XenForo doesn't send the member an alert about either one. To tell them, [send a message with the warning](./send-a-message-with-a-warning.md).

## Check that it worked

Open the thread or profile again. A public warning is above the text of the content. A deleted post, profile post or comment is collapsed to a deletion notice, and a deleted thread has a notice saying so. Deleted content is missing if you don't have permission to see it.

## Undo the change

- **A public warning:** [delete the warning](./expire-or-delete-a-warning.md), which removes the notice as well. The notice stays when the warning expires. You can't edit it. To change the wording, delete the warning and give it again.
- **Deleted content:** it's a [soft deletion](../../concepts/content/soft-and-permanent-deletion.md), so it can come back. [Undelete the thread or post](../threads/undelete.md), or [restore the profile post](../profile-posts-and-messages/moderate-profile-posts.md). Deleting the warning doesn't do this for you.

## Related

- [Delete posts](../posts/delete-posts.md): without giving a warning
- [Edit a post](../posts/edit-a-post.md): remove only the part that breaks the rules
