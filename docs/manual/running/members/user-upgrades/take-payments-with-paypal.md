---
title: Take payments with PayPal
description: Add a PayPal payment profile and let XenForo set up PayPal's messages to your board, so you can sell user upgrades.
type: how-to
covers:
  - acp-task:XF:set-up-paypal-payments
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

PayPal can take payments for the [user upgrades](../../../concepts/members/user-upgrades-and-payments.md) you sell: paid access that members buy from their account. Members pay on PayPal's site. To use it, an administrator adds a payment profile, the record that holds your PayPal account details. You need the **Manage payment providers** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

XenForo lists two PayPal providers. This page is about **PayPal**, the one to use for new profiles. The older one is [PayPal (Legacy)](./take-payments-with-paypal-legacy.md).

## Before you start

- You need a PayPal Business account to take live payments.
- Your board's address must start with `https://` and be reachable from the internet, because PayPal sends messages about payments to it.
- In PayPal's developer dashboard, open or create an app and copy its live client ID and secret key. See [PayPal's guide to getting started](https://developer.paypal.com/api/rest/). An app here is only a set of credentials that lets your board use your PayPal account. Make sure you copy the live credentials, not the sandbox (test) ones.
- To check the profile with a test purchase, you also need the **Manage user upgrades** and **View logs** admin permissions.

## Steps

1. In the admin control panel, go to **Setup > Service providers > Payment profiles**.
2. Select **Add payment profile**, choose **PayPal** in **Provider**, then select **Proceed...**.
3. In **Title**, enter a name for the profile. Members see it when they choose how to pay, unless you enter a different name in **Display title**.
4. Enter the **Client ID** and **Secret key** from your PayPal app.
5. Select **Require address** only if you want PayPal to collect the member's address when they pay.
6. Select **Enable webhook verification**. A webhook is a message that PayPal sends to your board about a payment. XenForo starts an upgrade only when it receives one and can verify it, so PayPal purchases don't work without this setting.
7. Select **Save**. XenForo checks the credentials and creates the webhook in your PayPal app, so you don't need to add it yourself. If PayPal refuses either one, its error is shown and the profile isn't saved.

## Check that it worked

1. [Create a user upgrade](./create-a-user-upgrade.md) and select the PayPal profile in its **Payment profile** setting.
2. [Buy the upgrade](../../../using/account/buy-a-user-upgrade.md) with a test member's account, paying from a PayPal account other than your own. This takes a real payment, which you can refund in PayPal. Self-hosted boards can [use PayPal's test system](../../../installing/config/admin-api-and-payments.md) on a [test copy of your board](../../../installing/back-up-and-move/create-a-test-copy.md) instead.
3. Go to **Logs > Miscellaneous > Payment provider log**. One of the newest entries reads "Payment received, upgraded/extended." An "OK, no action" entry next to it is normal.

If an entry says that the webhook "could not be verified as being valid", or your board's address or the app's credentials have changed, make XenForo create the webhook again:

1. Open the profile, clear **Enable webhook verification**, then select **Save**.
2. Open it again, select **Enable webhook verification**, then select **Save**.

## Undo the change

Choose a different payment profile on every user upgrade that uses this one, then [delete it](./configure-a-payment-profile.md#undo-the-change).

Don't clear **Enable webhook verification** before you delete the profile. That removes the webhook from PayPal, and XenForo then doesn't hear about recurring payments that members still have.

## Related

- [Configure a payment profile](./configure-a-payment-profile.md): how profiles work, and the recurring payments each provider supports
- [Look up a payment](./look-up-a-payment.md)
- [Payments aren't upgrading accounts](../../../troubleshooting/features/payments-not-processing.md)
- [User upgrades and payments](../../../concepts/members/user-upgrades-and-payments.md): what happens after a refund or a dispute
