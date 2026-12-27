---
title: Take payments with Braintree
description: Add a Braintree payment profile for one-off or monthly payments, and tell Braintree where to send payment messages.
type: how-to
covers:
  - acp-task:XF:set-up-braintree-payments
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Braintree is a payment provider that can take payments for the [user upgrades](../../../concepts/members/user-upgrades-and-payments.md) you sell: paid access that members buy from their account. Members enter their card details on your board, and Braintree processes them. To use it, an administrator adds a payment profile, the record that holds your Braintree account details. You need the **Manage payment providers** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Open an account with [Braintree](https://www.braintreegateway.com/). From it, get your merchant ID, public key, private key and merchant account ID. See [Braintree's guide to these credentials](https://developer.paypal.com/braintree/articles/control-panel/important-gateway-credentials).
- The merchant account ID isn't the same as the merchant ID. It decides which currency members pay in, and your upgrades must use that currency. To sell in several currencies, you need a merchant account and a payment profile for each.
- To sell upgrades with recurring payments, [create a plan in Braintree](https://developer.paypal.com/braintree/articles/guides/recurring-billing/plans) and note its ID. The plan must bill every 1 to 12 months, for the same number of months as the upgrade, in the same currency. XenForo charges the upgrade's price, not the plan's. A profile holds one plan, so add a profile for each billing length you sell.
- To check the profile with a test purchase, you also need the **Manage user upgrades** and **View logs** admin permissions.

## Steps

### Add the payment profile

1. In the admin control panel, go to **Setup > Service providers > Payment profiles**.
2. Select **Add payment profile**, choose **Braintree** in **Provider**, then select **Proceed...**.
3. In **Title**, enter a name for the profile. Members see it when they choose how to pay, unless you enter a different name in **Display title**.
4. Enter your **Merchant ID**, **Public key**, **Private key** and **Merchant account ID**. All four are required.
5. If you sell recurring payments, select **Support recurring billing with following Plan ID** and enter the plan's ID. Without it, don't use this profile for an upgrade with recurring payments, because members can't complete the purchase.
6. To offer other ways to pay, select **Enable Apple Pay support** or **Enable PayPal support**. Each one needs setting up in Braintree first: see Braintree's guides to [Apple Pay](https://developer.paypal.com/braintree/articles/guides/payment-methods/apple-pay) and [PayPal](https://developer.paypal.com/braintree/articles/guides/payment-methods/paypal/setup-guide).
7. Select **Save**. XenForo checks the details with Braintree, and shows an error if they don't work.

### Send payment messages to your board

One-off purchases work without this step. For recurring payments, XenForo starts and extends an upgrade only when Braintree tells it that a payment was taken. XenForo also needs these messages to end a one-off upgrade when Braintree reports a dispute, which is when a member asks their bank to take the payment back. After any dispute, [check the member's upgrade](./manage-active-upgrades.md), and end it yourself if you need to.

1. In your Braintree account, [create a webhook](https://developer.paypal.com/braintree/articles/control-panel/webhooks), Braintree's name for these messages.

2. For its address, enter this, with your board's own URL in place of `<board-url>`:

   ```text
   <board-url>/payment_callback.php?_xfProvider=braintree
   ```

3. Choose the notifications for a subscription charged successfully, and for a dispute opened, lost and won.

Braintree's own test of the address fails even when it's right, because the test message isn't about a purchase. Make a test purchase instead.

## Check that it worked

1. [Create a user upgrade](./create-a-user-upgrade.md) and select the Braintree profile in its **Payment profile** setting. If you sell recurring payments, test an upgrade that has them, because it also tests the webhook.
2. [Buy the upgrade](../../../using/account/buy-a-user-upgrade.md) with a test member's account. This takes a real payment. Self-hosted boards can [use Braintree's test system](../../../installing/config/admin-api-and-payments.md) on a [test copy of your board](../../../installing/back-up-and-move/create-a-test-copy.md) instead.
3. Go to **Logs > Miscellaneous > Payment provider log**. One of the newest entries reads "Payment received, upgraded/extended."

If you refund the test payment in Braintree, also [downgrade the test member](./manage-active-upgrades.md). XenForo doesn't end an upgrade when you refund a Braintree payment.

If you tested recurring payments, cancel them too, in your Braintree account or, before you downgrade the member, [with the test member's account](../../../using/account/manage-a-recurring-payment.md). A refund doesn't stop them.

## Undo the change

Choose a different payment profile on every user upgrade that uses this one, then [delete it](./configure-a-payment-profile.md#undo-the-change). Keep the webhook in Braintree while any member still has recurring payments. Without it, XenForo doesn't hear about their payments, and their upgrades end.

## Related

- [Configure a payment profile](./configure-a-payment-profile.md): how profiles work, and the recurring payments each provider supports
- [Look up a payment](./look-up-a-payment.md)
- [Payments aren't upgrading accounts](../../../troubleshooting/features/payments-not-processing.md)
- [User upgrades and payments](../../../concepts/members/user-upgrades-and-payments.md): what happens after a refund or a dispute
