---
title: Manage your Cloud subscription
description: See your Cloud board's plan, price, next renewal and usage, and find the settings for its domain, upgrades and payments.
type: how-to
covers:
  - customer-area:XF:cloud-subscription
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Your XenForo Cloud subscription pays for a [board](../../concepts/board/index.md) that XenForo hosts for you. In the [customer area](../../account/customer-area/index.md) on xenforo.com you can see what the subscription costs, when it renews and how much of the plan's allowance the board uses. Only the customer account that holds the subscription can do this.

## Before you start

You need the email address and password of your xenforo.com customer account. They're separate from your login on the board.

## Steps

1. Log in to the [customer area](https://xenforo.com/customers/).

2. Under **Cloud sites**, find your board by its address. Each board has its own box.

3. On the **Subscription** tab, read the details of the subscription:

   | Label | What it shows |
   | --- | --- |
   | **Price** | Your plan, and what you pay each month or year. If VAT applies, the price includes it: point to the question mark to see the two amounts. |
   | **Next renewal** | The date the current period ends and the next payment is due. If you've canceled, this is the date the subscription ends. |
   | **Started** | The date the subscription began. |

   If an upgrade is planned, it's listed below these, under **Scheduled software upgrades**.

4. Select the **Usage** tab to see how much of your plan's allowance the board has used:

   | Label | What it shows |
   | --- | --- |
   | **Page views** | Page views recorded so far this month, and the plan's monthly allowance. |
   | **Stats last collected** | When the page view figure was last updated. |
   | **Storage usage** | The space your board uses, and the total your subscription allows. |
   | **Last backup** | When the board was last backed up. |

   The **Recent backups** tab lists more than the last one. See [Check your backups](../backups/check-your-backups.md).

5. To change something, select the tools icon beside the board's address, then choose from the menu:

   | Menu item | What to read |
   | --- | --- |
   | **Edit maintenance options** | [Schedule Cloud upgrades](./schedule-upgrades.md) |
   | **Update payment details...** | [Update your Cloud payment details](./update-payment-details.md) |
   | **Cancel subscription...** or **Reactivate subscription...** | [Cancel your Cloud subscription](./cancel-or-reactivate.md) |
   | **Connect custom domain** or **Update custom domain** | [Connect your own domain to a Cloud site](./connect-your-own-domain.md) |
   | **Show invoices** | [View your Cloud invoices](./view-invoices.md) |
   | **Submit site to showcase** | [Submit your site to the showcase](../../account/licenses/submit-to-the-showcase.md) |

   Some items are missing while a new board is being set up. If the payment and cancellation items are gray, [contact support](../../account/customer-area/contact-support.md) to change them.

The menu has no item for changing your plan. To move to a plan with a larger allowance, contact support. The questions and answers on [xenforo.com/purchase](https://xenforo.com/purchase/#faq) say what happens if your board goes over its allowance.

If someone, such as an [add-on](../../concepts/board/add-ons.md) developer, asks you to prove that your subscription is genuine, select **Validation token** at the bottom of the box and send them the token. It contains no personal information.

## Check that it worked

You're reading the right subscription if the address at the top of the box is your board's. The version of XenForo the board runs is at the bottom of the box, after **Version:**. To open the board from here, select **View site** in the tools menu.

## Related

- [Your XenForo Cloud subscription](./index.md)
- [Check your backups](../backups/check-your-backups.md)
- [Read Cloud status alerts](./read-status-alerts.md)
