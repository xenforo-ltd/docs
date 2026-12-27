---
title: View and compare edit history
description: Read what a post said before it was edited, and compare any two versions.
type: how-to
covers:
  - mod-action:XF:edit-history
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Each time someone changes the text of a [post](../../concepts/content/threads-and-posts.md), XenForo saves the text it had before. As a [moderator](../concepts/moderators.md), you can read those earlier versions and compare them, for example when a member changes a post after others have replied. You need the **Edit any post** [permission](../../concepts/groups-and-permissions/permissions.md) in that forum. Members can't see the history, even of their own posts. There's no control for deleting a single saved version.

The history covers the message only, not thread titles or attached files. It works the same way for comments in [XenForo Media Gallery](../../official-add-ons/media-gallery/moderating/edit-gallery-comments.md) and for descriptions and updates in [XenForo Resource Manager](../../official-add-ons/resource-manager/publishing/edit-or-delete-an-update.md), with those add-ons' own permissions.

## Before you start

An administrator must have edit history turned on. It's on by default and keeps versions for 60 days. The option is **Enable edit history tracking and prune after:**, in **Setup > Options > Logging options**, and it's one of the [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) that are hidden at first. See [Logging options](../../reference/options/logging.md).

:::warning
Turning edit history off deletes every saved version at the next daily clean-up.
:::

## Steps

1. Find the post and select **History** below it. On a narrow screen, such as a phone, select **•••** below the post first. The link is there only if the post has been edited and edit history is on.

   A list opens under the post, with the newest edit first. Each row has the date of an edit and the member who made it.

2. To read one version, select **View** in its row. You see the text as it was before that edit, not after it. **Formatted** shows it as a post, and **Raw** shows it with its [BB code](../../concepts/content/bb-code.md), the markup for formatting.

3. To compare two versions, choose the earlier one under **Old** and the later one under **New**, then select **Compare versions**:

   - To see what the latest edit changed, keep the versions already chosen: the top dated row and **Current version**.
   - To see what an older edit changed, choose its row under **Old** and the row above it under **New**.

## Check that it worked

The comparison goes line by line. Lines that were removed have a red background, and lines that were added have a green one. If one word changed, you see the whole line twice: the old line in red and the changed line in green.

### If versions are missing

- "This content has been edited a total of _number_ times. Some older edit history records have been removed." means that some versions passed the time limit, or that edits were made while edit history was off.
- "This content edit history has been removed." means that none are left.

XenForo can't bring these versions back.

## Related

- [Revert content to an earlier version](./revert-an-edit.md)
- [Revert a member's message edits](../../running/members/users/revert-a-members-message-edits.md): undo all of one member's recent edits
- [View a thread's moderator actions](../threads/moderator-log.md)
