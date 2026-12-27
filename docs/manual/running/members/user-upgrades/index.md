---
title: Sell user upgrades
description: Find the guides for taking payments, creating paid upgrades, and looking after the upgrades members have bought.
type: explanation
covers: []
replaces:
  - /manual/users/paid-upgrades
  - /manual/users/user-upgrades
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

A [user upgrade](../../../concepts/members/user-upgrades-and-payments.md) is something members pay for, once or on a schedule. While a member has one, XenForo adds them to the [user groups](../../../concepts/groups-and-permissions/user-groups.md) you choose, so they get whatever those groups allow, such as access to a private [forum](../../../concepts/forums/index.md). These pages are for administrators who want to charge for access and look after the members who have paid.

You need an account with a payment provider, the company that charges the member and pays you. A payment profile, which you set up in the [admin control panel](../../system/admin-control-panel/index.md), connects your board to that account. Set up the profile first, because you can't add an upgrade without one.

## Connect a payment provider

[Configure a payment profile](./configure-a-payment-profile.md) compares the providers and covers what they have in common. Then follow the guide for yours:

- [Take payments with Stripe](./take-payments-with-stripe.md)
- [Take payments with PayPal](./take-payments-with-paypal.md)
- [Take payments with Braintree](./take-payments-with-braintree.md)
- [Take payments with 2Checkout](./take-payments-with-2checkout.md)
- [Take payments with PayPal (Legacy)](./take-payments-with-paypal-legacy.md): XenForo's older way to use PayPal, which it no longer recommends

## Put an upgrade on sale

- [Create a user upgrade](./create-a-user-upgrade.md): set the price, how long it lasts and the user groups, with examples of what to sell

## Look after upgrades and payments

- [Manage active and expired user upgrades](./manage-active-upgrades.md): see who has an upgrade, change when it ends, or end it
- [Give a member an upgrade manually](./give-a-member-an-upgrade.md): for a gift, or a payment you took another way
- [Look up a payment](./look-up-a-payment.md): see what the provider told your board about a payment
- [Payments aren't upgrading accounts](../../../troubleshooting/features/payments-not-processing.md): what to check when a member has paid and nothing happened

## Related

- [User upgrades and payments](../../../concepts/members/user-upgrades-and-payments.md): how a purchase works, and what happens after a failed payment, a refund or a cancellation
- [Buy a user upgrade](../../../using/account/buy-a-user-upgrade.md): what members do
- [User group promotions](../../../concepts/groups-and-permissions/user-group-promotions.md): add members to a group for what they do on the board, without a payment
