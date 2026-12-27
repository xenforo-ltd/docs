---
title: Take payments with 2Checkout
description: Add a 2Checkout payment profile and send 2Checkout's payment notifications to your board, so you can sell user upgrades.
type: how-to
covers:
  - acp-task:XF:set-up-2checkout-payments
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

2Checkout is a payment service that can take payments for the [user upgrades](../../../concepts/members/user-upgrades-and-payments.md) you sell: paid access that members buy from their account. To use it, an administrator adds a payment profile, the record that holds your 2Checkout account details, and tells 2Checkout where to send payment notifications. You need the **Manage payment providers** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Open an account with [2Checkout](https://www.2checkout.com/login). From it, get your account number and secret word. The secret word is a value that lets XenForo check that a payment message came from 2Checkout.
- To sell upgrades with recurring payments, also get an API username and password. They let members cancel a recurring payment from your board. Without them, only you can cancel it, in your 2Checkout account.
- 2Checkout profiles don't support recurring payments measured in days. They can repeat every 1 to 12 months, or every year.
- To check the profile with a test purchase, you also need the **Manage user upgrades** and **View logs** admin permissions.

## Steps

:::warning[Unconfirmed]
It hasn't been confirmed that 2Checkout still sends payment messages in the format XenForo 2.3 checks. Make a test purchase before you offer 2Checkout to members.
:::

### Add the payment profile

1. In the admin control panel, go to **Setup > Service providers > Payment profiles**.
2. Select **Add payment profile**, choose **2Checkout** in **Provider**, then select **Proceed...**.
3. In **Title**, enter a name for the profile. Members see it when they choose how to pay, unless you enter a different name in **Display title**.
4. Enter your **Account number** and **Secret word**. Both are required.
5. If you sell recurring payments, enter your **API username** and **API password**. XenForo uses them at the time of each purchase, so adding them later doesn't let members cancel purchases they've already made.
6. Select **Save**. The profile appears in the list under **2Checkout**.

### Send notifications to your board

In your 2Checkout account, add this address as one that receives notifications, with your board's own URL in place of `<board-url>`:

```text
<board-url>/payment_callback.php?_xfProvider=twocheckout
```

2Checkout calls this its [Instant Notification Service](https://docs.2checkout.com/2checkout-apis/2checkout-apis/webhooks/instant-notification-service-ins). XenForo relies on it to extend an upgrade after each recurring payment, and to end an upgrade after a refund.

## Check that it worked

1. [Create a user upgrade](./create-a-user-upgrade.md) and select the 2Checkout profile in its **Payment profile** setting.
2. [Buy the upgrade](../../../using/account/buy-a-user-upgrade.md) with a test member's account. This takes a real payment, unless you've turned off live payments in `config.php`, which only self-hosted boards can do. See [Admin, API and payment settings in config.php](../../../installing/config/admin-api-and-payments.md).
3. Go to **Logs > Miscellaneous > Payment provider log**. The newest entry reads "Payment received, upgraded/extended."

## Undo the change

Choose a different payment profile on every user upgrade that uses this one, then delete it. XenForo won't delete a profile that's in use. Deleting a profile doesn't affect purchases or subscriptions already made with it. See [Configure a payment profile](./configure-a-payment-profile.md).

## Related

- [Configure a payment profile](./configure-a-payment-profile.md)
- [Create a user upgrade](./create-a-user-upgrade.md)
- [Look up a payment](./look-up-a-payment.md)
- [Payments aren't upgrading accounts](../../../troubleshooting/features/payments-not-processing.md)
