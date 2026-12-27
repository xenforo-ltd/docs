---
title: Merge two member accounts
description: Move everything from a duplicate account to another account, then delete the duplicate.
type: how-to
covers:
  - acp-task:XF:merge-two-users
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

Merging combines two accounts into one, for example when a member forgot their login and registered again. XenForo calls the account that goes away the source user, and the one that stays the target user. The source's [posts](../../../concepts/content/threads-and-posts.md) move to the target, then the source is deleted. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md). On XenForo Cloud, [start a backup](../../../xenforo-cloud/backups/back-up-now.md) instead.
- Make sure both accounts belong to the same person. The target gets the source's private direct messages.
- Decide which account stays, and note its exact username. It keeps its own username, email address, password, avatar, profile and [user groups](../../../concepts/groups-and-permissions/user-groups.md), and also gains any groups that a warning gave the source. Copy anything you want from the source's profile details, such as the about text or signature, first, because they aren't moved. Messages on the source's profile do move.
- The source can't be an [administrator](../../../concepts/groups-and-permissions/administrators.md) or [moderator](../../../moderating/concepts/moderators.md). Merge the other way round, or remove the role first.
- If the source has an active [user upgrade](../../../concepts/members/user-upgrades-and-payments.md), note its name and end date from the [list of active upgrades](../user-upgrades/manage-active-upgrades.md). The upgrade moves to the target, but its user groups don't. Adding them afterward needs the **Manage user upgrades** admin permission.

## Steps

1. In the admin control panel, go to **Users > Search for users**, [find the account](./find-a-member.md) that will go away and open it.

2. Select **Actions** at the top of the page, then **Merge with user**.

3. Check that **Source user** shows the account to delete.

4. In **Target user**, enter the username of the account to keep.

   :::danger
   Merging deletes the source account and mixes its content with the target's. It can't be undone.
   :::

5. Select **Merge**. Keep the page open until the progress message finishes.

6. If the source had an active user upgrade, [give the target the same upgrade](../user-upgrades/give-a-member-an-upgrade.md) with the same end date. This adds the upgrade's user groups.

The target's message count, [reaction](../../../concepts/content/reactions.md) score and [warning](../../spam-and-safety/bans-and-warnings/index.md) points become the total of both accounts, and it takes the earlier join date. Reactions that the two accounts gave each other are removed. A ban on the source isn't carried over.

## Check that it worked

XenForo opens the target's page with the message "Your changes have been saved." On the **User details** tab, under **Profile info**, **Messages** shows the combined number. If you go to **Users > Search for users** and search for the source's username with **Exact match** selected, XenForo shows "No records matched."

The source's username is added to the target's [previous usernames](../../../moderating/members/username-history.md), which other members may be able to see on the target's profile.

## Undo the change

There's no way to split the accounts again from within XenForo. The only way back is to [restore the whole board from a backup](../../../installing/back-up-and-move/restore.md), which also loses everything posted since.

## Related

- [Find accounts that share IP addresses](../../../moderating/members/shared-ip-addresses.md): check whether two accounts may belong to one person
- [Delete a member](./delete-a-member.md): remove an account without moving its posts to another member
