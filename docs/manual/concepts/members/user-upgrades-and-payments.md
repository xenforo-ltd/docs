---
title: User upgrades and payments
description: How user upgrades sell user group membership, how payment profiles connect to providers, and what happens when a payment fails, is refunded or expires.
type: explanation
covers:
  - concept:XF:user-upgrades-and-payments
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A user upgrade is something you sell to members. While a member has it, XenForo adds them to one or more [user groups](../groups-and-permissions/user-groups.md), and they get whatever those groups allow. Boards use upgrades to sell things like access to a private [forum](../forums/index.md), or the right to add a [profile banner](../../using/profiles/set-your-profile-banner.md). Administrators set up the upgrades and the payments, and members buy them from their account.

## What an upgrade gives a member

An upgrade's effect comes from its user groups, so anything a [permission](../groups-and-permissions/permissions.md) controls can be sold. For example, you could create a "Supporters" group that can view a private forum, then sell an upgrade that puts members in that group.

When the upgrade ends, the member leaves those groups, unless another active upgrade or a [user group promotion](../groups-and-permissions/user-group-promotions.md) also puts them there. This applies even if an administrator had already added the member to the group by hand, so keep a group for paid members separate from groups you manage yourself.

An upgrade has a price and a length:

- **Permanent**: one payment, and it never ends.
- **For a length of time**: it ends after a number of days, months or years. The member can then buy it again.
- **For a length of time, with recurring payments**: the payment provider charges the member every period until they cancel.

A member can hold several different upgrades at once, but only one of each. If you sell levels of the same thing, an upgrade can hide the others from members who have it.

## Payment providers and payment profiles

XenForo doesn't handle the money. A payment provider, such as Stripe or PayPal, charges the member and pays you, and you need your own account with it.

A payment profile connects your board to that account. Profiles are under **Setup > Service providers > Payment profiles** in the admin control panel, and upgrades under **Users > User customization > User upgrades**. It holds the account details that the provider gives you, and the name members see when they choose how to pay. You need at least one before you can create an upgrade, and each upgrade lists the profiles that can be used to buy it. XenForo includes Stripe, PayPal, Braintree, 2Checkout and an older version of PayPal, listed as **PayPal (Legacy)**, which isn't recommended for new boards.

You can't delete a payment profile while an upgrade uses it. Deleting a profile that no upgrade uses doesn't affect purchases members have already made with it, and their recurring payments continue.

## How a purchase works

The member selects **Account upgrades** in their [account menu](../../using/getting-around/account-menu.md), chooses an upgrade and pays through the provider. The provider then confirms the payment to your board, usually by sending a message to an address on the board. This message is called a webhook or a callback. XenForo checks it against the purchase, starts the upgrade and emails the member a receipt.

If your board can't receive those messages, a member can pay and not get the upgrade: see [Payments aren't upgrading accounts](../../troubleshooting/features/payments-not-processing.md). The [payment provider log](../../running/members/user-upgrades/look-up-a-payment.md) records the messages that arrive and what XenForo did with them.

An administrator can also [give a member an upgrade](../../running/members/user-upgrades/give-a-member-an-upgrade.md) without a payment.

## Renewals, failed payments and cancellations

Each recurring payment that succeeds extends the upgrade by one more period from its current end date.

If a renewal payment fails, XenForo does nothing at first. The upgrade runs to its end date, and XenForo then waits another 24 hours in case the payment arrives late. After that, it ends the upgrade. Whether to try the charge again is up to the provider. If a later attempt succeeds, the member gets the upgrade back.

When a member [cancels a recurring payment](../../using/account/manage-a-recurring-payment.md), they keep the upgrade until the end of the period they've paid for.

## Refunds and disputes

:::warning[Unconfirmed]
Whether a full refund of a recurring PayPal payment ends the upgrade hasn't been confirmed. Check the member's upgrade after you make one.
:::

You make refunds in your account with the provider, not in XenForo. A dispute is when a member asks their bank or the provider to take a payment back. When the provider reports either one to your board, XenForo ends the upgrade immediately, without waiting for the end date. If a dispute is later settled in your favor and the provider reports it, XenForo restores the upgrade.

After a refund, check that XenForo did what you expected, and [downgrade the member](../../running/members/user-upgrades/manage-active-upgrades.md) yourself if you need to:

- XenForo doesn't act on refunds made through Braintree, only on disputes.
- A partial refund doesn't end an upgrade bought through PayPal, except with **PayPal (Legacy)**.
- A refund doesn't cancel recurring payments. If the provider takes another payment, the member gets the upgrade again.

## When an upgrade ends

XenForo looks for upgrades past their end date once an hour, so one can last slightly longer than its date. It takes the member out of the upgrade's user groups and, on the **User upgrades** page, moves the record from **Active user upgrades** to **Expired user upgrades**. If the upgrade is still on sale and has no recurring payments, the member gets an alert with a link to renew.

## Changes to an upgrade you already sell

A new price or length applies only to new purchases. Members with recurring payments keep paying the price they signed up for. If you change the user groups, members who already have the upgrade keep the groups they were given until their next payment, if there is one.

To stop selling an upgrade, turn off the switch next to it in the **User upgrades** list rather than deleting it. Members who have it keep it, and recurring payments continue. [Create a user upgrade](../../running/members/user-upgrades/create-a-user-upgrade.md) explains what goes wrong if you delete one that's in use.

## Related

- [Configure a payment profile](../../running/members/user-upgrades/configure-a-payment-profile.md): the first thing to set up
- [Create a user upgrade](../../running/members/user-upgrades/create-a-user-upgrade.md)
- [Manage active and expired user upgrades](../../running/members/user-upgrades/manage-active-upgrades.md)
- [Buy a user upgrade](../../using/account/buy-a-user-upgrade.md): what members do
