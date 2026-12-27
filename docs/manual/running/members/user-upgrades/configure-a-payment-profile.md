---
title: Configure a payment profile
description: Choose a payment provider and connect your account with it to your board, so you can sell user upgrades.
type: how-to
covers:
  - acp-task:XF:configure-a-payment-profile
  - acp-navigation:XF:paymentProfiles
  - route:XF:admin:payment-profiles
replaces:
  - /manual/configuration/payments
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A payment profile connects your board to your account with a payment provider, such as Stripe or PayPal. The provider charges the member and pays you. You need at least one profile before you can sell [user upgrades](../../../concepts/members/user-upgrades-and-payments.md), the paid access that members buy from their account. Some [add-ons](../../../concepts/board/add-ons.md) use payment profiles to sell other things. Setting one up is a task for an administrator with the **Manage payment providers** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Choose a provider and open an account with it. If you want to charge members repeatedly, check that it supports the length you have in mind:

  | Provider | Recurring payments it supports |
  | --- | --- |
  | [Stripe](./take-payments-with-stripe.md) | Every 1 to 365 days, 1 to 12 months, or 1 year |
  | [PayPal](./take-payments-with-paypal.md) | Every 1 to 365 days, 1 to 12 months, or 1 year |
  | [Braintree](./take-payments-with-braintree.md) | Every 1 to 12 months, matching a plan you create in Braintree |
  | [2Checkout](./take-payments-with-2checkout.md) | Every 1 to 12 months, or 1 year |
  | [PayPal (Legacy)](./take-payments-with-paypal-legacy.md) | Every 1 to 90 days, 1 to 24 months, or 1 to 5 years. Not recommended for new profiles. |

  If you set an upgrade's length in days, XenForo allows no more than 255, whatever the provider supports.

- Make sure your board can be reached from the internet. Providers confirm payments by sending messages to it, so a board on your own computer, or behind a password set on the web server, misses them.

## Steps

The provider's guide, linked in the table, says which account details to enter and what to set up on the provider's side. These steps are the same for all of them.

1. In the admin control panel, go to **Setup > Service providers > Payment profiles**.
2. Select **Add payment profile**.
3. In **Provider**, choose the provider, then select **Proceed...**.
4. In **Title**, enter a name for the profile, up to 100 characters.
5. In **Display title**, enter the name members see when they choose how to pay, such as "Credit or debit card". If you leave it empty, they see the title.
6. Fill in the account details from the provider.
7. Select **Save**. For Stripe, PayPal and Braintree, XenForo tries the details with the provider first, and shows an error if they don't work.

You can add several profiles, including more than one for the same provider. When you create an upgrade, you choose which profiles members can pay with.

### Change a profile

Select the profile in the list, change it, then select **Save**. Don't replace its details with those of a different account: follow the next section instead.

### Switch to a different account

XenForo can't move recurring payments to another account, such as a new PayPal account. Members stay on the profile they first paid with, and the old account keeps charging them.

1. Add another profile for the new account.
2. [Edit each user upgrade](./create-a-user-upgrade.md), and in **Payment profile**, choose the new profile instead of the old one. New purchases then go to the new account.
3. Keep the old profile, and keep the old account open, until its last recurring payment has ended.
4. To move members sooner, ask them to [cancel their recurring payment](../../../using/account/manage-a-recurring-payment.md). They keep the upgrade until the end of the period they've paid for. After that, they can buy it again, which uses the new account.

## Check that it worked

The profile is in the **Payment profiles** list, under its provider's name. If a message at the top of the list says live payments have been disabled, purchases go to the providers' test systems. See [Admin, API and payment settings in config.php](../../../installing/config/admin-api-and-payments.md).

To find out whether payments get through, make a test purchase. Each provider's guide says how.

## Undo the change

1. [Edit each user upgrade](./create-a-user-upgrade.md) that uses the profile, and choose a different one in **Payment profile**. XenForo won't delete a profile that's in use.
2. In the **Payment profiles** list, select the delete icon next to the profile, then select **Delete**.

You can't bring a deleted profile back, but you can add it again. Deleting it doesn't affect purchases already made with it, and recurring payments continue. To stop those, cancel them in your account with the provider.

## Related

- [Create a user upgrade](./create-a-user-upgrade.md): the next step
- [Look up a payment](./look-up-a-payment.md)
- [Payments aren't upgrading accounts](../../../troubleshooting/features/payments-not-processing.md)
- [Add a payment provider](../../../../devs/guides/payments-captcha-and-spam/add-a-payment-provider.md): for add-on developers
