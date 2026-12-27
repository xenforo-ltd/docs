---
title: Moderate profile posts
description: Act on a single profile post or profile post comment.
type: how-to
covers:
  - mod-action:XF:moderate-profile-posts
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A profile post is a short message on a member's [profile](../../using/profiles/view-a-profile.md), the page about them. Members can comment on each one. As a [moderator](../concepts/moderators.md), you can edit, delete, restore or approve a post or comment that somebody else wrote, for example when it breaks the board's rules.

## Before you start

You need the [permission](../../concepts/groups-and-permissions/permissions.md) for each action. Every one covers both posts and comments, on all profiles:

| To do this | You need |
| --- | --- |
| Edit | **Edit any profile posts** |
| Delete, but keep a copy | **Delete any profile posts** |
| Delete permanently | **Delete any profile posts** and **Hard-delete any profile posts** |
| Restore | **Undelete profile posts** and **View deleted profile posts** |
| Approve or unapprove | **Approve / unapprove profile posts** and **View unapproved profile posts** |

You also need to be able to open the profile. If the member's privacy settings don't let you view it, you need [**Bypass user privacy**](../concepts/bypassing-member-privacy.md) too.

## Steps

Open the member's profile and find the post on the **Profile posts** tab. If a comment isn't showing, select **View previous comments...** above the comments that are.

The actions are links below the post or comment. On a narrow screen, select **•••** below it to see them.

### Edit a post or comment

1. Select **Edit**.

   :::danger
   XenForo doesn't keep the earlier text of a profile post or comment, so copy it first if you may need it.
   :::

2. Change the text.

3. To send the author an [alert](../../using/notifications/read-your-alerts.md) about it, select **Notify author of this action.** and enter a reason if you want to.

4. Select **Save**.

### Delete a post or comment

1. Select **Delete**.

2. Under **Deletion type**, leave **Remove from public view** selected. This is a [soft deletion](../../concepts/content/soft-and-permanent-deletion.md): the post is hidden, and a moderator can restore it. If you can't delete permanently, there's no choice to make, only a **Reason for deletion** box.

   If the content mustn't be kept, such as somebody's private details, select **Permanently delete** instead.

   :::danger
   Permanently deleting a profile post also deletes every comment on it. This can't be undone.
   :::

3. If you're keeping a copy, enter a reason if you want to. Only people who can see deleted profile posts can read it.

4. To tell the author, select **Notify author of this action.** and enter a separate reason for them.

5. Select **Delete**.

Deleting a post hides the comments under it too. If the post was already hidden, there's no option to notify the author.

### Restore a post or comment

1. Find the deleted post, which is folded down to one line that says who deleted it. Select **Show...** on that line.
2. Select **Undelete**, then **Undelete** again to confirm.

It becomes visible to everyone who can see the profile, even if it was waiting for approval before it was deleted.

### Approve or unapprove a post or comment

A post or comment that's [awaiting approval](../approvals/index.md) says "This message is awaiting moderator approval, and is invisible to normal visitors."

- **For a comment**, select **Approve** to make it visible, or **Unapprove** to hide a visible one until it's approved again. XenForo does it straight away, without asking you to confirm.
- **For a profile post**, there's no link below it. Approve it in the [approval queue](../approvals/approval-queue.md), or [select it for moderation](./moderate-several-profile-posts.md) to approve or unapprove it.

## Check that it worked

The profile shows the change. A deleted post is folded down to one line if you can view deleted profile posts, and gone if you can't.

## Undo the change

- **Deleted:** restore it, unless you deleted it permanently.
- **Edited:** edit it again and put the old text back.
- **Approved or unapproved:** do the opposite.

An alert you've sent to the author can't be taken back.

## Related

- [Warn a member for content](../warnings/warn-for-content.md)
- [Notify members about moderation actions](../basics/notify-members.md): what the author sees
- [See the IP address used to post content](../members/content-ip-address.md)
- [Profile post moderator permissions](../../reference/permissions/profile-post-moderator.md)
