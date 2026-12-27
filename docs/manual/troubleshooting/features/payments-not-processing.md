---
title: Payments aren't upgrading accounts
description: Use the payment provider log to find out why a member paid but didn't get their upgrade, then fix it.
type: troubleshooting
covers:
  - troubleshooting:XF:payments-not-processing
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A member has paid for a [user upgrade](../../concepts/members/user-upgrades-and-payments.md), the paid access you sell on your board, but their account hasn't changed. The payment provider, such as Stripe or PayPal, takes the money, then sends your board a message to say so. XenForo usually starts the upgrade only when that message arrives and passes its checks. An [administrator](../../concepts/groups-and-permissions/administrators.md) can find out where it stopped.

## Before you start

You need the **View logs** and **Manage payment providers** admin permissions, and access to your account with the provider. Giving or changing an upgrade also needs **Manage user upgrades**. First check there that the payment is complete, not pending or under review.

If the member is waiting, you can [give them the upgrade manually](../../running/members/user-upgrades/give-a-member-an-upgrade.md) now. If the provider's message arrives later, XenForo can add another period to the upgrade, so [check its end date](../../running/members/user-upgrades/manage-active-upgrades.md) afterward.

## Find the payment in the log

1. In the admin control panel, go to **Logs > Miscellaneous > Payment provider log**.
2. [Look for entries](../../running/members/user-upgrades/look-up-a-payment.md) from the time of the payment, and compare them with this table.

| Entry | Go to |
| --- | --- |
| No entry | [Check for test payments](#check-for-test-payments), then [Let the provider reach your board](#let-the-provider-reach-your-board) |
| "Request not validated", "Invalid business or receiver_email.", or a message that says something couldn't be verified | [Correct the payment profile](#correct-the-payment-profile) |
| "Invalid cost amount" | [Compare the amounts](#compare-the-amounts) |
| "Charge succeeded but not authorized, it may require review in the Stripe Dashboard." | Review the payment in Stripe. XenForo starts the upgrade when Stripe reports that you approved it. |
| "Payment received, upgraded/extended." | [Check what the upgrade gives](#check-what-the-upgrade-gives) |

After a fix, make a test purchase, or ask the provider to send the message again if it offers that. The log should show "Payment received, upgraded/extended." A test purchase takes real money unless live payments are off.

## Check for test payments

Go to **Setup > Service providers > Payment profiles**. If a message at the top starts "Live payments have been disabled", purchases go to the providers' test systems, where no real money moves.

:::note[XenForo Cloud]
On XenForo Cloud, you can't edit `config.php`. If you see this message, [get help](../../get-started/get-help.md).
:::

1. [Edit `src/config.php`](../../installing/config/edit-config-php.md) on your server.
2. Remove the line `$config['enableLivePayments'] = false;`, then save the file.
3. Reload **Payment profiles**. The message should be gone.

Keep the line on a [test copy of your board](../../installing/back-up-and-move/create-a-test-copy.md). To undo the fix, add it back.

## Let the provider reach your board

If the log has no entry, the provider's message probably didn't arrive. Check both ends.

**At the provider**, look at its record of the messages it sent, if it has one. The messages must go to your board's current address and include the right events. The guide for each provider gives both: [Stripe](../../running/members/user-upgrades/take-payments-with-stripe.md), [PayPal](../../running/members/user-upgrades/take-payments-with-paypal.md), [PayPal (Legacy)](../../running/members/user-upgrades/take-payments-with-paypal-legacy.md), [Braintree](../../running/members/user-upgrades/take-payments-with-braintree.md) and [2Checkout](../../running/members/user-upgrades/take-payments-with-2checkout.md). For PayPal, XenForo sets this up itself, but only if **Enable webhook verification** is on in the payment profile.

**At your board**, open this address on a device outside your own network, such as a phone using mobile data:

```text
<board-url>/payment_callback.php?_xfProvider=test
```

You should see "Unknown payment provider." If you see a login box, an error such as "403 Forbidden", or a page that checks whether you're human, the provider is stopped there too. Remove the password, or ask your host or firewall service to let requests to `payment_callback.php` through.

## Correct the payment profile

Go to **Setup > Service providers > Payment profiles** and select the profile.

- **Stripe:** copy the webhook's signing secret from Stripe again, paste it into the field under **Verify webhook with signing secret**, then select **Save**. Each webhook has its own secret, and the live and test ones differ.
- **PayPal:** clear **Enable webhook verification** and select **Save**. Open the profile again, select **Enable webhook verification**, and select **Save**. This makes XenForo set up the webhook again.
- **PayPal (Legacy):** make sure that **PayPal Primary Account Email** is your PayPal account's primary address. Add any other address that receives payments to **PayPal Alternate Accounts**.
- **Braintree or 2Checkout:** compare every value in the profile with your account at the provider.

## Compare the amounts

"Invalid cost amount" means that the amount or currency paid isn't what the upgrade cost when the member started the purchase. Compare the log entry's details with the upgrade's price in **Users > User customization > User upgrades**. Look for charges that the provider adds, such as shipping and handling, and turn them off in your account with the provider. Then give the member the upgrade manually, or refund them.

With the **PayPal** provider (not **PayPal (Legacy)**), a partial refund also logs this message. It doesn't affect the member's upgrade.

## Check what the upgrade gives

If the log says that the upgrade started, the payment worked. An upgrade only adds the member to [user groups](../../concepts/groups-and-permissions/user-groups.md), so the groups must have the right [permissions](../../concepts/groups-and-permissions/permissions.md).

1. Go to **Users > User customization > User upgrades** and select the upgrade.
2. Check that **Additional user groups** includes the group for paying members.
3. Check that the group [has the permissions you're selling](../../running/members/user-upgrades/create-a-user-upgrade.md).

If you add a group to the upgrade now, members who already have it don't get the group until their next payment. Add those members to the group yourself, or give them the upgrade again.

## If none of these fixed it

Note the log entry's message, the provider and your XenForo version, then see [Get help with XenForo](../../get-started/get-help.md). Don't post the entry's **Log details** or your payment profile's keys in public.

## Related

- [Look up a payment](../../running/members/user-upgrades/look-up-a-payment.md): search the log, and what each message means
- [Configure a payment profile](../../running/members/user-upgrades/configure-a-payment-profile.md)
- [Review the server error log](../../running/system/logs-and-maintenance/review-server-error-log.md)
