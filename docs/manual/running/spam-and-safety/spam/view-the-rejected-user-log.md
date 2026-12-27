---
title: View the rejected user log
description: See whose registrations were rejected, by whom and why, and accept someone who was rejected by mistake.
type: how-to
covers:
  - acp-task:XF:view-the-rejected-user-log
  - acp-navigation:XF:rejectedUserLog
  - route:XF:admin:logs/rejected-users
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

The rejected user log lists the people whose registration was turned down, either by a moderator or automatically by a [spam check](./set-up-spam-checks.md). Look here to see who rejected someone and why, or to accept a person who was rejected by mistake. You need to be an administrator with the **View logs** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

Rejecting someone doesn't delete their account. It puts the account in the **Rejected** [user state](../../../concepts/members/user-states.md), which stops them using the board.

## Steps

1. In the admin control panel, go to **Logs > Spam > Rejected user log**. The newest entries come first.
2. Find the person under **Rejected user**. **Rejected by** shows who rejected them. "N/A" means a spam check did it.
3. Select **View** at the end of the row to see the **Reason**. The rejected person sees the same reason when they log in. "N/A" means none was given.

For an automatic rejection, the reason says only that the registration "resembles spam-like or automated behavior". The [spam trigger log](./view-the-spam-trigger-log.md) shows which check it was, for 30 days.

### Accept someone who was rejected

You also need the **Manage users and moderators** admin permission.

1. In the log, select the person's name. Their account opens.
2. Change **User state** to **Valid**.
3. Select **Save**.
4. Tell the person, because XenForo doesn't.

## Check that it worked

After you accept someone, they're no longer in the log, and they can use the board when they log in.

## Undo the change

To reject the person again, change **User state** back to **Rejected**. The new entry has your name and no reason.

## Related

- [Approve or reject new members](../../../moderating/approvals/approve-new-members.md)
- [Edit a member](../../members/users/edit-a-member.md)
- [Delete a member](../../members/users/delete-a-member.md): remove a spammer's account
- [Stop spam](./index.md)
