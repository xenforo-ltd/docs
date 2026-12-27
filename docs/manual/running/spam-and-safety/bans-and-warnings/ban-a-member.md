---
title: Ban a member in the control panel
description: Shut a member out of your board permanently or until a date, with a reason they'll see.
type: how-to
covers:
  - acp-task:XF:ban-a-user
  - acp-navigation:XF:bannedUsers
  - route:XF:admin:banning/users
replaces:
  - /manual/users/banning
  - /manual/users/discipline/banning
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A ban stops a member using your board with their account, permanently or until a date you choose. It's for serious or repeated rule-breaking, when a [warning](../../../moderating/warnings/index.md) isn't enough. You need to be an administrator with the **Manage bans** [admin permission](../../../concepts/groups-and-permissions/administrators.md). Moderators can [ban a member from their profile](../../../moderating/members/ban-a-member.md) instead.

## Before you start

- **A ban covers the account, not the person.** They can still read whatever guests can see, or register again. You can also [ban their email address](./ban-an-email-address.md) or [IP address](./ban-an-ip-address.md).
- **Their [posts](../../../concepts/content/threads-and-posts.md) stay.** To remove a spammer's posts as well, use the [spam cleaner](../../../moderating/members/clean-up-a-spammer.md).
- **You can't ban an administrator or a moderator.** [Remove the role](../../members/staff/index.md) first.
- **XenForo doesn't tell other members about the ban.** Moderators who can ban members see the name crossed out. To mark banned members for everyone, [create a user group](../../members/groups-and-permissions/create-a-user-group.md) with its own [name style or banner](../../members/groups-and-permissions/style-a-user-group.md). Then go to **Setup > Options > User discouragement and discipline** and choose the group in **Add user group on ban**. Members you ban after that are in the group until the ban ends.

## Steps

1. In the admin control panel, go to **Users > User discipline > Banned users**.
2. Select **Ban user**.
3. In **Username**, start typing the member's name, then select it from the list.
4. Under **Ban length**, keep **Permanent**, or select **Until** and choose a date. The ban ends at the start of that day in your time zone, and XenForo lifts it within about an hour. If you select **Until** but leave the date empty, the ban is permanent.
5. In **Reason for banning**, say why. The member sees this text. You can leave it empty.
6. Select **Save**.

If you already have the member's account open in the admin control panel, select **Actions > Ban user** there and start from step 4.

## Check that it worked

The member is in the **Banned users** list with the end date, or **Permanent**, and the reason. The next time they open a page while logged in, they see "You have been banned for the following reason:" and your reason, or "You have been banned." if you didn't give one.

## Undo the change

In **Banned users**, select the member. You can then change the length or reason, or select **Lift ban**. See [Edit or lift a ban](../../../moderating/members/lift-a-ban.md).

## Related

- [Ban, discourage and warn members](./index.md): what a ban does and doesn't stop
- [Discourage a member](./discourage-a-member.md): make them want to leave without telling them
- [Batch update members](../../members/users/batch-update-members.md): ban many members at once
- [Find members by IP address](../../members/users/find-members-by-ip-address.md): check whether a banned member has another account
