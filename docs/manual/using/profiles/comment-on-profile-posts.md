---
title: Comment on profile posts
description: Reply to a profile post and edit or delete your comments.
type: how-to
covers:
  - feature:XF:profile-post-comments
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

A comment is a reply to a [profile post](./post-on-profiles.md), the short messages members write on each other's profiles. Comments appear under the post, and anyone who can see the post can read them. You can comment if your [user group](../../concepts/groups-and-permissions/user-groups.md) has the **Comment on profile posts** [permission](../../concepts/groups-and-permissions/permissions.md) and the profile's owner lets you post there.

## Before you start

- You need to be logged in, with the **View profile posts** and **Comment on profile posts** permissions.
- Changing your comments later needs **Edit own profile posts** or **Delete own profile posts**. These cover comments as well as posts.

## Steps

Follow the section for what you want to do.

### Write a comment

1. Open the [member's profile](./view-a-profile.md) and find the post on the **Profile posts** tab.
2. To read earlier comments, select **View previous comments...**. Only the latest few show at first.
3. Select **Write a comment...** below the post. If you see a **Comment** link instead, select that first. If there's neither, you can't comment on that profile.
4. Write your comment. It has the same length limit as a profile post: 420 characters, unless the board's administrators have changed it.
5. Select **Post comment**.

XenForo sends an [alert](../notifications/read-your-alerts.md) to the profile's owner, the post's author and everyone else who has commented on the post. Members who have turned these alerts off, or who are [ignoring](./ignore-a-member.md) you, don't get one.

### Edit or delete your comment

1. Find **Edit** and **Delete** below your comment. On a narrow screen, select **•••** first.
2. To change the comment, select **Edit**, change the text, then select **Save**.
3. To remove it, select **Delete**, enter a **Reason for deletion** if you want to, then select **Delete**.

## Check that it worked

Your comment is the last one under the post. If it says "This message is awaiting moderator approval, and is invisible to normal visitors.", others can't see it until a moderator approves it. See [Content awaiting approval](../posting/content-awaiting-approval.md).

## Undo the change

Delete a comment you didn't mean to write. You can't restore a comment you've deleted, but a moderator may be able to.

## Related

- [Mention a member](../editor/mention-a-member.md): get someone's attention in a comment
- [React to content](../posting/react-to-content.md): respond without writing a comment
- [Manage posts on your own profile](./manage-posts-on-your-profile.md): remove comments from your profile
