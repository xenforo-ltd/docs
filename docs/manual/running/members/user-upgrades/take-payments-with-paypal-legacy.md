---
title: Take payments with PayPal (Legacy)
description: Set up or keep using XenForo's older PayPal provider, or move your user upgrades to the newer one.
type: how-to
covers:
  - acp-task:XF:set-up-paypal-legacy-payments
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

**PayPal (Legacy)** is XenForo's older way to take PayPal payments for [user upgrades](../../../concepts/members/user-upgrades-and-payments.md), the paid access that members buy from their account. It's deprecated: XenForo keeps it so that existing payments continue, and strongly recommends another provider for new purchases. For a new payment profile, use [PayPal](./take-payments-with-paypal.md) instead. This page is for administrators who already have a legacy profile, or have a reason to add one. You need the **Manage payment providers** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- You need a PayPal Premier or Business account, and its primary email address.

- Turn on Instant Payment Notification (IPN) in your PayPal account. IPN is how PayPal sends your board messages about payments. See [PayPal's guide to IPN](https://developer.paypal.com/api/nvp-soap/ipn/IPNSetup/). If PayPal asks for a notification URL, enter this address, with your board's own URL in place of `<board-url>`:

  ```text
  <board-url>/payment_callback.php?_xfProvider=paypal
  ```

  XenForo also sends this address to PayPal with each purchase.

- To check the profile with a test purchase, you also need the **Manage user upgrades** and **View logs** admin permissions.

## Steps

### Add or change a legacy profile

1. In the admin control panel, go to **Setup > Service providers > Payment profiles**.
2. Select **Add payment profile**, choose **PayPal (Legacy)** in **Provider**, then select **Proceed...**. To change a profile you already have, select it in the list instead.
3. In **Title**, enter a name for the profile. Members see it when they choose how to pay, unless you enter a different name in **Display title**.
4. In **PayPal Primary Account Email**, enter the primary email address of your PayPal account. With any other address, XenForo may reject the payments.
5. If recurring payments still go to another PayPal address of yours, such as one you used before, add it to **PayPal Alternate Accounts**. Enter one address per line. XenForo rejects payments to an address that isn't in the profile.
6. Select **Require address** only if you want PayPal to collect the member's address when they pay.
7. Select **Save**.

Members can't cancel recurring payments from your board with this provider. The **Cancel** button on their **Account upgrades** page opens PayPal, where they cancel the payments themselves.

### Move your upgrades to PayPal

To stop using PayPal (Legacy) for new purchases, move your user upgrades to the newer provider:

1. [Add a PayPal profile](./take-payments-with-paypal.md).
2. [Edit each user upgrade](./create-a-user-upgrade.md) that uses the legacy profile. In **Payment profile**, clear the legacy profile and select the new one. If the upgrade has recurring payments, check its length too. The newer provider supports up to 365 days, 12 months or 1 year. XenForo doesn't warn you about a longer one if you change only the profile.
3. [Delete the legacy profile](./configure-a-payment-profile.md#undo-the-change).

Members who already have recurring payments keep paying through PayPal (Legacy), and XenForo keeps extending their upgrades. Leave IPN on in PayPal until the last of those payments has ended.

## Check that it worked

1. [Create a user upgrade](./create-a-user-upgrade.md) and select the profile in its **Payment profile** setting.
2. [Buy the upgrade](../../../using/account/buy-a-user-upgrade.md) with a test member's account, paying from a PayPal account other than your own. This takes a real payment, which you can refund in PayPal. Self-hosted boards can [use PayPal's test system](../../../installing/config/admin-api-and-payments.md) on a [test copy of your board](../../../installing/back-up-and-move/create-a-test-copy.md) instead.
3. Go to **Logs > Miscellaneous > Payment provider log**. One of the newest entries reads "Payment received, upgraded/extended." If it reads "Invalid business or receiver_email.", the email address in the profile is wrong.

## Undo the change

To remove a legacy profile that you added, choose a different payment profile on every user upgrade that uses it, then [delete it](./configure-a-payment-profile.md#undo-the-change). If members have recurring payments through it, leave IPN on in PayPal until the last of those payments has ended.

## Related

- [Take payments with PayPal](./take-payments-with-paypal.md)
- [Configure a payment profile](./configure-a-payment-profile.md): how profiles work, and the recurring payments each provider supports
- [Look up a payment](./look-up-a-payment.md)
- [Payments aren't upgrading accounts](../../../troubleshooting/features/payments-not-processing.md)
