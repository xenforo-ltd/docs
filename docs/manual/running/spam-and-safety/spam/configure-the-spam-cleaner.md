---
title: Configure the spam cleaner
description: Choose what the spam cleaner does with a spammer's threads and messages, and which members it can be used on.
type: how-to
covers:
  - acp-task:XF:configure-the-spam-cleaner
replaces:
  - /manual/configuration/spam/spam-cleaner
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

The spam cleaner is the tool moderators use to ban a spammer and remove everything they posted in one step. You can choose which actions are selected when it opens, what happens to the spammer's content, and which members it can be used on. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Decide who can use it. They need the **Use the spam cleaner** [permission](../../../concepts/groups-and-permissions/permissions.md), in the **General moderator permissions** section. See [Set user group permissions](../../members/groups-and-permissions/set-user-group-permissions.md).
- If you want to move spam threads instead of deleting them, [create a forum](../../forums-and-content/nodes/create-a-forum.md) for them and [make it private](../../members/groups-and-permissions/make-a-forum-private.md).

## Steps

1. In the admin control panel, go to **Setup > Options > Spam management**.

2. Under **Spam cleaner user criteria**, set who it can be used on. A member over any one of these limits is protected:

   | Limit | Default |
   | --- | --- |
   | **Maximum message count** | 30 |
   | **Maximum days since registration** | 30 |
   | **Maximum reaction score received** | 5 |

   `0` means no limit. If all three are `0`, the cleaner can be used on any member except administrators and moderators.

3. Under **Spam cleaner default options**, choose which actions are already selected when a moderator opens the cleaner: **Move / delete spammer's threads**, **Delete spammer's messages**, **Delete direct messages by spammer**, **Ban spammer** and **Check spammer's IPs**. All of them are by default. The moderator can change them each time, except when choosing **Spam clean** in the [approval queue](../../../moderating/approvals/approval-queue.md), which uses your defaults without asking, apart from the IP check.

   :::warning
   **Delete direct messages by spammer** always deletes permanently. It removes every [direct message](../../../using/direct-messages/index.md) the spammer started, with all its replies, for everyone in it. If you want to keep them as evidence, clear it here.
   :::

4. Under **Spam cleaner thread action**, choose what happens to [threads](../../../concepts/content/threads-and-posts.md) the spammer started:
   - **Permanently delete** can't be undone.
   - **Remove from public view**, the default, [hides them](../../../concepts/content/soft-and-permanent-deletion.md) so that they can be restored.
   - **Move to forum** moves them to the forum you select in the list below it.

5. Under **Spam cleaner message action**, choose **Permanently delete** or **Remove from public view** for posts, profile posts and comments. The default is **Remove from public view**. Content that can't be hidden is deleted permanently whatever you choose.

6. Select **Save**.

If you chose **Move to forum** and later delete that forum, the cleaner fails whenever the threads action is selected, without banning or removing posts, until you select another forum. Moderators who try see a message that starts "The spam cleaner cannot be run at the moment."

## Check that it worked

On the board, with the **Use the spam cleaner** permission, find a post by a member who is within the limits and select **Spam** below it. The form shows your default actions. Close it without selecting **Clean**. A member over a limit has no **Spam** link.

## Undo the change

Change the options back and save. This doesn't affect spam that was already cleaned. For that, see [Undo a spam cleaner action](./undo-a-spam-cleaner-action.md).

## Related

- [Clean up a spammer](../../../moderating/members/clean-up-a-spammer.md): what moderators do
- [Stop spam](./index.md): why the cleaner has limits
- [Spam management options](../../../reference/options/spam-management.md)
