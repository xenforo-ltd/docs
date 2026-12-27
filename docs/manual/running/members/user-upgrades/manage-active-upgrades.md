---
title: Manage active and expired user upgrades
description: List active and expired upgrades, change an upgrade's end date, or downgrade a member.
type: how-to
covers:
  - acp-task:XF:manage-active-user-upgrades
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

XenForo keeps a list of the members who have a [user upgrade](../../../concepts/members/user-upgrades-and-payments.md), the paid access you sell on your board, and of those whose upgrade has ended. From it, you can find a member's upgrade, change when it ends, or end it now. You need to be an administrator with the **Manage user upgrades** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Check whether the member pays for the upgrade with recurring payments. Nothing you do here stops those payments. If you're ending the upgrade for good, first cancel the payments in your account with the payment provider, or ask the member to [cancel them](../../../using/account/manage-a-recurring-payment.md). Otherwise the member is still charged, and the next payment gives them the upgrade again.

## Steps

All three tasks start in the admin control panel, at **Users > User customization > User upgrades**. Below the list of upgrades, the page shows the latest five entries under **Active user upgrades** and under **Expired user upgrades**.

### Find an upgrade

1. Select the **Active user upgrades** or **Expired user upgrades** heading to open the full list.
2. Select **Filter** above the list.
3. Fill in what you know, such as the **Username**, the **Upgrade**, the **Payment profile**, or the dates it started or ended between.
4. Select **Filter**.

An upgrade that was given without a payment shows **N/A** as its payment profile.

### Change when an upgrade ends

1. Under **Active user upgrades**, select **Edit** next to the member. If they aren't among the latest five, [find the upgrade](#find-an-upgrade) in the full list.
2. In **Upgrade ends**, choose **Permanent**, or choose **Date** and pick a day. The upgrade ends at the start of that day, in your account's time zone.
3. Select **Save**.

If the member has recurring payments, each payment extends the upgrade by one period from the date you set.

### Downgrade a member

Downgrading ends the upgrade now and takes the member out of the [user groups](../../../concepts/groups-and-permissions/user-groups.md) it gave them. They stay in a group that another active upgrade or a [user group promotion](../../../concepts/groups-and-permissions/user-group-promotions.md) also gives them.

1. Under **Active user upgrades**, or in the full list, select **Downgrade** next to the member.
2. Select **Downgrade** to confirm.

XenForo doesn't tell the member.

## Check that it worked

After you change a date, the **End date** column shows it. After a downgrade, the member moves from **Active user upgrades** to **Expired user upgrades**.

When an end date passes, XenForo moves the upgrade to the expired list itself. It checks once an hour, and waits an extra 24 hours for upgrades with recurring payments, in case a payment arrives late.

## Undo the change

- To restore an earlier end date, edit the upgrade again.
- To reverse a downgrade, [give the member the upgrade manually](./give-a-member-an-upgrade.md). It's no longer linked to the original payment.

## Related

- [Give a member an upgrade manually](./give-a-member-an-upgrade.md)
- [Look up a payment](./look-up-a-payment.md)
- [Create a user upgrade](./create-a-user-upgrade.md)
