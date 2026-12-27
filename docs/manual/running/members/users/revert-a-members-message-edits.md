---
title: Revert a member's message edits
description: Undo every edit a member made to messages within a recent period, for example after they blanked their posts.
type: how-to
covers:
  - acp-task:XF:revert-a-users-message-edits
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 17
---

If a member blanks or vandalizes their [posts](../../../concepts/content/threads-and-posts.md) by editing them, for example before leaving in anger, you can undo all their recent edits together. Each message goes back to the text it had before the member's first edit in the period you choose. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

This works on posts, on comments in [XenForo Media Gallery](../../../official-add-ons/media-gallery/index.md), and on updates and descriptions in [XenForo Resource Manager](../../../official-add-ons/resource-manager/index.md). It doesn't restore [profile posts](../../../using/profiles/post-on-profiles.md), [direct messages](../../../using/direct-messages/index.md), thread titles or deleted posts.

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md). On XenForo Cloud, see [Back up now](../../../xenforo-cloud/backups/back-up-now.md).
- Stop the member making more edits, for example by [banning them](../../../moderating/members/ban-a-member.md).
- Check that [edit history](../../../moderating/posts/edit-history.md), the saved earlier versions of edited messages, is on. XenForo can only restore text it saved at the time of the edit. The option is **Enable edit history tracking and prune after:**, in **Setup > Options > Logging options**, and it's one of the [advanced options](../../system/admin-control-panel/show-advanced-options.md) that are hidden at first. It's on by default and keeps 60 days of edits. Turning it on now doesn't recover earlier edits.

## Steps

1. In the admin control panel, go to **Users > Search for users**, then [find the member](./find-a-member.md) and open their edit page.

2. At the top of the page, select **Actions**, then **Revert message edits**. The option isn't there if edit history is off, or for a super administrator.

3. In **Revert edits within last**, enter a number and choose **Hours**, **Days**, **Weeks** or **Months**, counted back from now. Choose a period that starts after the member's last genuine edits, because those are undone too.

   :::danger
   The next step replaces the current text of each message the member edited in the period, including other people's messages if the member could edit them. If someone else edited a message after the member did, that edit is undone as well.
   :::

4. Select **Revert edits**. XenForo shows "Reverting edits" and a count while it works. Keep the page open until it returns to the member's edit page.

## Check that it worked

Open a few messages that the member changed, including the oldest, and check that the original text is back.

XenForo works from the newest edit to the oldest. If the member made more than 500 edits in the period, it may stop before it reaches the oldest, and running it again starts from the newest again. Restore any that are left one at a time: see [Revert content to an earlier version](../../../moderating/posts/revert-an-edit.md).

## Undo the change

You can't undo it for all the messages at once. XenForo saves the text it replaced in each message's edit history, so a moderator who can edit the message can [revert it](../../../moderating/posts/revert-an-edit.md) to that version.

## Related

- [View and compare edit history](../../../moderating/posts/edit-history.md)
- [Undelete threads and posts](../../../moderating/threads/undelete.md): if the member deleted their posts instead
- [Logging options](../../../reference/options/logging.md): how long edit history is kept
