---
title: Clean up a spammer
description: Ban a spammer and remove or move their threads, posts and direct messages in one step.
type: how-to
covers:
  - mod-action:XF:spam-cleaner
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

The spam cleaner bans a spammer and removes what they posted, in one step. Use it when an account exists only to send advertising or harmful links. You need the **Use the spam cleaner** [permission](../../concepts/groups-and-permissions/permissions.md), which is meant for [moderators](../concepts/moderators.md).

## Before you start

- **Make sure the member is a spammer.** Look at their other posts, because the cleaner acts on all of them, not only the one you're looking at.
- **It works only on members with little activity.** By default, that means 30 [messages](../../concepts/content/threads-and-posts.md) or fewer, registered in the last 30 days, and a [reaction score](../../concepts/content/reactions.md) of 5 or less. It never works on administrators or moderators. For an established member, [ban them](./ban-a-member.md) and [delete their threads](../threads/delete-threads.md) and [posts](../posts/delete-posts.md) instead. See [who the spam cleaner can be used on](../../running/spam-and-safety/spam/index.md).

## Steps

1. Find something the spammer posted and select **Spam** below it. On a narrow screen, it may be in the **•••** menu. You can also open the member's [profile](../../using/profiles/view-a-profile.md) and select **Moderator tools**, then **Spam**.

2. Check the name and avatar in the window that opens, so that you don't clean up the wrong member.

3. Under **Spam cleaner actions**, clear anything you don't want. Your administrator chooses which are selected to start with.

   | Action | What it does |
   | --- | --- |
   | **Delete spammer's threads** or **Move spammer's threads** | Removes every thread they started, including other members' replies, or moves those threads to a [forum](../../concepts/forums/index.md) your administrator chose |
   | **Delete spammer's messages** | Removes their replies in other threads, their [profile posts](../profile-posts-and-messages/index.md) and their comments. It also marks every [report](../reports/index.md) about their content as resolved. |
   | **Delete direct messages by spammer** | Permanently deletes every [direct message](../../using/direct-messages/index.md) they started, for everyone in it |
   | **Ban spammer** | [Bans](./ban-a-member.md) them permanently, and deletes their avatar and profile banner |
   | **Check spammer's IPs** | Afterwards, lists other members who have used the same IP addresses. You see this only with the **View IP addresses** permission. |

   With the [Media Gallery](../../official-add-ons/media-gallery/moderating/check-ips-and-clean-spam.md) or [Resource Manager](../../official-add-ons/resource-manager/moderating/index.md) [add-on](../../concepts/board/add-ons.md), the first two actions also remove what the member added there.

   Threads and messages are normally [hidden, not permanently deleted](../../concepts/content/soft-and-permanent-deletion.md), but your administrator can change that. The window doesn't say which it is.

   :::danger
   Direct messages, the avatar and the profile banner are always deleted permanently. So are threads and messages, if your board is set up that way. If you need the direct messages as evidence, clear **Delete direct messages by spammer**.
   :::

4. Select **Clean**.

5. If you left **Check spammer's IPs** selected, a list of members appears, or "No matching users were found." People who share a home, school or office can have the same IP address, so look at each member before you select **Spam** beside their name.

## Check that it worked

Go back to where you found the spam. It's gone, or moderators who can see deleted content see it marked as deleted. If you banned the spammer, their name is crossed out for staff who can ban members.

## Undo the change

If the member wasn't a spammer, ask an administrator to [undo the spam cleaner action](../../running/spam-and-safety/spam/undo-a-spam-cleaner-action.md). This lifts the ban, and brings back threads and messages that were hidden or moved. Anything permanently deleted can't be restored.

## Related

- [Configure the spam cleaner](../../running/spam-and-safety/spam/configure-the-spam-cleaner.md): for administrators, set the limits and what happens to content
- [Stop spam](../../running/spam-and-safety/spam/index.md): keep spammers from registering and posting
- [Work through the approval queue](../approvals/approval-queue.md): handle suspected spam before it appears on the board
- [Find accounts that share IP addresses](./shared-ip-addresses.md)
