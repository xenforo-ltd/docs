---
title: Create a user upgrade
description: Sell membership of a user group for a one-off or recurring payment through a payment profile.
type: how-to
covers:
  - acp-task:XF:create-a-user-upgrade
  - acp-navigation:XF:userUpgrades
  - route:XF:admin:user-upgrades
replaces:
  - /manual/users/paid-upgrades/examples
  - /manual/users/paid-upgrades/examples/user-upgrade-premium-forum
  - /manual/users/paid-upgrades/examples/user-upgrade-profile-banners
  - /manual/users/user-upgrade-premium-forum
  - /manual/users/user-upgrade-profile-banners
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A [user upgrade](../../../concepts/members/user-upgrades-and-payments.md) is something members pay for, once or on a schedule. While it's active, XenForo adds the member to the [user groups](../../../concepts/groups-and-permissions/user-groups.md) you choose, so they get whatever those groups allow, such as access to a private forum. Creating one is a task for an administrator with the **Manage user upgrades** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Configure a payment profile](./configure-a-payment-profile.md), which connects your board to a payment provider. XenForo won't let you add an upgrade until you have one.
- [Create a user group](../groups-and-permissions/create-a-user-group.md) for the members who pay, and give it what they're paying for. Any [permission](../../../concepts/groups-and-permissions/permissions.md) can be sold this way. For example:
  - **A premium forum:** [make a forum private](../groups-and-permissions/make-a-forum-private.md), then set **View node** to **Yes** for the new group in that forum. A forum is one type of [node](../../../concepts/forums/index.md), and **View node** lets a group see it. Do the same for your staff's groups, or they can't see the forum either.
  - **Profile banners**, the images members can [put on their profiles](../../../using/profiles/set-your-profile-banner.md): in the [user group permissions](../groups-and-permissions/set-user-group-permissions.md), set **Upload a profile banner** to **No** for the **Registered** group and **Yes** for the new group. Don't use **Never**, which [overrides a Yes](../../../concepts/groups-and-permissions/permission-values.md) from any other group.

## Steps

1. In the admin control panel, go to **Users > User customization > User upgrades**.
2. Select **Add user upgrade**.
3. Enter a **Title** of up to 50 characters and, if you want, a **Description** of what the member gets. Members see both.
4. Set **Display order**. Upgrades with lower numbers are listed first.
5. In **Cost**, enter the price and choose the currency. Check that your account with the payment provider accepts that currency.
6. In **Length**, choose how long one payment lasts:
   - **Permanent** never ends.
   - **For length** lasts for the number of days, months or years you enter. To charge the member again at the end of each period, also select **Recurring payments**.
7. In **Payment profile**, select each profile members can pay with. If you select more than one, the member chooses. With **Recurring payments** on, every profile must support the length you chose, or XenForo shows an error when you save.
8. In **Additional user groups**, select the group you made for this upgrade.
9. If you sell levels of the same thing, use **Disabled user upgrades** to select the upgrades to hide from a member who has this one. This setting appears once you have another upgrade.
10. Leave **Can be purchased** selected to put the upgrade on sale, then select **Save**.

## Check that it worked

Log in to the board as a member who doesn't have the upgrade. Open the account menu by selecting your username or avatar at the top of the page, then select **Account upgrades**. The upgrade is listed under **Available upgrades** with its price and a **Purchase** button.

## Undo the change

To stop selling an upgrade, turn off the switch next to it in the **User upgrades** list. Members who have it keep it until it ends, and recurring payments continue.

Delete an upgrade only if you no longer need any record of it:

1. Cancel any recurring payments for it, then [downgrade every member who has it](./manage-active-upgrades.md). Deleting the upgrade doesn't take members out of its user groups or stop recurring payments, and downgrading doesn't stop the payments either.

   :::danger
   Deleting a user upgrade can't be undone. Its purchases also disappear from the lists of active and expired upgrades.
   :::

2. In the **User upgrades** list, select the delete icon next to the upgrade, then select **Delete**.

## Related

- [Buy a user upgrade](../../../using/account/buy-a-user-upgrade.md): what members do
- [Give a member an upgrade manually](./give-a-member-an-upgrade.md): without a payment
- [Manage active and expired user upgrades](./manage-active-upgrades.md)
- [Payments aren't upgrading accounts](../../../troubleshooting/features/payments-not-processing.md)
