---
title: Buy a user upgrade
description: Purchase a paid account upgrade and see which upgrades you hold and when they expire.
type: how-to
covers:
  - feature:XF:account-upgrades
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 19
---

Some boards sell [user upgrades](../../concepts/members/user-upgrades-and-payments.md): you pay, and your account gets something extra, such as access to a private forum. Any member with a confirmed account can buy one. The same page shows the upgrades you have and when they end.

## Before you start

- [Confirm your email address](./confirm-your-email.md). Until you do, the page says "Account upgrades cannot be purchased while your account is unconfirmed."
- Check that you can pay. The board's administrators choose the payment providers, such as Stripe or PayPal.

## Steps

You buy a first upgrade and renew an ended one on the same page.

### Buy an upgrade

1. Select your username (on a narrow screen, your avatar) at the top of the page, then select **Account upgrades**. If it isn't in the menu, the board has nothing on sale.

2. If the page asks for your consent to set cookies, accept them. Some payment providers need them.

3. Under **Available upgrades**, read the description and the price. The wording of the price tells you how you'll be charged:

   | Price | What you pay |
   | --- | --- |
   | "$5.00 per month" | A recurring payment, taken every month until you [cancel it](./manage-a-recurring-payment.md) |
   | "$5.00 for 1 month" | One payment, for an upgrade that ends after a month |
   | "$5.00" | One payment, for an upgrade that doesn't end |

4. If there's a list that says **(Choose a payment method)**, choose how to pay.

5. Select **Purchase**, then follow the payment provider's instructions. You usually pay on the provider's own site, then return to the board.

An upgrade you already have isn't listed as available, so you can't buy it twice. Having one upgrade can also hide others, for example when the board sells several levels of the same thing.

### When an upgrade ends

An upgrade with a single payment ends on its **Expires** date, and you lose what it gave you. If it's still on sale, you get an alert: "One of your account upgrades has expired. Renew now!" To renew, buy it again in the same way. You can't extend it before it ends.

## Check that it worked

After you pay, the board says "Thanks for your purchase!" Your account changes when the provider confirms the payment, and the board then emails you a receipt.

Go back to **Account upgrades**. The upgrade is now under **Purchased upgrades**, with the date it expires, or **Expires: Never**. If it isn't there after a few minutes, check with the provider that the payment went through. Then contact the board's administrators rather than paying again.

## Undo the change

You can't return an upgrade or get a refund from this page. Ask the board's administrators, who took the payment. To stop future payments, [cancel the recurring payment](./manage-a-recurring-payment.md).

## Related

- [Manage a recurring payment](./manage-a-recurring-payment.md)
- [Create a user upgrade](../../running/members/user-upgrades/create-a-user-upgrade.md): for administrators who want to sell one
- [Payments aren't upgrading accounts](../../troubleshooting/features/payments-not-processing.md): for administrators, when a member has paid but has no upgrade
