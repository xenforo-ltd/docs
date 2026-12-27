---
title: Update your Cloud payment details
description: Change the card that pays for your XenForo Cloud board, retry a payment that failed, or confirm a payment with your bank.
type: how-to
covers:
  - customer-area:XF:cloud-payment
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

XenForo Cloud takes each subscription payment from the card you've saved. Change the card before it expires, or when a payment fails. You do this in the [customer area](../../account/customer-area/index.md) on xenforo.com, with the customer account that holds the subscription.

When a payment fails, a message appears above your boards in the customer area. If your card was declined, you also get an email with the subject "XenForo - Cloud payment failure". Act on it soon: if the payment isn't made, XenForo may turn off access to your [board](../../concepts/board/index.md) and remove its data.

## Steps

Choose the task that matches your situation. If a payment failed, the message above your boards helps you tell which.

### Change the card

1. Log in to the [customer area](https://xenforo.com/customers/).
2. Under **Cloud sites**, select the tools icon beside your board's address, then select **Update payment details...**. A window shows the type, last four digits and expiry date of the card in use. If the menu item is gray, [contact support](../../account/customer-area/contact-support.md) instead.
3. Select **Update payment details...** in the window. A separate payment page opens.
4. Enter the new card and submit it. The page takes only card payments. You return to the customer area, on a page called "Payment details updated".
5. If you have other Cloud subscriptions, choose whether to change their card too, then select **Continue**. **Change other subscriptions using this card** means the ones that pay with the card you've replaced.

If a payment is overdue, XenForo tries it again with the new card.

### Retry a failed payment

If your card was declined for a reason you've since fixed, such as a low balance, you can use the same card again.

1. In the customer area, select **Update payment details** in the message that says the last payment "could not be processed".
2. Select **Retry payment**.

If the card is declined again, you see the reason. Change the card, or ask your bank about it.

### Confirm a payment with your bank

Some banks ask you to approve a payment before they release it. The message in the customer area then says that your card provider "requires additional payment confirmation".

1. Select **Update payment details** in that message.
2. Select **Confirm payment**, and follow your bank's instructions.

## Check that it worked

- **After you change the card:** open **Update payment details...** again. **Current payment method** shows the last four digits of the new card.
- **After you retry or confirm a payment:** you get an email with the subject "XenForo - Cloud payment successful", and the message about the failed payment disappears from the customer area.

## Related

- [View your Cloud invoices](./view-invoices.md)
- [Manage your Cloud subscription](./manage-your-subscription.md): see your price and next renewal date
- [Cancel your Cloud subscription](./cancel-or-reactivate.md)
