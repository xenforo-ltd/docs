---
title: Approve or reject username changes
description: Decide on a requested username change and optionally send a reason.
type: how-to
covers:
  - mod-action:XF:approve-reject-username-changes
replaces:
  - /manual/users/user-name-change
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

When a member [asks for a new username](../../using/account/change-your-username.md), the request normally waits until a moderator accepts it, and the member keeps the old name until then. You need to be a [moderator](../concepts/moderators.md) with the **Approve / reject username change** [permission](../../concepts/groups-and-permissions/permissions.md).

Requests from members with the **Change username without approval** permission go through at once, so you don't see them here.

## Steps

1. On the board, select **Approval queue** in the [staff bar](../basics/staff-bar.md), the strip across the top of the page. Requests are marked **Username change**. To see only them, [filter the queue](./filter-the-approval-queue.md).
2. Compare **Current username** and **New username**, and read the **Change reason**, if the member gave one. **Username change log** lists up to 5 of their other changes and requests, so you can see whether they change names often.
3. Choose **Approve** or **Reject with reason**. If you reject the request, you can enter a reason of up to 100 characters.
4. Leave **Notify user if action was taken** selected to send the member an [alert](../../using/notifications/read-your-alerts.md) with your decision and any reason. If you clear it, they aren't told, and they don't see your reason.
5. Select **Save** at the bottom of the page. This also applies any choices you've made for other items in the queue.

## Check that it worked

The request is gone from the queue. If you approved it, the member's profile shows the new name, and their existing posts change to it too, though this can take a little while. If they log in with their username, they must use the new one.

After a change, other members can see the old name on the member's profile for a time, 30 days by default.

## Undo the change

- **You approved it:** an administrator can [change the username back](../../running/members/users/edit-a-member.md).
- **You rejected it:** the member can ask again, or an administrator can change the name for them.

## Related

- [Work through the approval queue](./approval-queue.md)
- [See a member's previous usernames](../members/username-history.md)
- [View the username change log](../../running/system/logs-and-maintenance/view-the-username-change-log.md): for administrators, every request and who decided on it
- [User options](../../reference/options/user.md): for administrators, how often members can change their name, whether they must give a reason, and when an old name can be used again
