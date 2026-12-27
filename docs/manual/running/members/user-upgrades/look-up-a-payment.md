---
title: Look up a payment
description: Search the payment provider log to see what your board received from a payment provider, and why an upgrade didn't apply.
type: how-to
covers:
  - acp-task:XF:look-up-a-payment
  - acp-navigation:XF:paymentProviderLog
  - route:XF:admin:logs/payment-provider
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

The payment provider log records messages your board receives from payment providers, such as Stripe or PayPal, and what XenForo did with them. Look here when a member says they paid but didn't get their [user upgrade](../../../concepts/members/user-upgrades-and-payments.md), the paid access you sell on your board. You need to be an administrator with the **View logs** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Have the member's username, or a transaction or subscription ID from your account with the payment provider.

## Steps

1. In the admin control panel, go to **Logs > Miscellaneous > Payment provider log**. The newest entries come first.
2. Select **Search logs**.
3. Fill in what you know:
   - **User**: the username of the member who paid.
   - **Transaction ID**: the provider's ID for one payment or message.
   - **Subscriber ID**: the provider's ID for a recurring payment. Not every provider sends one.
   - **Purchase request key**: the ID XenForo gave the purchase.
   - **Payment profile** or **Purchasable type**: how the member paid, or the kind of thing they bought.
4. Select **Search**.
5. Select an entry to open it. **Action** says what XenForo did, and **Log details** shows the data the provider sent. Those details can include personal information, so don't post them in public.
6. To see everything logged for the same purchase, select its **Purchase request key**.

## Check that it worked

The entries for the purchase tell you what happened. These are the messages you're most likely to see:

| Message | What it means |
| --- | --- |
| "Payment received, upgraded/extended." | The member got the upgrade, or more time on it. |
| "Payment refunded/reversed, downgraded." | The payment was returned, so XenForo ended the upgrade. |
| "Reversal cancelled, upgrade reactivated." | A returned payment was restored, and so was the upgrade. |
| "OK, no action" | The message didn't need XenForo to do anything. |
| "Transaction already processed. Skipping." | The provider sent the same payment twice, and XenForo ignored the repeat. |
| "Invalid cost amount" | The amount or currency didn't match the purchase, so XenForo didn't apply the upgrade. |

If you search by member and find nothing, search by transaction ID too: a message that XenForo couldn't match to a purchase has no member. The logged **Transaction ID** isn't always the payment ID in your account with the provider: for Stripe, for example, it's the ID of the event. If the search finds nothing, check the entries from around the time of the payment. If none is for it, no message for that payment has been logged. See [Payments aren't upgrading accounts](../../../troubleshooting/features/payments-not-processing.md).

## Related

- [Payments aren't upgrading accounts](../../../troubleshooting/features/payments-not-processing.md): causes and fixes
- [Give a member an upgrade manually](./give-a-member-an-upgrade.md): once you've confirmed they paid
- [Manage active and expired user upgrades](./manage-active-upgrades.md)
- [Search the logs](../../system/logs-and-maintenance/search-the-logs.md): search several logs at once
