---
title: Take payments with Stripe
description: Add a Stripe payment profile and set up Stripe's messages to your board, so you can sell user upgrades.
type: how-to
covers:
  - acp-task:XF:set-up-stripe-payments
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Stripe is a payment provider that can take payments for the [user upgrades](../../../concepts/members/user-upgrades-and-payments.md) you sell: paid access that members buy from their account. Members pay on a page run by Stripe. To use it, an administrator tells Stripe where to send messages about payments, then adds a payment profile, the record that holds your Stripe account details. You need the **Manage payment providers** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Open an account with [Stripe](https://dashboard.stripe.com/) and activate it, so it can take live payments.
- Your board's address must start with `https://` and be reachable from the internet. Stripe doesn't send live messages to any other address.
- Get your live publishable key and a live secret key from Stripe. See [Stripe's guide to API keys](https://docs.stripe.com/keys). Stripe shows a live secret key only once, so keep a copy somewhere safe.
- If you limit what the secret key can do, it still needs access to your account details, customers, products, plans, Checkout sessions, subscriptions, invoices, setup intents and payment methods. XenForo uses all of them.
- If you already use the Stripe account, don't upgrade its API version, unless you've checked that XenForo supports the newer one.
- To check the profile with a test purchase, you also need the **Manage user upgrades** and **View logs** admin permissions.

## Steps

### Send payment messages to your board

XenForo starts an upgrade only when Stripe tells it that the payment succeeded. Stripe calls these messages webhooks, and the address that receives them a webhook endpoint. Without them, members pay and get nothing.

1. In your Stripe account, create a webhook endpoint. See [Stripe's guide to webhooks](https://docs.stripe.com/webhooks).

2. For the endpoint's URL, enter this address, with your board's own URL in place of `<board-url>`:

   ```text
   <board-url>/payment_callback.php?_xfProvider=stripe
   ```

3. Choose these events:

   ```text
   charge.dispute.funds_withdrawn
   charge.dispute.funds_reinstated
   charge.refunded
   charge.succeeded
   checkout.session.completed
   invoice.payment_succeeded
   review.closed
   review.opened
   ```

4. If Stripe asks for a payload format, choose **Snapshot**. XenForo can't read the other format, **Thin**.

5. Copy the endpoint's signing secret. XenForo uses it to check that a message came from Stripe.

### Add the payment profile

1. In the admin control panel, go to **Setup > Service providers > Payment profiles**.
2. Select **Add payment profile**, choose **Stripe** in **Provider**, then select **Proceed...**.
3. In **Title**, enter a name for the profile. Members see it when they choose how to pay, unless you enter a different name in **Display title**.
4. Enter your **Live publishable key** and **Live secret key**. Leave the test keys empty unless you're going to [test without real money](#test-without-real-money).
5. In **Statement descriptor**, you can enter the name to show on bank statements for recurring payments, from 5 to 22 characters. If you leave it empty, XenForo uses your board's title.
6. Select **Verify webhook with signing secret** and paste the signing secret. Don't skip this, because it protects your board from forged messages.
7. Select **Save**. If XenForo says it can't verify your `live_secret_key`, copy the key from Stripe again.

## Check that it worked

1. [Create a user upgrade](./create-a-user-upgrade.md) and select the Stripe profile in its **Payment profile** setting.
2. [Buy the upgrade](../../../using/account/buy-a-user-upgrade.md) with a test member's account. This takes a real payment, which you can refund in Stripe.
3. Go to **Logs > Miscellaneous > Payment provider log**. One of the newest entries reads "Payment received, upgraded/extended." An "OK, no action" entry next to it is normal.

If there's no entry, Stripe's messages aren't reaching your board, or the endpoint isn't sending the events listed above. If the entry reads "Webhook received from Stripe could not be verified as being valid.", the signing secret in the profile is wrong.

### Test without real money

Self-hosted boards can use Stripe's test system, where no real money moves, by [turning off live payments](../../../installing/config/admin-api-and-payments.md) in `config.php`. Do this on a [test copy of your board](../../../installing/back-up-and-move/create-a-test-copy.md), not on a board that sells to members. In the profile, enter the **Test publishable key** and **Test secret key**. Create a separate webhook endpoint in Stripe's test system too, and use its signing secret, which is different from the live one.

## Undo the change

Choose a different payment profile on every user upgrade that uses this one, then [delete it](./configure-a-payment-profile.md#undo-the-change). Keep the webhook endpoint in Stripe while any member still has recurring payments. Without it, XenForo doesn't hear about their payments, and their upgrades end.

## Related

- [Configure a payment profile](./configure-a-payment-profile.md): how profiles work, and the recurring payments each provider supports
- [Look up a payment](./look-up-a-payment.md)
- [Payments aren't upgrading accounts](../../../troubleshooting/features/payments-not-processing.md)
- [User upgrades and payments](../../../concepts/members/user-upgrades-and-payments.md): what happens after a refund or a dispute
