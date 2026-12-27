---
title: Handle reports as threads in a forum
description: Turn each report into a thread in a forum for your staff, instead of using the report center.
type: how-to
covers:
  - mod-action:XF:reports-in-a-forum
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Reports normally go to the report center, a page where moderators [review and close them](./index.md). You can have each report posted as a [thread](../../concepts/content/threads-and-posts.md) in a [forum](../../concepts/forums/index.md) instead, if your staff prefer to discuss reports as they would anything else. An administrator with the **Manage options** [admin permission](../../concepts/groups-and-permissions/administrators.md) turns this on. [Moderators](../concepts/moderators.md) then work in the forum.

## Before you start

- **Know what you give up.** Threads have no report status or assigned moderator, and XenForo can't alert the reporter about the outcome. If five members report the same post, you get five threads. Moderators get no [email about new reports](../basics/moderator-email-notifications.md).
- **Close the reports you already have.** They stay in the report center, but the links to it disappear.
- **[Create a forum](../../running/forums-and-content/nodes/create-a-forum.md)** for the reports. Clear **Count messages posted in this forum toward user total**, or each report adds to the message count of the member who sent it.
- **[Make the forum private](../../running/members/groups-and-permissions/make-a-forum-private.md)**, so only staff can see it. Each thread names the member who reported the content and quotes what they reported, including the text of direct messages.

## Steps

### Send reports to the forum

1. In the [admin control panel](../../running/system/admin-control-panel/index.md), go to **Setup > Options > User discouragement and discipline**.
2. In **Send reports into forum**, choose your private forum.
3. Select **Save**.
4. Ask each moderator to [watch the forum](../../using/notifications/watch-a-forum.md), so they hear about new reports.

### Handle a report in the forum

1. Open the thread. Its title starts with "Reported content:", and its author is the member who made the report. The message has a link to the content, the reason given and a copy of the content. Reports about direct messages have no link, only the copy.
2. Deal with the content. For example, [warn the member](../warnings/warn-for-content.md) or [delete the post](../posts/delete-posts.md).
3. Reply to say what you did, then [lock the thread](../threads/lock-a-thread.md) to show it's finished.

The reporter can't see your reply in a private forum. To tell them the outcome, [send them a direct message](../../using/direct-messages/send-a-direct-message.md).

## Check that it worked

[Report a post](../../using/posting/report-content.md) yourself. A new thread appears in the forum, and **Reports** is gone from the [staff bar](../basics/staff-bar.md) at the top of the page.

If a thread is missing, look in the [approval queue](../approvals/approval-queue.md). A report waits there if the forum holds new threads for approval, or if everything the reporter posts needs approval.

## Undo the change

Set **Send reports into forum** back to **(None)** and save. New reports go to the report center, along with any that were there before. The threads stay in the forum.

## Related

- [User discouragement and discipline options](../../reference/options/user-discouragement-and-discipline.md)
- [Create a thread prefix](../../running/forums-and-content/threads/create-a-thread-prefix.md): label threads, for example as open or done. New reports get the forum's default prefix.
