---
title: Warn a member for content
description: Issue a warning from a post, profile post or comment, using a preset or custom warning with points, expiry and notes.
type: how-to
covers:
  - mod-action:XF:warn-content
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

When something a member wrote breaks the rules, a [moderator](../concepts/moderators.md) can give them a [warning](./index.md) for it. The warning goes on the member's record with a link to the content, and can add points that lead to a penalty. You can warn for a [post](../../concepts/content/threads-and-posts.md), a [profile post](../../using/profiles/post-on-profiles.md) (a message on a member's profile) or a comment on a profile post. For behavior that isn't in one of these, [warn the member from their profile](./warn-a-member.md).

You need the **Give warnings on posts** [permission](../../concepts/groups-and-permissions/permissions.md) in that [forum](../../concepts/forums/index.md) or, for profile posts and comments, **Give warnings on profile posts**.

## Before you start

- You can warn once for each post, profile post or comment. You can't warn administrators or other moderators.
- Points can set off a penalty straight away, even a ban. Ask an administrator which totals do that on your board, and [check what the member already has](./view-warnings.md).

## Steps

1. Below the post, profile post or comment, select **Warn**. On a narrow screen, such as a phone, select **•••** first. A form opens with the member's name and a link to the content.
2. Under **Warning type**, select the type that fits. Do this first, because it fills in the points, expiry and message below. If none fits, keep **Custom warning** and enter a title, which staff see in the member's list of warnings.
3. Under **Warning points**, change the number if you need to. Clear **Apply warning points** to give none.
4. Under **Points expiry**, set how long the points count for. Clear **Points expire after** to make them last forever. If you can't change the points and expiry, an administrator has fixed them for that warning type.
5. In **Notes**, add anything other staff should know. The member isn't shown this.
6. Under **Member notification**, check the message. Many types select **Send a direct message to _name_** for you. Edit the message, or clear the option if you don't want to send it. See [Send a message with a warning](./send-a-message-with-a-warning.md).
7. Under **Content action**, choose whether to [delete the content or put a public warning on it](./delete-or-annotate-warned-content.md). With **Do nothing**, the content stays as it is.
8. Select **Warn** at the bottom of the form.

## Check that it worked

Below the content, **Warn** has changed to **View warning**. Select it to see the details. You need the **View warning details** permission; without it, you see neither.

## Undo the change

[Delete the warning](./expire-or-delete-a-warning.md). This takes the points away and lets you warn for the same content again. It doesn't take back a message you sent or restore content you deleted.

## Related

- [View a member's warnings](./view-warnings.md)
- [Create a warning type](../../running/spam-and-safety/bans-and-warnings/create-a-warning-type.md): for administrators
- [Handle reported gallery content](../../official-add-ons/media-gallery/moderating/warn-and-handle-reports.md): warnings in XenForo Media Gallery
- [Handle reported resources](../../official-add-ons/resource-manager/moderating/warn-and-handle-reports.md): warnings in XenForo Resource Manager
