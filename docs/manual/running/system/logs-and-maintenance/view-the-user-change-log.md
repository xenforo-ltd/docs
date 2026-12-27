---
title: View the user change log
description: See what changed on members' accounts, with the old and new values, for the whole board, one member or one person who made changes.
type: how-to
covers:
  - acp-task:XF:view-the-user-change-log
  - acp-task:XF:view-a-users-change-log
  - acp-navigation:XF:userChangeLog
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

The user change log records changes to members' accounts, such as an email address, a [user group](../../../concepts/groups-and-permissions/user-groups.md) or a privacy setting. It shows the old value, the new value and who made the change. Look here when a member says they didn't change something, or to put back an earlier value.

To see it, you need to be an administrator. The full log needs the **View logs** [admin permission](../../../concepts/groups-and-permissions/administrators.md). The list for one member needs **Manage users and moderators**.

## Steps

You can open the log for one member, or for the whole board.

### See changes to one member's account

1. In the admin control panel, [find the member](../../members/users/find-a-member.md) and open their account.
2. Select the **Change log** tab. The newest changes come first.

Only a super administrator, an administrator with access to everything, can open another super administrator's account.

### See changes to every account

1. Go to **Logs > Users > User change log**. The newest changes come first.
2. To see the changes that one person made, enter their username in the box at the top, then select **Show changes**. This includes changes they made to other people's accounts. It leaves out changes that other people made to theirs: use the **Change log** tab for those.

## Read an entry

Changes saved together are grouped under the name of the member whose account changed. **Edited by** names the person who made the change, if it was someone else. If it's missing, either the member made the change or XenForo did it automatically.

Each row has a **Field name**, **Old value** and **New value**. Passwords appear as asterisks, so you can see that one changed but not what it was.

The log doesn't record everything:

- Creating an account isn't a change, so a new member's first details aren't listed.
- The member's choice of [style](../../../concepts/styles-and-languages/styles.md) and language isn't recorded.
- Totals that XenForo works out, such as message counts and [reaction scores](../../../concepts/content/reactions.md), aren't recorded.

To put a value back, [edit the member](../../members/users/edit-a-member.md).

## Change how long entries are kept

XenForo deletes most entries after 60 days. It doesn't delete changes of username, acceptance of your terms and privacy policy, or whether the member agreed to receive emails from you.

You can change the 60 days if you have the **Manage options** permission.

:::danger
If you choose a shorter period, XenForo permanently deletes the entries older than it.
:::

Go to **Setup > Options > Logging options**, set **Change log length** to a number of days, or to `0` to keep entries forever, then select **Save**. The option appears only when you [show advanced options](../admin-control-panel/show-advanced-options.md).

## Related

- [View the username change log](./view-the-username-change-log.md): the reasons for username changes, and how to hide one
- [View the admin log](./view-the-admin-log.md): everything an administrator submitted in the admin control panel
- [Privacy and GDPR tools](../../../concepts/members/privacy-tools.md)
