---
title: Delete a member's direct messages
description: Permanently delete every direct message a member has started, for everyone in them.
type: how-to
covers:
  - acp-task:XF:delete-a-users-direct-messages
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 15
---

A [direct message](../../../using/direct-messages/index.md) is a private conversation between two or more members. You can delete every one that a member has started, for example after they sent abusive or unwanted messages to many people. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

If the member is a spammer, the [spam cleaner](../../spam-and-safety/spam/index.md), the tool that removes a spammer's content, can delete their direct messages and ban them in one step. See [Clean up a spammer](../../../moderating/members/clean-up-a-spammer.md).

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md). On XenForo Cloud, see [Back up now](../../../xenforo-cloud/backups/back-up-now.md).
- Check that the member isn't an administrator or a moderator. XenForo doesn't offer this for either.

## Steps

1. In the admin control panel, go to **Users > Search for users**, then [find the member](./find-a-member.md) and open their edit page.

2. At the top of the page, select **Actions**, then **Delete direct messages**. A window asks you to confirm.

   :::danger
   The next step deletes each direct message the member started for everyone in it, with all the replies and attachments, whoever wrote them. This can't be undone.
   :::

3. Select **Delete**.

The member's replies in direct messages that other people started aren't deleted.

## Check that it worked

The member's edit page shows "Your changes have been saved." The direct messages have gone from the list of everyone who was in them.

## Undo the change

You can't bring the direct messages back from within XenForo. The only copy is in a backup of the whole board.

## Related

- [Moderate direct messages](../../../moderating/profile-posts-and-messages/moderate-direct-messages.md): deal with a reported message
- [Direct message permissions](../../../reference/permissions/direct-message.md): limit who can start direct messages
- [Delete a member](./delete-a-member.md)
