---
title: Remove a member's reactions
description: Delete all the reactions a member gave in the last few hours, days, weeks or months, and take back the points they gave.
type: how-to
covers:
  - acp-task:XF:remove-a-users-reactions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 16
---

[Reactions](../../../concepts/content/reactions.md), such as **Like**, are one-click responses to a post or other content, and they can raise or lower its author's reaction score. You can remove every reaction a member gave within a recent period, for example after they reacted to hundreds of posts to push someone's score up or down. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

[Back up your board](../../../installing/back-up-and-move/back-up.md). On XenForo Cloud, see [Back up now](../../../xenforo-cloud/backups/back-up-now.md).

## Steps

1. In the admin control panel, go to **Users > Search for users**, then [find the member](./find-a-member.md) and open their edit page.

2. At the top of the page, select **Actions**, then **Remove reactions**. The option isn't there for a super administrator.

3. In **Remove reactions within last**, enter a number and choose **Hours**, **Days**, **Weeks** or **Months**, counted back from now. To remove every reaction the member ever gave, enter a number of months that goes back to before they joined.

   :::danger
   The next step permanently removes the reactions from all types of content, and takes their points back out of the authors' reaction scores. This can't be undone.
   :::

4. Select **Delete**. XenForo shows "Removing reactions" and a count while it works. Keep the page open until it returns to the member's edit page.

Reactions the member received from other people aren't affected.

To stop the member doing it again, turn off their permission to react. See [Set permissions for one member](../groups-and-permissions/set-permissions-for-one-member.md).

## Check that it worked

Open a post the member reacted to during the period. Their name is no longer among the reactions below it, and the author's reaction score has changed if the reaction was worth any points.

## Undo the change

You can't bring the reactions back from within XenForo. The only copy is in a backup of the whole board.

## Related

- [Reactions and reaction score](../../../concepts/content/reactions.md): what each reaction is worth
- [Forum permissions](../../../reference/permissions/forum.md): **React to posts**
- [Discourage a member](../../spam-and-safety/bans-and-warnings/discourage-a-member.md)
