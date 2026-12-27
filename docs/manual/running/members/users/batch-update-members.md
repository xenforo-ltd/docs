---
title: Batch update members
description: Find members who match criteria, then change their user groups, user state or other settings, or ban or delete them, all at once.
type: how-to
covers:
  - acp-task:XF:batch-update-users
  - acp-navigation:XF:batchUpdateUsers
replaces:
  - /manual/users/user-batch-update
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

A batch update makes the same change to many members at once. You describe the members, for example everyone who joined last week and has never [posted](../../../concepts/content/threads-and-posts.md), and XenForo changes every account that matches. You can move them to another [user group](../../../concepts/groups-and-permissions/user-groups.md), ban them, delete them and more. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md). On XenForo Cloud, [start a backup](../../../xenforo-cloud/backups/back-up-now.md) instead. There's no undo button for a batch update.
- If you haven't made this change before, try it on one account first: enter its name in **Username** and select **Exact match**.

## Steps

First choose the members, then either update or delete them.

### Choose the members

1. In the admin control panel, go to **Users > Batch update users**.
2. Fill in the criteria. An account must match all of them. As it opens, the form matches every account on the board, so change at least one field. In a group of boxes such as **User state**, clear the ones you don't want. If you clear them all, XenForo ignores that group.
3. Select **Proceed...**.
4. Check the number beside **Matched users**. If it isn't what you expected, go back and change the criteria.
5. To see who matched, select **View or filter matches**. To leave some of them out, clear their checkboxes in that list, then select **Batch update** at the bottom. The list shows up to 5,000 accounts. Keep at least one selected: with none selected, **Batch update** matches every account on the board.

### Update the members

1. Under **Update users**, fill in only what you want to change. Whatever you leave empty stays as it is.

   | Field | What it does |
   | --- | --- |
   | **Set primary user group** | Replaces the main group. Usually this should stay **Registered**. |
   | **Add secondary user group**, **Remove secondary user group** | Adds or removes one extra group. The others stay. |
   | **Set user state** | Changes the [user state](../../../concepts/members/user-states.md), such as **Valid** or **Disabled**. |
   | **Set security lock** | Makes members [choose a new password](../../../concepts/members/security-locks.md), or removes that lock with **None**. |
   | **Set custom title** | Replaces the [title](../../../concepts/members/user-titles.md) under their names. |
   | **Discourage users**, **Undiscourage users** | Starts or stops [making the board slow and unreliable](../../spam-and-safety/bans-and-warnings/discourage-a-member.md) for them. |
   | **Ban users (permanently)**, **Unban users** | Adds a [ban](../../spam-and-safety/bans-and-warnings/ban-a-member.md) with no end date or reason, which replaces any ban they already have, or lifts one. |
   | **Remove avatars**, **Remove signatures**, **Remove websites** | Clears that part of their profiles. |
   | **Enable activity summary email**, **Disable activity summary email** | Turns the [summary email](../../communication-and-seo/communication/set-up-the-activity-summary-email.md) on or off for them. |

   :::danger
   This changes every matched account at once. Avatars that it removes can't be brought back.
   :::

2. Select **Update users**. Keep the page open until the progress message finishes.

### Delete the members

XenForo doesn't delete accounts by itself, whatever their state. To clear out rejected registrations, for example, leave only **Rejected** selected under **User state** when you choose the members, and repeat this from time to time.

Deleted members' posts stay, under their usernames. A batch update can't rename them. Deleting doesn't stop recurring payments for [user upgrades](../../../concepts/members/user-upgrades-and-payments.md). See [Delete a member](./delete-a-member.md) for what to cancel first, and what else goes and stays.

1. Under **Delete users**, select the **Confirm deletion of** checkbox. Its label ends with the number of matched accounts.

   :::danger
   This deletes every matched account except administrators and moderators. It can't be undone.
   :::

2. Select **Delete**. Keep the page open until the progress message finishes.

## Check that it worked

XenForo shows "The batch update was completed successfully." After an update, open one of the members to check the change. After a deletion, search for one of them: XenForo no longer finds the account.

Some staff accounts are skipped, even if they matched:

- Super administrators are never changed.
- Administrators aren't security locked.
- Administrators and moderators aren't banned or deleted.

## Undo the change

To reverse a change of group, state, security lock, ban, discouragement or summary email, run another batch update with the opposite choice. Choose the members carefully: some may have had that group or state before. The [user change log](../../system/logs-and-maintenance/view-the-user-change-log.md) shows what changed on each account, including removed signatures, websites and titles. It keeps entries for 60 days by default.

Removed avatars and deleted accounts can't be brought back from within XenForo. You'd have to [restore the whole board from a backup](../../../installing/back-up-and-move/restore.md), which also loses everything posted since.

## Related

- [Find a member](./find-a-member.md): the same criteria, without changing anything
- [Promote members automatically](../groups-and-permissions/promote-members-automatically.md): add members to a group whenever they meet criteria
- [Email members](../../communication-and-seo/communication/email-members.md)
