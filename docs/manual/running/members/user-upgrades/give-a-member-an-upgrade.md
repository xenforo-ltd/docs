---
title: Give a member an upgrade manually
description: Apply a user upgrade to a member without a payment, with an end date you choose.
type: how-to
covers:
  - acp-task:XF:give-a-user-an-upgrade-manually
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

You can give a member a [user upgrade](../../../concepts/members/user-upgrades-and-payments.md), the paid access you sell on your board, without a payment. Do this for a gift, a prize, or a payment you took another way. The member joins the upgrade's [user groups](../../../concepts/groups-and-permissions/user-groups.md) straight away, and you choose when it ends. You need to be an administrator with the **Manage user upgrades** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Create the user upgrade](./create-a-user-upgrade.md) if it doesn't exist. To make one that only you can give, clear its **Can be purchased** setting.
- Check whether the member already has this upgrade in the [list of active upgrades](./manage-active-upgrades.md). If they do, these steps replace its end date rather than adding a second upgrade.

## Steps

1. In the admin control panel, go to **Users > User customization > User upgrades**.
2. Next to the upgrade, select **Actions**, then **Manually upgrade user**.
3. In **Username**, enter the member's username.
4. In **Upgrade ends**, choose **Permanent**, or choose **Date** and pick a day. XenForo suggests an end date from the upgrade's length. The upgrade ends at the start of that day, in your account's time zone.
5. Select **Upgrade**.

XenForo doesn't tell the member, so let them know yourself.

## Check that it worked

Go to **Users > User customization > User upgrades**. Under **Active user upgrades**, below the list of upgrades, the member is listed with the end date you chose. If the member didn't already have the upgrade, **Payment profile** shows **N/A**, because there was no payment. Only the latest five entries show there, so if you don't see the member, select the **Active user upgrades** heading to open the full list.

## Undo the change

Under **Active user upgrades**, select **Downgrade** next to the member, then confirm. This takes the member out of the upgrade's user groups. If they already had the upgrade before you started, change its end date back instead. See [Manage active and expired user upgrades](./manage-active-upgrades.md).

## Related

- [Manage active and expired user upgrades](./manage-active-upgrades.md)
- [Create a user upgrade](./create-a-user-upgrade.md)
- [User group promotions](../../../concepts/groups-and-permissions/user-group-promotions.md): add members to a group automatically when they meet criteria
