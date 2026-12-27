---
title: Moderate several profile posts at once
description: Delete, undelete, approve or unapprove selected profile posts.
type: how-to
covers:
  - mod-action:XF:profile-post-inline-moderation
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

When several [profile posts](../../using/profiles/post-on-profiles.md) (the messages on members' profiles) need the same treatment, you can select them and delete, restore, approve or unapprove them together. It's also the way to unapprove a single profile post. This is for [moderators](../concepts/moderators.md), and uses [inline moderation](../basics/inline-moderation.md), the checkboxes that XenForo adds to content for people who moderate it.

It works on profile posts only. To act on the comments under them, [moderate each comment](./moderate-profile-posts.md) on its own.

## Before you start

You need these [permissions](../../concepts/groups-and-permissions/permissions.md):

- **Can use inline moderation on profile posts**, which adds the checkboxes.
- The permission for the action itself, such as **Delete any profile posts**. [Moderate profile posts](./moderate-profile-posts.md#before-you-start) lists them.

## Steps

1. Open a member's profile, or [**New profile posts**](../../using/finding-content/new-profile-posts.md) under **What's new** to see recent posts from every profile. That page leaves out posts that are deleted or awaiting approval, so go to the profile for those.

2. Select the checkbox below each post you want. To select a deleted post, select **Show...** on it first. A bar opens at the bottom of the screen, with the number of posts selected.

3. To add more, go to another page or another profile and select posts there. XenForo remembers your selection. If you've closed the bar, select **Moderation** on the page to open it again.

4. Check the number in the bar. It includes posts you selected on other pages. **Select all** adds every post on this page, including deleted ones that are folded down to one line. To start again, choose **Deselect all** in **Choose action...** and select **Go**.

5. In **Choose action...**, choose one of these, then select **Go**:
   - **Delete posts...** opens a window. Go on to the next step.
   - **Undelete posts** makes the deleted posts in your selection visible.
   - **Approve posts** makes the posts that are [awaiting approval](../approvals/index.md) visible.
   - **Unapprove posts** hides the visible posts until somebody approves them.

   All but the first happen at once, without asking you to confirm.

6. If you're deleting, leave **Remove from public view** selected so that the posts can be restored, enter a reason if you want to, and select **Notify author of this action.** to alert each author.

   :::danger
   If you choose **Permanently delete** instead, every selected post and all the comments on them are deleted for good. This can't be undone.
   :::

7. Select **Delete**.

An action is in the list only if you can do it to every post you've selected.

## Check that it worked

The page reloads with the change made and nothing selected.

## Undo the change

Select the same posts and choose the opposite action: **Undelete posts** after deleting, or **Unapprove posts** after approving. Posts that you deleted permanently can't be restored.

## Related

- [Moderate profile posts](./moderate-profile-posts.md): edit a post, or act on a comment
- [Work through the approval queue](../approvals/approval-queue.md): everything that's waiting for approval, in one list
- [Clean up a spammer](../members/clean-up-a-spammer.md): when the posts all come from one spammer
