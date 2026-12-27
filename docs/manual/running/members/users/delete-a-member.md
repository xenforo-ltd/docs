---
title: Delete a member
description: Delete a member's account for good. Their posts stay, and you can replace the username shown on them.
type: how-to
covers:
  - acp-task:XF:delete-a-user
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

Deleting a member removes their account but keeps what they posted. Do it when someone asks you to erase their account. You can put another name on their posts at the same time. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md). You can't delete your own account, and only a super administrator can delete another super administrator.

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md). On XenForo Cloud, [start a backup](../../../xenforo-cloud/backups/back-up-now.md) instead.
- To keep someone out, [ban them](../../spam-and-safety/bans-and-warnings/ban-a-member.md) instead. Deleting an account also deletes its ban, so the person can register again.
- To check the result afterward, note a [thread](../../../concepts/content/threads-and-posts.md) the member posted in.
- For a spammer, [clean up their posts](../../../moderating/members/clean-up-a-spammer.md) first. You can't do that once the account is gone.
- If the member pays for a [user upgrade](../../../concepts/members/user-upgrades-and-payments.md) with recurring payments, cancel the payments first, in your account with the payment provider. Deleting the member doesn't stop them.

These things go and stay:

| Deleted | Kept |
| --- | --- |
| Email address, password, profile, avatar and settings | Threads, posts and uploaded attachments |
| Messages other people left on the member's profile | Messages the member left on other profiles |
| Poll votes, bookmarks, [trophies](../../../concepts/members/trophies.md), warnings and user upgrades | Direct messages they sent, for the other people in them |

## Steps

1. In the admin control panel, go to **Users > Search for users**, [find the member](./find-a-member.md) and open their account.

2. Select **Delete** at the top of the page.

3. Choose the name to show on the content that stays:
   - **Do not rename this user** keeps their username on it.
   - **Rename this user to** replaces it. XenForo suggests a name such as "Deleted member 123". Choose this if the member wants to be forgotten.

4. If the member is a super administrator, enter your own password in **Your password**.

   :::danger
   This deletes the account and everything in the "Deleted" column above. It can't be undone.
   :::

5. Select **Delete**. If XenForo shows a progress message, keep the page open until it finishes.

Renaming doesn't change what people typed. The old name can still appear in quotes and in the text of posts.

## Check that it worked

Go to **Users > Search for users**, enter the old username in **Username**, select **Exact match**, then select **Search**. XenForo shows "No records matched." Then open the thread you noted: the member's posts are there, under the name you chose.

XenForo removes the last of the account's data in the background, so some of it can take a little longer to go.

## Undo the change

A deleted account can't be restored from within XenForo. If the person registers again, their old posts don't return to them. The only way back is to [restore the whole board from a backup](../../../installing/back-up-and-move/restore.md), which also loses everything posted since.

## Related

- [Merge two member accounts](./merge-two-members.md): remove a duplicate account and keep its posts with the member
- [Batch update members](./batch-update-members.md): delete many accounts at once
- [Delete a member's direct messages](./delete-a-members-direct-messages.md)
- [Privacy and GDPR tools](../../../concepts/members/privacy-tools.md): what to think about when someone asks to be erased
