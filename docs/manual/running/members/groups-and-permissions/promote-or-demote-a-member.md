---
title: Promote or demote a member
description: Give one member a user group promotion by hand, stop them receiving it, or see who has been promoted and when.
type: how-to
covers:
  - acp-task:XF:promote-or-demote-a-user-manually
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 12
---

A [user group promotion](../../../concepts/groups-and-permissions/user-group-promotions.md) adds members to a [user group](../../../concepts/groups-and-permissions/user-groups.md) when they meet its conditions. You can overrule those conditions for one member: promote them early, or stop them being promoted at all. You need to be an administrator with the **Manage user groups** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

To put a member in a group that has no promotion, [edit the member](../users/edit-a-member.md) instead.

## Before you start

[Create the promotion](./promote-members-automatically.md) if you don't have it yet, and check that its switch is on in the **User group promotions** list. While a promotion is off, promoting a member does nothing, and XenForo doesn't say so.

## Steps

1. In the admin control panel, go to **Groups & permissions > User group promotions**.
2. Select **Manage promoted users**.
3. Under **Manually promote user**, enter the member's **Username**.
4. Choose the **Promotion**. Pick one by name: **(Any)** only works in the search form above.
5. Under **Action**, choose one:
   - **Promote this user** adds the member to the promotion's groups. They stay in them even if they don't meet the conditions.
   - **Prevent this user from receiving this promotion automatically** removes the member from the promotion's groups if they have it, and stops them getting it later. This removes them from those groups even if you had also added them by editing their account. They stay in a group that another promotion or a user upgrade gives them.
6. Select **Save**. The page reloads without a message.

## Check that it worked

On the same page, use **Search promotion history**. Enter the member's username, choose the promotion or leave it at **(Any)**, and select **Search**. To see everyone who has a promotion, leave **Username** empty.

Each result shows the date and one of these:

- **Automatically promoted:** the member met the conditions.
- **Manually applied:** an administrator promoted them.
- **Promotion disabled:** they're blocked from this promotion.

The history shows only the latest state for each member and promotion. When a member stops meeting the conditions, their entry is removed.

## Undo the change

To let the conditions decide again, find the member in the promotion history:

- **If you blocked them:** select **Enable promotion**, then **Enable promotion for user**. Their entry disappears.
- **If you promoted them:** select **Disable promotion**, then **Demote user**. This takes them out of the groups and blocks them. Then select **Enable promotion** and **Enable promotion for user** to remove the block.

If you blocked a member whom you had also added to one of those groups by hand, add them again by [editing the member](../users/edit-a-member.md).

If the member meets the conditions, XenForo promotes them again at the [next check](../../../concepts/groups-and-permissions/user-group-promotions.md).

## Related

- [Promote members automatically](./promote-members-automatically.md)
- [Give a member an upgrade manually](../user-upgrades/give-a-member-an-upgrade.md): for groups that members pay for
- [Set permissions for one member](./set-permissions-for-one-member.md)
