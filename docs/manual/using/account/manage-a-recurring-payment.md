---
title: Manage a recurring payment
description: Cancel a recurring user upgrade or change the payment details for it.
type: how-to
covers:
  - feature:XF:cancel-subscription
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 21
---

If you bought a [user upgrade](../../concepts/members/user-upgrades-and-payments.md) that renews itself, the payment provider, such as Stripe or PayPal, charges you every period until you cancel. As a member, you can cancel your own recurring payments from your account. If you paid through Stripe, you can also change the card or other payment method it uses.

## Steps

Start from your upgrades: select your username (on a narrow screen, your avatar) at the top of the page, then select **Account upgrades**. Your upgrades are under **Purchased upgrades**.

If **Account upgrades** isn't in the menu, the board has stopped selling upgrades, but your payments continue. Open the receipt the board emailed you and select **Manage your account upgrades** instead.

### Cancel a recurring payment

You keep the upgrade until the end of the period you've paid for. You can't restart a canceled payment. If you plan to ask for your account to be deleted, cancel first: deleting the account doesn't stop the payments.

1. Under the upgrade, select **Cancel**.
2. What happens next depends on how you paid:
   - **If the board asks you to confirm**, select **Cancel** again. This cancels the payment; it doesn't close the message.
   - **If PayPal opens in a new tab**, log in there and cancel the payment to the board. See [PayPal's help on automatic payments](https://www.paypal.com/us/cshelp/article/what-is-an-automatic-payment-and-how-do-i-update-or-cancel-one-help240). If you paid without a PayPal account, contact the board's administrators or PayPal.

### If you can't cancel

- **There's no Cancel button.** The upgrade doesn't renew itself, or an administrator gave it to you, so there's no payment to cancel here.
- **The upgrade isn't listed, but you're still being charged.** The board shows only upgrades you have now. Cancel the payment with the provider, or ask the board's administrators.
- **"This subscription cannot be cancelled. It may already be cancelled."** Check with the provider, or ask the board's administrators.
- **"Account upgrades cannot be purchased while your account is unconfirmed."** [Confirm your email address](./confirm-your-email.md), then try again.

### Change how you pay

This is only for payments through Stripe.

1. Under the upgrade, select **Change payment**.
2. On Stripe's page, enter the new payment details. You return to the board, which says it has received the request.

The board emails you when the change is complete. Your next payment uses the new details.

## Check that it worked

After you confirm on the board, it says that the subscription was canceled. For Stripe and PayPal, a message then replaces the **Cancel** button: "This purchase has been cancelled successfully and will expire on the date above." With other providers, or if you canceled on PayPal's site, the button stays. Check with the provider, or on your next statement, that no more payments are taken.

The upgrade can last about a day past its **Expires** date. The board doesn't alert you when it ends.

## Undo the change

After canceling, wait for the upgrade to end, then [buy it again](./buy-a-user-upgrade.md) if it's still on sale. To go back to your old payment details, select **Change payment** again.

## Related

- [Buy a user upgrade](./buy-a-user-upgrade.md)
- [Manage active and expired user upgrades](../../running/members/user-upgrades/manage-active-upgrades.md): for administrators
